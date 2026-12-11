import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { readAdminSession, subscribeAdmin } from "../lib/admin";
import {
  PLANS,
  STORAGE_KEY,
  hasRecordedPayment,
  isPurchaseRecord,
  type PlanId,
  type PurchaseRecord,
} from "../content/program";

type PurchaseContextValue = {
  purchase: PurchaseRecord | null;
  isOpen: boolean;
  storageError: string | null;
  notice: string;
  recordPurchase: (input: { plan: PlanId; name: string; email: string; paidAt?: string }) => boolean;
  resetPurchase: () => void;
};

const PurchaseContext = createContext<PurchaseContextValue | null>(null);

function readStored(): PurchaseRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isPurchaseRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function PurchaseProvider({ children }: { children: ReactNode }) {
  const [purchase, setPurchase] = useState<PurchaseRecord | null>(() => readStored());
  const [storageError, setStorageError] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [adminOn, setAdminOn] = useState(() => Boolean(readAdminSession()));

  useEffect(() => subscribeAdmin(() => setAdminOn(Boolean(readAdminSession()))), []);

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEY) setPurchase(readStored());
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const recordPurchase = useCallback((input: { plan: PlanId; name: string; email: string; paidAt?: string }) => {
    const paidAt = input.paidAt?.trim() || "";
    const next: PurchaseRecord = {
      plan: input.plan,
      name: input.name.trim(),
      email: input.email.trim(),
      recordedAt: new Date().toISOString(),
      ...(paidAt ? { paidAt } : {}),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setStorageError("The plan could not be saved.");
      return false;
    }
    setPurchase(next);
    setStorageError(null);
    setNotice(`${PLANS[input.plan].name} is selected.`);
    return true;
  }, []);

  const resetPurchase = useCallback(() => {
    const existing = readStored();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      setStorageError("The plan could not be cleared.");
      return;
    }
    setPurchase(null);
    setStorageError(null);
    setNotice(existing ? "The plan was cleared." : "Choose a plan.");
  }, []);

  const value = useMemo(
    () => ({
      purchase,
      isOpen: hasRecordedPayment(purchase) || adminOn,
      storageError,
      notice,
      recordPurchase,
      resetPurchase,
    }),
    [adminOn, notice, purchase, recordPurchase, resetPurchase, storageError],
  );

  return <PurchaseContext.Provider value={value}>{children}</PurchaseContext.Provider>;
}

export function usePurchase() {
  const value = useContext(PurchaseContext);
  if (!value) throw new Error("usePurchase must be used within PurchaseProvider");
  return value;
}
