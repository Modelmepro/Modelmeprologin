import { useEffect, useState } from "react";
import { readMasterCode } from "./agencyPortal";
import { supabase } from "./supabaseClient";

export type AdminSession = {
  id: string;
  name: string;
  kind: "founder" | "added";
};

export type AddedAdmin = {
  id: string;
  name: string;
  code: string;
  createdAt: string;
};

const SESSION_KEY = "mmp.adminSession.v1";
const ADMINS_KEY = "mmp.admins.v1";
const LEGACY_LOGIN_KEY = "mmp.adminLogin.v1";
const CHANGE_EVENT = "mmp-admin";

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function readAdded(): AddedAdmin[] {
  try {
    const raw = localStorage.getItem(ADMINS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isAddedAdmin);
  } catch {
    return [];
  }
}

function isAddedAdmin(value: unknown): value is AddedAdmin {
  if (!value || typeof value !== "object") return false;
  const admin = value as Partial<AddedAdmin>;
  return (
    typeof admin.id === "string" &&
    typeof admin.name === "string" &&
    typeof admin.code === "string" &&
    typeof admin.createdAt === "string"
  );
}

function isSession(value: unknown): value is AdminSession {
  if (!value || typeof value !== "object") return false;
  const session = value as Partial<AdminSession>;
  return (
    typeof session.id === "string" &&
    typeof session.name === "string" &&
    (session.kind === "founder" || session.kind === "added")
  );
}

export function readAdminSession(): AdminSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function readAddedAdmins(): AddedAdmin[] {
  return readAdded();
}

export function subscribeAdmin(onChange: () => void): () => void {
  const bump = () => onChange();
  window.addEventListener(CHANGE_EVENT, bump);
  function onStorage(event: StorageEvent) {
    if (event.key === SESSION_KEY || event.key === ADMINS_KEY) onChange();
  }
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, bump);
    window.removeEventListener("storage", onStorage);
  };
}

export function useAdminSession(): AdminSession | null {
  const [session, setSession] = useState<AdminSession | null>(() => readAdminSession());
  useEffect(() => subscribeAdmin(() => setSession(readAdminSession())), []);
  return session;
}

function writeSession(session: AdminSession) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  notify();
}

export function signInFounder() {
  writeSession({ id: "founder", name: "Founder", kind: "founder" });
}

export function signOutAdmin() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(LEGACY_LOGIN_KEY);
  notify();
  void supabase.auth.signOut();
}

export function addAdmin(name: string, code: string): { ok: true } | { ok: false; error: string } {
  if (!readAdminSession()) return { ok: false, error: "Sign in as admin first." };
  const trimmedName = name.trim();
  const trimmedCode = code.trim();
  if (trimmedName.length < 2) return { ok: false, error: "Enter a name." };
  if (trimmedCode.length < 4) return { ok: false, error: "Enter a code of at least 4 characters." };
  const master = readMasterCode();
  if (master && trimmedCode === master) return { ok: false, error: "That code is the master code." };
  if (readAdded().some((admin) => admin.code === trimmedCode)) return { ok: false, error: "That code is already an admin." };
  const next: AddedAdmin = {
    id: crypto.randomUUID(),
    name: trimmedName,
    code: trimmedCode,
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(ADMINS_KEY, JSON.stringify([...readAdded(), next]));
  notify();
  return { ok: true };
}

export function removeAddedAdmin(id: string) {
  if (!readAdminSession()) return;
  localStorage.setItem(ADMINS_KEY, JSON.stringify(readAdded().filter((admin) => admin.id !== id)));
  const session = readAdminSession();
  if (session?.id === id) localStorage.removeItem(SESSION_KEY);
  notify();
}
