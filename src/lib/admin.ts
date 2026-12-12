import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export type AdminSession = {
  id: string;
  name: string;
  kind: "founder" | "added";
};

const SESSION_KEY = "mmp.adminSession.v1";
const LEGACY_LOGIN_KEY = "mmp.adminLogin.v1";
const CHANGE_EVENT = "mmp-admin";

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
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

export function subscribeAdmin(onChange: () => void): () => void {
  const bump = () => onChange();
  window.addEventListener(CHANGE_EVENT, bump);
  function onStorage(event: StorageEvent) {
    if (event.key === SESSION_KEY) onChange();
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
