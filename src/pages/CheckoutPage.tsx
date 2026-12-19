import { useState } from "react";
import { Link } from "react-router-dom";
import { usePurchase } from "../context/PurchaseContext";
import { supabase } from "../lib/supabaseClient";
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
  const { authUser, hasAccess, accessLoading } = usePurchase();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function openStripe() {
    setError("");
    setBusy(true);
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) {
        setError("Sign in to your account before starting checkout.");
        setBusy(false);
        return;
      }

      const { data, error: fnError } = await supabase.functions.invoke<{ url?: string; error?: string }>(
        "create-checkout",
      );

      if (fnError) {
        setError(data?.error || "The payment form could not be opened.");
        setBusy(false);
        return;
      }

      if (typeof data?.url !== "string" || !data.url.startsWith("https://checkout.stripe.com/")) {
        setError(data?.error || "The payment form could not be opened.");
        setBusy(false);
        return;
      }

      window.location.assign(data.url);
    } catch {
      setError("The payment form could not be opened.");
      setBusy(false);
    }
  }

  if (accessLoading) {
    return (
      <div className="wrap page-pad checkout-page">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="lede">Checking your account…</p>
      </div>
    );
  }

  if (!authUser) {
    return (
      <div className="wrap page-pad checkout-page">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>Sign in to continue.</h1>
        <p className="lede">
          Create or sign in to your Model Me Pro account first so your payment unlocks your lessons automatically.
        </p>
        <div className="checkout-choices">
          <Link className="btn btn-solid" to="/create-profile">
            Sign in or create account
          </Link>
        </div>
      </div>
    );
  }

  if (hasAccess) {
    return (
      <div className="wrap page-pad checkout-page">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>Your lessons are open.</h1>
        <p className="lede">Your account already has full access to Model Me Pro.</p>
        <div className="checkout-choices">
          <Link className="btn btn-solid" to="/courses">
            Go to lessons
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap page-pad checkout-page">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h1>{copy.title}</h1>
      {copy.lede ? <p className="lede">{copy.lede}</p> : null}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="checkout-choices">
        <button type="button" className="btn btn-solid" disabled={busy} onClick={() => void openStripe()}>
          {busy ? "Opening checkout…" : copy.fullPayment}
        </button>
      </div>
    </div>
  );
}
