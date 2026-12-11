import type { PlanId } from "../content/program";

export const PROFILES_KEY = "mmp.profiles.v1";
export const MESSAGES_KEY = "mmp.messages.v1";
export const MEETINGS_KEY = "mmp.meetings.v1";

const CHANGE_EVENT = "mmp-directory";

export type BuyerProfile = {
  id: string;
  name: string;
  email: string;
  plan: PlanId;
  recordedAt: string;
  locations: string[];
};

export type DemoMessage = {
  id: string;
  buyerId: string;
  from: "buyer" | "founder";
  text: string;
  sentAt: string;
};

export type MeetingDay = "Tuesday" | "Thursday";
export type MeetingTime = "2pm" | "9pm";
export type MeetingSlot = `${MeetingDay}-${MeetingTime}`;

export const MEETING_DAYS: MeetingDay[] = ["Tuesday", "Thursday"];
export const MEETING_TIMES: MeetingTime[] = ["2pm", "9pm"];
export const MEETING_SLOTS: MeetingSlot[] = MEETING_DAYS.flatMap((day) =>
  MEETING_TIMES.map((time) => `${day}-${time}` as MeetingSlot),
);

export function meetingLabel(slot: MeetingSlot): string {
  const [day, time] = slot.split("-") as [MeetingDay, MeetingTime];
  return `${day} ${time} Pacific`;
}

export type MeetingInvite = {
  buyerId: string;
  slot: MeetingSlot;
  url: string;
  attended: boolean | null;
};

function buyerId(email: string): string {
  return email.trim().toLowerCase();
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeDirectory(onChange: () => void): () => void {
  function onStorage(event: StorageEvent) {
    if (event.key === PROFILES_KEY || event.key === MESSAGES_KEY || event.key === MEETINGS_KEY) onChange();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function isProfile(value: unknown): value is BuyerProfile {
  if (!value || typeof value !== "object") return false;
  const profile = value as Partial<BuyerProfile>;
  return (
    typeof profile.id === "string" &&
    typeof profile.name === "string" &&
    typeof profile.email === "string" &&
    (profile.plan === "upfront" || profile.plan === "installments") &&
    typeof profile.recordedAt === "string" &&
    Array.isArray(profile.locations) &&
    profile.locations.every((item) => typeof item === "string")
  );
}

function isMessage(value: unknown): value is DemoMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Partial<DemoMessage>;
  return (
    typeof message.id === "string" &&
    typeof message.buyerId === "string" &&
    (message.from === "buyer" || message.from === "founder") &&
    typeof message.text === "string" &&
    typeof message.sentAt === "string"
  );
}

export function readProfiles(): BuyerProfile[] {
  const parsed = readJson<unknown>(PROFILES_KEY, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(isProfile);
}

export function readMessages(buyerIdValue?: string): DemoMessage[] {
  const parsed = readJson<unknown>(MESSAGES_KEY, []);
  if (!Array.isArray(parsed)) return [];
  const messages = parsed.filter(isMessage);
  if (!buyerIdValue) return messages;
  return messages.filter((message) => message.buyerId === buyerIdValue);
}

export function removeBuyerProfile(id: string) {
  writeProfiles(readProfiles().filter((profile) => profile.id !== id));
}

function writeProfiles(profiles: BuyerProfile[]) {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  notify();
}

function writeMessages(messages: DemoMessage[]) {
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
  notify();
}

function isMeetingSlot(value: unknown): value is MeetingSlot {
  return MEETING_SLOTS.includes(value as MeetingSlot);
}

function isInvite(value: unknown): value is MeetingInvite {
  if (!value || typeof value !== "object") return false;
  const invite = value as Partial<MeetingInvite>;
  return (
    typeof invite.buyerId === "string" &&
    isMeetingSlot(invite.slot) &&
    typeof invite.url === "string" &&
    (invite.attended === null || typeof invite.attended === "boolean")
  );
}

function joinUrl(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function readMeetings(buyerIdValue?: string): MeetingInvite[] {
  const parsed = readJson<unknown>(MEETINGS_KEY, []);
  if (!Array.isArray(parsed)) return [];
  const invites = parsed.filter(isInvite).filter((invite) => joinUrl(invite.url));
  if (!buyerIdValue) return invites;
  return invites.filter((invite) => invite.buyerId === buyerIdValue);
}

function writeMeetings(invites: MeetingInvite[]) {
  localStorage.setItem(MEETINGS_KEY, JSON.stringify(invites));
  notify();
}

export function saveMeetingLink(buyerIdValue: string, slot: MeetingSlot, url: string): boolean {
  const rest = readMeetings().filter((invite) => !(invite.buyerId === buyerIdValue && invite.slot === slot));
  const trimmed = url.trim();
  if (!trimmed) {
    writeMeetings(rest);
    return true;
  }
  const nextUrl = joinUrl(trimmed);
  if (!nextUrl) return false;
  const previous = readMeetings().find((invite) => invite.buyerId === buyerIdValue && invite.slot === slot);
  rest.push({
    buyerId: buyerIdValue,
    slot,
    url: nextUrl,
    attended: previous && previous.url === nextUrl ? previous.attended : null,
  });
  writeMeetings(rest);
  return true;
}

export function setMeetingAttendance(buyerIdValue: string, slot: MeetingSlot, attended: boolean) {
  const invites = readMeetings().map((invite) =>
    invite.buyerId === buyerIdValue && invite.slot === slot ? { ...invite, attended } : invite,
  );
  writeMeetings(invites);
}

export function ensureBuyerProfile(input: {
  name: string;
  email: string;
  plan: PlanId;
  recordedAt: string;
}): BuyerProfile {
  const id = buyerId(input.email) || "local";
  const profiles = readProfiles();
  const existing = profiles.find((profile) => profile.id === id);
  const name = input.name.trim() || existing?.name.trim() || "Member";
  const next: BuyerProfile = existing
    ? {
        ...existing,
        name,
        email: input.email.trim(),
        plan: input.plan,
        recordedAt: input.recordedAt,
      }
    : {
        id,
        name,
        email: input.email.trim(),
        plan: input.plan,
        recordedAt: input.recordedAt,
        locations: [],
      };
  const rest = profiles.filter((profile) => profile.id !== id);
  writeProfiles([...rest, next].sort((a, b) => a.name.localeCompare(b.name)));
  return next;
}

export function saveLocations(id: string, locations: string[]) {
  const unique = [...new Set(locations)];
  const profiles = readProfiles().map((profile) =>
    profile.id === id ? { ...profile, locations: unique } : profile,
  );
  writeProfiles(profiles);
}

export function sendMessage(buyerIdValue: string, from: DemoMessage["from"], text: string) {
  const trimmed = text.trim();
  if (!trimmed) return;
  const message: DemoMessage = {
    id: crypto.randomUUID(),
    buyerId: buyerIdValue,
    from,
    text: trimmed,
    sentAt: new Date().toISOString(),
  };
  writeMessages([...readMessages(), message]);
}
