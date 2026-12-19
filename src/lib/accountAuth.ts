import type { Session } from "@supabase/supabase-js";
import { signInFounder } from "./admin";
import { readFreeProfile, saveFreeProfile } from "./feed";
import { supabase } from "./supabaseClient";

export type AccountRole = "model" | "agent" | "admin";

export type AccountOutcome =
  | { status: "signed-in"; role: AccountRole; displayName: string; userId: string }
  | { status: "confirm" }
  | { status: "error"; message: string };

export const EMAIL_CONFIRMATION =
  "Check your email to confirm this account. You are not signed in yet.";

function publicMessage(message: string): string {
  if (/rate limit/i.test(message)) {
    return "Supabase could not send the confirmation email yet. You are not signed in.";
  }
  return message;
}

type PasswordAccount = {
  email: string;
  password: string;
  role: AccountRole;
  displayName: string;
};

let pauseAdoption = 0;

export function pauseAuthAdoption(): () => void {
  pauseAdoption += 1;
  return () => {
    pauseAdoption -= 1;
  };
}

export function adoptAuthSession(): () => void {
  const { data } = supabase.auth.onAuthStateChange((event, session) => {
    if (!session || (event !== "SIGNED_IN" && event !== "INITIAL_SESSION")) return;
    const userId = session.user.id;
    window.setTimeout(() => {
      if (pauseAdoption > 0) return;
      void applySignedInProfile(userId);
    }, 0);
  });
  return () => data.subscription.unsubscribe();
}

export async function signUpAccount(input: PasswordAccount): Promise<AccountOutcome> {
  const email = input.email.trim().toLowerCase();
  const options = {
    data: {
      role: input.role,
      display_name: input.displayName,
    },
    emailRedirectTo: window.location.origin,
  };
  let { data, error } = await supabase.auth.signUp({
    email,
    password: input.password,
    options,
  });
  if (error && /redirect/i.test(error.message)) {
    ({ data, error } = await supabase.auth.signUp({
      email,
      password: input.password,
      options: { data: options.data },
    }));
  }
  if (error) return { status: "error", message: publicMessage(error.message) };
  return outcomeFromSession(data.session, data.user?.identities, Boolean(data.user));
}

export async function signInAccount(input: { email: string; password: string }): Promise<AccountOutcome> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: input.email.trim().toLowerCase(),
    password: input.password,
  });
  if (error) {
    if (/confirm/i.test(error.message)) return { status: "confirm" };
    return { status: "error", message: publicMessage(error.message) };
  }
  return outcomeFromSession(data.session, data.user?.identities, Boolean(data.user));
}

export async function signInOrRegister(input: PasswordAccount): Promise<AccountOutcome> {
  const signedIn = await signInAccount(input);
  if (signedIn.status === "signed-in" || signedIn.status === "confirm") return signedIn;
  const missing = /invalid|credential|not found/i.test(signedIn.message);
  if (!missing) return signedIn;
  return signUpAccount(input);
}

export async function signOutAccount(): Promise<void> {
  await supabase.auth.signOut();
}

async function outcomeFromSession(
  session: Session | null,
  identities: { id?: string }[] | undefined,
  hasUser: boolean,
): Promise<AccountOutcome> {
  if (!session) {
    if (hasUser && Array.isArray(identities) && identities.length === 0) {
      return { status: "error", message: "That email or password does not sign in." };
    }
    return { status: "confirm" };
  }
  const profile = await readOwnProfile(session.user.id);
  if (!profile.ok) {
    await supabase.auth.signOut();
    return { status: "error", message: profile.message };
  }
  return { status: "signed-in", userId: session.user.id, ...profile.profile };
}

async function readOwnProfile(
  userId: string,
): Promise<
  | { ok: true; profile: { role: AccountRole; displayName: string; hasAccess: boolean } }
  | { ok: false; message: string }
> {
  const filtered = await supabase
    .from("profiles")
    .select("role, display_name, has_access")
    .eq("id", userId)
    .limit(1);
  const result =
    filtered.error && /column/i.test(filtered.error.message)
      ? await supabase.from("profiles").select("role, display_name").eq("id", userId).limit(1)
      : filtered;
  if (result.error) return { ok: false, message: result.error.message };
  const row = result.data?.[0] as { role?: unknown; display_name?: unknown; has_access?: unknown } | undefined;
  if (!row) return { ok: false, message: "This account has no profile yet." };
  const role = row.role === "admin" || row.role === "agent" || row.role === "model" ? row.role : "model";
  const displayName =
    typeof row.display_name === "string" && row.display_name.trim().length > 0 ? row.display_name.trim() : "Account";
  const hasAccess = row.has_access === true;
  return { ok: true, profile: { role, displayName, hasAccess } };
}

export type AuthAccessState = {
  signedIn: boolean;
  userId: string | null;
  email: string | null;
  displayName: string;
  role: AccountRole | null;
  hasAccess: boolean;
};

export async function fetchOwnAccess(): Promise<AuthAccessState> {
  const { data } = await supabase.auth.getSession();
  const user = data.session?.user;
  if (!user) {
    return {
      signedIn: false,
      userId: null,
      email: null,
      displayName: "",
      role: null,
      hasAccess: false,
    };
  }
  const profile = await readOwnProfile(user.id);
  if (!profile.ok) {
    return {
      signedIn: true,
      userId: user.id,
      email: user.email ?? null,
      displayName: user.email ?? "Account",
      role: null,
      hasAccess: false,
    };
  }
  return {
    signedIn: true,
    userId: user.id,
    email: user.email ?? null,
    displayName: profile.profile.displayName,
    role: profile.profile.role,
    hasAccess: profile.profile.hasAccess,
  };
}

async function applySignedInProfile(userId: string) {
  const result = await readOwnProfile(userId);
  if (!result.ok) return;
  if (result.profile.role === "admin") {
    signInFounder();
    return;
  }
  if (result.profile.role === "model" && !readFreeProfile()) {
    saveFreeProfile({ name: result.profile.displayName, stageName: result.profile.displayName });
  }
}
