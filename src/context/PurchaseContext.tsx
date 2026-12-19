import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { fetchOwnAccess, type AccountRole } from "../lib/accountAuth";
import { readAdminSession, subscribeAdmin } from "../lib/admin";
import { supabase } from "../lib/supabaseClient";
import {
  PLANS,
  STORAGE_KEY,
  isPurchaseRecord,
  type PlanId,
  type PurchaseRecord,
} from "../content/program";

export type AuthUserSummary = {
  id: string;
  email: string;
  displayName: string;
  role: AccountRole | null;
};

type PurchaseContextValue = {
  purchase: PurchaseRecord | null;
  hasAccess: boolean;
  accessLoading: boolean;
  authUser: AuthUserSummary | null;
  isOpen: boolean;
  storageError: string | null;
  notice: string;
  refreshAccess: () => Promise<boolean>;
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
  const [hasAccess, setHasAccess] = useState(false);
  const [accessLoading, setAccessLoading] = useState(true);
  const [authUser, setAuthUser] = useState<AuthUserSummary | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [adminOn, setAdminOn] = useState(() => Boolean(readAdminSession()));

  useEffect(() => subscribeAdmin(() => setAdminOn(Boolean(readAdminSession()))), []);

  const refreshAccess = useCallback(async (): Promise<boolean> => {
    try {
      const state = await fetchOwnAccess();
      if (state.signedIn && state.userId) {
        setAuthUser({
          id: state.userId,
          email: state.email ?? "",
          displayName: state.displayName,
          role: state.role,
        });
        setHasAccess(state.hasAccess);
        setAccessLoading(false);
        return state.hasAccess;
      }
      setAuthUser(null);
      setHasAccess(false);
      setAccessLoading(false);
      return false;
    } catch {
      setAccessLoading(false);
      return false;
    }
  }, []);

  useEffect(() => {
    void refreshAccess();
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        setAuthUser(null);
        setHasAccess(false);
        setAccessLoading(false);
        return;
      }
      if (event === "SIGNED_IN" || event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED" || event === "USER_UPDATED") {
        void refreshAccess();
      }
    });
    return () => data.subscription.unsubscribe();
  }, [refreshAccess]);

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
    setNotice(existing ? "Purchase record cleared." : "");
  }, []);

  const value = useMemo(
    () => ({
      purchase,
      hasAccess,
      accessLoading,
      authUser,
      isOpen: hasAccess || adminOn || authUser?.role === "admin",
      storageError,
      notice,
      refreshAccess,
      recordPurchase,
      resetPurchase,
    }),
    [accessLoading, adminOn, authUser, hasAccess, notice, purchase, recordPurchase, refreshAccess, resetPurchase, storageError],
  );

  return <PurchaseContext.Provider value={value}>{children}</PurchaseContext.Provider>;
}

export function usePurchase() {
  const value = useContext(PurchaseContext);
  if (!value) throw new Error("usePurchase must be used within PurchaseProvider");
  return value;
}
