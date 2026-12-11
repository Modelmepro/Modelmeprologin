import { useEffect, useRef, useState } from "react";

export type CopyValue = string | string[];
export type CopyShape = Record<string, CopyValue>;

function matches(original: CopyShape, value: unknown): value is CopyShape {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return Object.keys(original).every((key) => {
    const expected = original[key];
    const actual = record[key];
    if (typeof expected === "string") return typeof actual === "string";
    return (
      Array.isArray(actual) &&
      actual.length === expected.length &&
      actual.every((item) => typeof item === "string")
    );
  });
}

export function readPageCopy<T extends CopyShape>(storageKey: string, original: T): T {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return original;
    const parsed: unknown = JSON.parse(raw);
    if (!matches(original, parsed)) return original;
    const saved = parsed as T;
    const next = { ...original };
    for (const key of Object.keys(original)) {
      next[key as keyof T] = saved[key as keyof T];
    }
    return next;
  } catch {
    return original;
  }
}

export function usePageCopy<T extends CopyShape>(storageKey: string, original: T) {
  const originalRef = useRef(original);
  originalRef.current = original;
  const [copy, setCopy] = useState<T>(() => readPageCopy(storageKey, original));
  const [draft, setDraft] = useState<T>(copy);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const next = readPageCopy(storageKey, originalRef.current);
    setCopy(next);
    setDraft(next);
    setEditing(false);
    setError("");
  }, [storageKey]);

  const shown = editing ? draft : copy;

  function setText(field: string, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function setListItem(field: string, index: number, value: string) {
    setDraft((current) => {
      const list = current[field];
      if (!Array.isArray(list)) return current;
      return {
        ...current,
        [field]: list.map((item, itemIndex) => (itemIndex === index ? value : item)),
      };
    });
  }

  function openEditor() {
    setDraft(copy);
    setError("");
    setEditing(true);
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(draft));
    } catch {
      setError("The edit could not be saved.");
      return;
    }
    setCopy(draft);
    setEditing(false);
    setError("");
  }

  function restore() {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      setError("The original copy could not be restored.");
      return;
    }
    const next = originalRef.current;
    setCopy(next);
    setDraft(next);
    setEditing(false);
    setError("");
  }

  function cancel() {
    setDraft(copy);
    setEditing(false);
    setError("");
  }

  return { shown, editing, error, setText, setListItem, openEditor, save, restore, cancel };
}
