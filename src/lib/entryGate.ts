import { readAdminSession } from "./admin";
import { readAgencySession } from "./agencyPortal";

export const ENTRY_GATE_KEY = "mmp.gate.v1";

const CHANGE_EVENT = "mmp-entry-gate";

export type EntryRole = "model" | "agent";

export type EntryGateRecord = {
  yes: boolean;
  role: EntryRole | "";
};

const EMPTY: EntryGateRecord = {
  yes: false,
  role: "",
};

function isRole(value: unknown): value is EntryRole {
  return value === "model" || value === "agent";
}

export function readEntryGate(): EntryGateRecord {
  try {
    const raw = localStorage.getItem(ENTRY_GATE_KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw) as Partial<EntryGateRecord>;
    return {
      yes: parsed.yes === true,
      role: isRole(parsed.role) ? parsed.role : "",
    };
  } catch {
    return { ...EMPTY };
  }
}

export function writeEntryGate(next: EntryGateRecord) {
  const record: EntryGateRecord = {
    yes: next.yes === true,
    role: isRole(next.role) ? next.role : "",
  };
  localStorage.setItem(ENTRY_GATE_KEY, JSON.stringify(record));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function accountExists(): boolean {
  try {
    const raw = localStorage.getItem("mmp.freeProfile.v1");
    if (!raw) return false;
    const profile = JSON.parse(raw) as { id?: string; name?: string; stageName?: string };
    const name = typeof profile.name === "string" ? profile.name.trim() : "";
    const stageName = typeof profile.stageName === "string" ? profile.stageName.trim() : "";
    return typeof profile.id === "string" && Boolean(name || stageName);
  } catch {
    return false;
  }
}

export function hasSiteAccess(): boolean {
  return Boolean(readAdminSession()) || accountExists() || Boolean(readAgencySession());
}

export function isAccountFlow(pathname: string, gate: EntryGateRecord = readEntryGate()): boolean {
  if (hasSiteAccess() || !gate.yes || !isRole(gate.role)) return false;
  if (pathname === "/create-profile" && gate.role === "model") return true;
  if (pathname === "/agencies/register" && gate.role === "agent") return true;
  if (pathname === "/terms" || pathname === "/privacy") return true;
  return false;
}

let emptiedThisLoad = false;

function clearUnfinishedGate() {
  if (emptiedThisLoad) return;
  emptiedThisLoad = true;
  if (hasSiteAccess()) return;
  const gate = readEntryGate();
  if (!gate.yes && !gate.role) return;
  writeEntryGate({ yes: false, role: "" });
}

clearUnfinishedGate();

export function subscribeEntryGate(onChange: () => void): () => void {
  function onStorage(event: StorageEvent) {
    if (event.key === ENTRY_GATE_KEY || event.key === "mmp.freeProfile.v1" || event.key === "mmp.agencySession.v1") {
      onChange();
    }
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("mmp-feed", onChange);
  window.addEventListener("mmp-agency", onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("mmp-feed", onChange);
    window.removeEventListener("mmp-agency", onChange);
  };
}
