import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { usePurchase } from "../context/PurchaseContext";
import { usePageTitle } from "../lib/usePageTitle";

const MAX_ATTEMPTS = 6;
const POLL_MS = 2000;

export function CheckoutSuccessPage() {
  usePageTitle("Payment received · Model Me Pro");
  const { authUser, hasAccess, refreshAccess } = usePurchase();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let timer: number | undefined;

    async function poll(attempt: number) {
      const unlocked = await refreshAccess();
      if (cancelled) return;
      if (unlocked || attempt >= MAX_ATTEMPTS) {
        setChecking(false);
        return;
      }
      timer = window.setTimeout(() => {
        void poll(attempt + 1);
      }, POLL_MS);
    }

    void poll(1);

    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [refreshAccess]);

  async function recheck() {
    setChecking(true);
    await refreshAccess();
    setChecking(false);
  }

  return (
    <div className="wrap page-pad checkout-page">
      <p className="eyebrow">Checkout</p>
      {hasAccess ? (
        <>
          <h1>Payment received.</h1>
          <p className="lede">Your lessons are open. Welcome to Model Me Pro.</p>
          <div className="checkout-choices">
            <Link className="btn btn-solid" to="/courses">
              Start lessons
            </Link>
            <Link className="btn btn-line" to="/feed">
              Open the feed
            </Link>
          </div>
        </>
      ) : (
        <>
          <h1>Thank you for your payment.</h1>
          <p className="lede">
            {checking
              ? "Confirming your access with your account now…"
              : authUser
                ? "Your payment is still being confirmed. This usually finishes within a few seconds."
                : "Sign in to the account you used at checkout to see your unlocked lessons."}
          </p>
          <div className="checkout-choices">
            {authUser ? (
              <button type="button" className="btn btn-solid" disabled={checking} onClick={() => void recheck()}>
                {checking ? "Checking…" : "Check access again"}
              </button>
            ) : (
              <Link className="btn btn-solid" to="/create-profile">
                Sign in
              </Link>
            )}
            <Link className="btn btn-line" to="/courses">
              Go to lessons
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
