import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { usePurchase } from "../context/PurchaseContext";

export function LessonLock({ children }: { children: ReactNode }) {
  const { isOpen } = usePurchase();
  const navigate = useNavigate();
  if (isOpen) return <>{children}</>;
  return (
    <div className="lesson-plan-lock">
      <div className="lesson-plan-under" aria-hidden="true">
        {children}
      </div>
      <div className="lesson-lock-pop" role="dialog" aria-modal="true" aria-label="Buy now to unlock.">
        <button type="button" className="btn btn-solid" onClick={() => navigate("/checkout")}>
          Buy now to unlock.
        </button>
      </div>
    </div>
  );
}
