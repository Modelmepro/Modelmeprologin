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
    title: "The lesson is $1,200.",
    lede: "One-time payment. Flexible payment options, including Affirm, are available at checkout.",
    fullPayment: "Full payment $1,200",
  });
  const copy = editor.shown;
  const { recordPurchase } = usePurchase();
  const [params, setParams] = useSearchParams();
  const [busy, setBusy] = useState(false);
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
        data.plan === "upfront" &&
        typeof data.paidAt === "string" &&
        data.paidAt.length > 0
      ) {
        const account = readFreeProfile();
        recordPurchase({
          plan: "upfront",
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
    setBusy(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = (await response.json()) as { url?: string };
      if (!response.ok || typeof data.url !== "string" || !data.url.startsWith("https://checkout.stripe.com/")) {
        setError("The payment form could not be opened.");
        setBusy(false);
        return;
      }
      window.location.assign(data.url);
    } catch {
      setError("The payment form could not be opened.");
      setBusy(false);
    }
  }

  if (!accountExists()) return <AccountNeeded />;

  return (
    <div className="wrap page-pad checkout-page">
      <h1>{copy.title}</h1>
      {copy.lede ? <p className="lede">{copy.lede}</p> : null}
      {error ? <p className="field-error">{error}</p> : null}
      <div className="checkout-choices">
        <button type="button" className="btn btn-solid" disabled={busy} onClick={() => openStripe("upfront")}>
          {copy.fullPayment}
        </button>
      </div>
    </div>
  );
}
