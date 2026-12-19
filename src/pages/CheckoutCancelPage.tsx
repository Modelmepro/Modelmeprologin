import { Link } from "react-router-dom";
import { usePageTitle } from "../lib/usePageTitle";

export function CheckoutCancelPage() {
  usePageTitle("Checkout canceled · Model Me Pro");

  return (
    <div className="wrap page-pad checkout-page">
      <p className="eyebrow">Checkout</p>
      <h1>Checkout canceled.</h1>
      <p className="lede">No payment was taken. You can return to checkout whenever you are ready.</p>
      <div className="checkout-choices">
        <Link className="btn btn-solid" to="/checkout">
          Return to checkout
        </Link>
        <Link className="btn btn-line" to="/courses">
          Back to lessons
        </Link>
      </div>
    </div>
  );
}
