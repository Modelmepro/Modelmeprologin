import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AccountNeeded } from "../components/AccountNeeded";
import { type PlanId } from "../content/program";
import { usePurchase } from "../context/PurchaseContext";
import { accountExists } from "../lib/entryGate";
import { readFreeProfile } from "../lib/feed";
import { usePageCopy } from "../lib/usePageCopy";
import { usePageTitle } from "../lib/usePageTitle";

export function CheckoutPage() {
  usePageTitle("Checkout · Model Me Pro");
  const editor = usePageCopy("mmp.page.checkout.v1", {
    eyebrow: "Checkout",
    title: "It’s your choice.",
    lede: "",
    fullPayment: "Full payment $1,200",
    payOverTime: "Pay over time",
  });
  const copy = editor.shown;
  const { recordPurchase } = usePurchase();
  const [params, setParams] = useSearchParams();
  const [busy, setBusy] = useState<PlanId | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const sessionId = params.get("session_id");
    if (!sessionId) return;
    let cancelled = false;
    (async () => {
      const response = await fetch(`/api/checkout/session?session_id=${encodeURIComponent(sessionId)}`);
      const data = (await response.json()) as { paid?: boolean; plan?: string; paidAt?: string };
      if (cancelled) return;
      if (
        data.paid &&
        (data.plan === "upfront" || data.plan === "installments") &&
        typeof data.paidAt === "string" &&
        data.paidAt.length > 0
      ) {
        const account = readFreeProfile();
        recordPurchase({
          plan: data.plan,
          name: account?.name || account?.stageName || "",
          email: "",
          paidAt: data.paidAt,
        });
      }
      setParams({}, { replace: true });
    })().catch(() => {
      if (!cancelled) setParams({}, { replace: true });
    });
    return () => {
      cancelled = true;
    };
  }, [params, recordPurchase, setParams]);

  async function openStripe(plan: PlanId) {
    setError("");
    setBusy(plan);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = (await response.json()) as { url?: string };
      if (!response.ok || typeof data.url !== "string" || !data.url.startsWith("https://checkout.stripe.com/")) {
        setError("The payment form could not be opened.");
        setBusy(null);
        return;
      }
      window.location.assign(data.url);
    } catch {
      setError("The payment form could not be opened.");
      setBusy(null);
    }
  }

  if (!accountExists()) return <AccountNeeded />;

  return (
    <div className="wrap page-pad checkout-page">
      <h1>{copy.title}</h1>
      {error ? <p className="field-error">{error}</p> : null}
      <div className="checkout-choices">
        <button type="button" className="btn btn-solid" disabled={busy !== null} onClick={() => openStripe("upfront")}>
          {copy.fullPayment}
        </button>
        <button
          type="button"
          className="btn btn-solid"
          disabled={busy !== null}
          onClick={() => openStripe("installments")}
        >
          {copy.payOverTime}
        </button>
      </div>
    </div>
  );
}
