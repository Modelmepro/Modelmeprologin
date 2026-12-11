const TOTP_KEY = "mmp.adminTotp.v1";
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const PERIOD = 30;
const DIGITS = 6;
const ISSUER = "Model Me Pro";
const ACCOUNT = "Founder";

export type StoredTotp = {
  secret: string;
  confirmed: boolean;
};

export function encodeBase32(bytes: Uint8Array): string {
  let bits = 0;
  let value = 0;
  let output = "";
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) output += ALPHABET[(value << (5 - bits)) & 31];
  return output;
}

export function decodeBase32(secret: string): Uint8Array {
  const cleaned = secret.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const char of cleaned) {
    const index = ALPHABET.indexOf(char);
    if (index < 0) continue;
    value = (value << 5) | index;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Uint8Array.from(out);
}

export function formatSecret(secret: string): string {
  return secret.replace(/(.{4})/g, "$1 ").trim();
}

export function otpauthUri(secret: string): string {
  const label = encodeURIComponent(`${ISSUER}:${ACCOUNT}`);
  const query = [
    `secret=${encodeURIComponent(secret)}`,
    `issuer=${encodeURIComponent(ISSUER)}`,
    "algorithm=SHA1",
    `digits=${DIGITS}`,
    `period=${PERIOD}`,
  ].join("&");
  return `otpauth://totp/${label}?${query}`;
}

function counterBytes(counter: number): ArrayBuffer {
  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);
  const high = Math.floor(counter / 2 ** 32);
  view.setUint32(0, high);
  view.setUint32(4, counter >>> 0);
  return buffer;
}

function secretKey(secret: string): ArrayBuffer {
  const bytes = decodeBase32(secret);
  const copy = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(copy).set(bytes);
  return copy;
}

async function hotp(secret: string, counter: number): Promise<string> {
  const key = await crypto.subtle.importKey("raw", secretKey(secret), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, counterBytes(counter)));
  const offset = mac[mac.length - 1] & 0xf;
  const binary = ((mac[offset] & 0x7f) << 24) | (mac[offset + 1] << 16) | (mac[offset + 2] << 8) | mac[offset + 3];
  return String(binary % 10 ** DIGITS).padStart(DIGITS, "0");
}

export async function currentTotp(secret: string, at = Date.now()): Promise<string> {
  return hotp(secret, Math.floor(at / 1000 / PERIOD));
}

export async function verifyTotp(secret: string, code: string, at = Date.now()): Promise<boolean> {
  const trimmed = code.replace(/\s/g, "");
  if (!/^\d{6}$/.test(trimmed)) return false;
  const counter = Math.floor(at / 1000 / PERIOD);
  for (const step of [counter - 1, counter, counter + 1]) {
    if ((await hotp(secret, step)) === trimmed) return true;
  }
  return false;
}

function isStored(value: unknown): value is StoredTotp {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<StoredTotp>;
  return typeof record.secret === "string" && /^[A-Z2-7]+$/.test(record.secret) && record.secret.length >= 16 && typeof record.confirmed === "boolean";
}

export function readTotp(): StoredTotp | null {
  try {
    const raw = localStorage.getItem(TOTP_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isStored(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function ensureTotp(): StoredTotp {
  const existing = readTotp();
  if (existing) return existing;
  const bytes = new Uint8Array(20);
  crypto.getRandomValues(bytes);
  const record: StoredTotp = { secret: encodeBase32(bytes), confirmed: false };
  localStorage.setItem(TOTP_KEY, JSON.stringify(record));
  return record;
}

export function confirmTotp(): StoredTotp | null {
  const current = readTotp();
  if (!current) return null;
  const next: StoredTotp = { secret: current.secret, confirmed: true };
  localStorage.setItem(TOTP_KEY, JSON.stringify(next));
  return next;
}

export async function authenticatorMatches(code: string): Promise<boolean> {
  const record = readTotp();
  if (!record) return false;
  return verifyTotp(record.secret, code);
}
