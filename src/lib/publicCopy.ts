import { createElement, Fragment, type ReactNode } from "react";

export const FASHEEK_NAME = "Fasheek magazine";
export const FASHEEK_URL = "https://fasheek.com";

const STORED_COPY_KEYS = new Set(["mmp.howItWorks.v1", "mmp.programPage.v1"]);

export function withFasheek(text: string): ReactNode {
  if (!text.includes(FASHEEK_NAME)) return text;
  const parts = text.split(FASHEEK_NAME);
  return parts.map((part, index) =>
    createElement(
      Fragment,
      { key: `${index}-${part.slice(0, 12)}` },
      index > 0
        ? createElement(
            "a",
            { href: FASHEEK_URL, target: "_blank", rel: "noopener noreferrer" },
            FASHEEK_NAME,
          )
        : null,
      part,
    ),
  );
}

function replacePhrase(value: string, pattern: RegExp, replacement: string): string {
  return value.replace(pattern, (match, offset, whole) => {
    const before = String(whole).slice(Math.max(0, Number(offset) - 8), Number(offset));
    if (/Fasheek\s$/i.test(before)) return match;
    return replacement;
  });
}

export function cleanPublicCopy(value: string): string {
  let next = value.replace(/\bSoie\b/gi, "Model Me Pro");
  next = next.replace(/Model Me Pro or Model Me Pro LLC/g, "Model Me Pro LLC");
  next = next.replace(/Model Me Pro, Model Me Pro LLC/g, "Model Me Pro LLC");
  next = next.replace(/of Model Me Pro and Model Me Pro LLC/g, "of Model Me Pro LLC");
  next = next.replace(/Privacy Policy for Model Me Pro$/, "Privacy Policy");
  next = replacePhrase(next, /our personal magazine/gi, FASHEEK_NAME);
  next = replacePhrase(next, /a magazine site the founder will publish/gi, FASHEEK_NAME);
  next = replacePhrase(next, /the founder's magazine site/gi, FASHEEK_NAME);
  next = replacePhrase(next, /our magazine/gi, FASHEEK_NAME);
  next = replacePhrase(next, /the magazine/gi, FASHEEK_NAME);
  next = replacePhrase(next, /magazine features/gi, `features in ${FASHEEK_NAME}`);
  next = replacePhrase(next, /a magazine feature/gi, `a feature in ${FASHEEK_NAME}`);
  return next;
}

function cleanValue(value: unknown): unknown {
  if (typeof value === "string") return cleanPublicCopy(value);
  if (Array.isArray(value)) return value.map(cleanValue);
  if (value && typeof value === "object") {
    const next: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) next[key] = cleanValue(item);
    return next;
  }
  return value;
}

export function rewriteStoredPublicCopy() {
  if (typeof localStorage === "undefined") return;
  const keys: string[] = [];
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (!key) continue;
    if (key.startsWith("mmp.page.") || STORED_COPY_KEYS.has(key)) keys.push(key);
  }
  for (const key of keys) {
    const raw = localStorage.getItem(key);
    if (!raw || !/Soie|magazine/i.test(raw)) continue;
    try {
      const cleaned = JSON.stringify(cleanValue(JSON.parse(raw)));
      if (cleaned !== raw) localStorage.setItem(key, cleaned);
    } catch {
      continue;
    }
  }
}
