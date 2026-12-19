export const STORAGE_KEY = "mmp.demoPurchase.v1";

export type PlanId = "upfront";

export type PurchaseRecord = {
  plan: PlanId;
  name: string;
  email: string;
  recordedAt: string;
  paidAt?: string;
};

export function hasRecordedPayment(record: PurchaseRecord | null | undefined): boolean {
  return typeof record?.paidAt === "string" && record.paidAt.length > 0;
}

export const PROGRAM_PRICE = 1200;

export const PLANS: Record<
  PlanId,
  {
    id: PlanId;
    name: string;
    amountLabel: string;
    summary: string;
  }
> = {
  upfront: {
    id: "upfront",
    name: "One-time payment",
    amountLabel: "$1,200",
    summary:
      "One payment of $1,200 at enrollment. Flexible payment options, including Affirm, are available at checkout.",
  },
};

export function isPlanId(value: string | null): value is PlanId {
  return value === "upfront";
}

export function formatDollars(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRecordedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
}

export function isPurchaseRecord(value: unknown): value is PurchaseRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<PurchaseRecord>;
  return (
    record.plan === "upfront" &&
    typeof record.name === "string" &&
    typeof record.email === "string" &&
    typeof record.recordedAt === "string" &&
    record.recordedAt.length > 0
  );
}

export const INCLUDED = [
  "All six lessons: posing, runway, networking, on-camera presence, portfolio prep, peer support",
  "Coaching aimed at exposure, features in Fasheek magazine, and real-world opportunities",
  "In-Network Private platform to connect with like minded individuals and potential future contracts",
  "Promotion of who you are and opportunity to scale",
  "The possibility of a fully covered, high end, luxury Experience and featured in Fasheek magazine. First class flights, hotels and food all covered for the Events you are invited to attend. Travel is an opportunity, not a promise.",
] as const;

export const PLAIN_LIMITS = [
  "Model Me Pro LLC offers a lesson. It is not an agency.",
  "It is not a modeling agency and not a talent agency.",
] as const;
