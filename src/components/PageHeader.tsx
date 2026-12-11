import type { ReactNode } from "react";
import { withFasheek } from "../lib/publicCopy";

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
}) {
  return (
    <header className="page-header">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{typeof lede === "string" ? withFasheek(lede) : lede}</p> : null}
    </header>
  );
}
