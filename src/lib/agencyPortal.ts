import { hasRecordedPayment, isPurchaseRecord } from "../content/program";

export const AGENCIES_KEY = "mmp.agencies.v1";
export const MODEL_DIRECTORY_KEY = "mmp.modelDirectory.v1";
export const INQUIRIES_KEY = "mmp.inquiries.v1";
export const AGENCY_SESSION_KEY = "mmp.agencySession.v1";
const MASTER_CODE_KEY = "mmp.masterCode.v1";
const MASTER_AGENCY_KEY = "mmp.masterAgency.v1";

const CHANGE_EVENT = "mmp-agency";

export const AGENCY_LEGAL =
  "Model Me Pro LLC is an educational coaching platform and editorial publication, not a licensed employment agency. Contracting happens directly between verified agencies and models off-platform.";

export const CODE_OF_CONDUCT =
  "I confirm I am an authorized representative of this business, will never charge models upfront fees, and understand that Model Me Pro LLC acts solely as an educational platform and directory with zero involvement in negotiations or contracts.";

export const HAIR_COLORS = ["Black", "Brown", "Blonde", "Red", "Auburn", "Gray/Silver", "Other"] as const;
export const EYE_COLORS = ["Brown", "Blue", "Green", "Hazel", "Gray", "Amber"] as const;
export const AGENCY_STATUSES = ["PENDING", "APPROVED", "REJECTED"] as const;

export const HEIGHT_MIN = 58;
export const HEIGHT_MAX = 77;
export const AGE_MIN = 18;
export const AGE_MAX = 65;

export type HairColor = (typeof HAIR_COLORS)[number];
export type EyeColor = (typeof EYE_COLORS)[number];
export type AgencyStatus = (typeof AGENCY_STATUSES)[number];

export type ModelDirectoryProfile = {
  modelId: string;
  isDirectoryVisible: boolean;
  stageName: string;
  city: string;
  country: string;
  dateOfBirth: string;
  heightInches: number;
  hairColor: HairColor;
  eyeColor: EyeColor;
  portfolioImages: string[];
  castingContactEmail: string;
};

export type VerificationDoc = {
  name: string;
  mime: string;
  dataUrl: string;
};

export type AgencyNotice = {
  id: string;
  subject: string;
  body: string;
  createdAt: string;
};

export type AgencyAccount = {
  id: string;
  companyName: string;
  websiteUrl: string;
  officialEmail: string;
  businessAddress: string;
  country: string;
  taxIdOrEin: string;
  talentLicenseNumber: string;
  verificationDoc?: VerificationDoc;
  activeLlcOrCorporation?: true;
  agreedToCodeOfConduct: true;
  status: AgencyStatus;
  createdAt: string;
  notices: AgencyNotice[];
  referralCode?: string;
};

export type CastingInquiry = {
  id: string;
  agencyId: string;
  modelId: string;
  projectTitle: string;
  shootDates: string;
  location: string;
  compensationDetails: string;
  message: string;
  createdAt: string;
};

export function subscribeAgency(onChange: () => void): () => void {
  function onStorage(event: StorageEvent) {
    if (
      event.key === AGENCIES_KEY ||
      event.key === MODEL_DIRECTORY_KEY ||
      event.key === INQUIRIES_KEY ||
      event.key === AGENCY_SESSION_KEY
    ) {
      onChange();
    }
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
  notify();
}

export function heightOptions(): number[] {
  return Array.from({ length: HEIGHT_MAX - HEIGHT_MIN + 1 }, (_, index) => HEIGHT_MIN + index);
}

export function formatHeight(inches: number): string {
  const feet = Math.floor(inches / 12);
  const rest = inches % 12;
  const cm = Math.round(inches * 2.54);
  return `${feet}'${rest}" / ${cm} cm`;
}

export function ageFromDateOfBirth(dateOfBirth: string, today = new Date()): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateOfBirth);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  let age = today.getFullYear() - year;
  const nowMonth = today.getMonth() + 1;
  if (nowMonth < month || (nowMonth === month && today.getDate() < day)) age -= 1;
  return age;
}

export function isConsumerEmail(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1] ?? "";
  if (!domain) return false;
  return ["gmail", "yahoo", "hotmail", "outlook"].some(
    (name) => domain === name || domain.startsWith(`${name}.`) || domain.includes(`.${name}.`),
  );
}

export function isHairColor(value: string): value is HairColor {
  return (HAIR_COLORS as readonly string[]).includes(value);
}

export function isEyeColor(value: string): value is EyeColor {
  return (EYE_COLORS as readonly string[]).includes(value);
}

function isModel(value: unknown): value is ModelDirectoryProfile {
  if (!value || typeof value !== "object") return false;
  const model = value as Partial<ModelDirectoryProfile>;
  return (
    typeof model.modelId === "string" &&
    typeof model.isDirectoryVisible === "boolean" &&
    typeof model.stageName === "string" &&
    typeof model.city === "string" &&
    typeof model.country === "string" &&
    typeof model.dateOfBirth === "string" &&
    typeof model.heightInches === "number" &&
    typeof model.hairColor === "string" &&
    isHairColor(model.hairColor) &&
    typeof model.eyeColor === "string" &&
    isEyeColor(model.eyeColor) &&
    Array.isArray(model.portfolioImages) &&
    model.portfolioImages.every((item) => typeof item === "string") &&
    typeof model.castingContactEmail === "string"
  );
}

function isDoc(value: unknown): value is VerificationDoc {
  if (!value || typeof value !== "object") return false;
  const doc = value as Partial<VerificationDoc>;
  return typeof doc.name === "string" && typeof doc.mime === "string" && typeof doc.dataUrl === "string";
}

function isNotice(value: unknown): value is AgencyNotice {
  if (!value || typeof value !== "object") return false;
  const notice = value as Partial<AgencyNotice>;
  return (
    typeof notice.id === "string" &&
    typeof notice.subject === "string" &&
    typeof notice.body === "string" &&
    typeof notice.createdAt === "string"
  );
}

function isAgency(value: unknown): value is AgencyAccount {
  if (!value || typeof value !== "object") return false;
  const agency = value as Partial<AgencyAccount>;
  return (
    typeof agency.id === "string" &&
    typeof agency.companyName === "string" &&
    typeof agency.websiteUrl === "string" &&
    typeof agency.officialEmail === "string" &&
    typeof agency.businessAddress === "string" &&
    typeof agency.country === "string" &&
    typeof agency.taxIdOrEin === "string" &&
    typeof agency.talentLicenseNumber === "string" &&
    (agency.verificationDoc === undefined || isDoc(agency.verificationDoc)) &&
    (agency.activeLlcOrCorporation === undefined || agency.activeLlcOrCorporation === true) &&
    agency.agreedToCodeOfConduct === true &&
    (agency.status === "PENDING" || agency.status === "APPROVED" || agency.status === "REJECTED") &&
    typeof agency.createdAt === "string" &&
    Array.isArray(agency.notices) &&
    agency.notices.every(isNotice)
  );
}

function isInquiry(value: unknown): value is CastingInquiry {
  if (!value || typeof value !== "object") return false;
  const inquiry = value as Partial<CastingInquiry>;
  return (
    typeof inquiry.id === "string" &&
    typeof inquiry.agencyId === "string" &&
    typeof inquiry.modelId === "string" &&
    typeof inquiry.projectTitle === "string" &&
    typeof inquiry.shootDates === "string" &&
    typeof inquiry.location === "string" &&
    typeof inquiry.compensationDetails === "string" &&
    typeof inquiry.message === "string" &&
    typeof inquiry.createdAt === "string"
  );
}

export function readModelDirectory(): ModelDirectoryProfile[] {
  const parsed = readJson<unknown>(MODEL_DIRECTORY_KEY, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(isModel);
}

export function readModelProfile(modelId: string): ModelDirectoryProfile | undefined {
  return readModelDirectory().find((model) => model.modelId === modelId);
}

export function saveModelProfile(profile: ModelDirectoryProfile) {
  const rest = readModelDirectory().filter((model) => model.modelId !== profile.modelId);
  writeJson(MODEL_DIRECTORY_KEY, [...rest, profile]);
}

export function removeModelProfile(modelId: string) {
  writeJson(
    MODEL_DIRECTORY_KEY,
    readModelDirectory().filter((model) => model.modelId !== modelId),
  );
}

function paidModelIds(): Set<string> {
  const ids = new Set<string>();
  try {
    const purchaseRaw = localStorage.getItem("mmp.demoPurchase.v1");
    const purchase = purchaseRaw ? (JSON.parse(purchaseRaw) as unknown) : null;
    if (!isPurchaseRecord(purchase) || !hasRecordedPayment(purchase)) return ids;
    const email = purchase.email.trim().toLowerCase();
    ids.add(email || "local");
    const profilesRaw = localStorage.getItem("mmp.profiles.v1");
    if (profilesRaw) {
      const profiles = JSON.parse(profilesRaw) as Array<{ id?: string; plan?: string }>;
      if (Array.isArray(profiles)) {
        for (const profile of profiles) {
          if (profile && typeof profile.id === "string" && (profile.plan === "upfront" || profile.plan === "installments")) {
            ids.add(profile.id);
          }
        }
      }
    }
  } catch {
    return ids;
  }
  return ids;
}

export function visibleDirectoryModels(): ModelDirectoryProfile[] {
  const paid = paidModelIds();
  return readModelDirectory().filter((model) => {
    if (!model.isDirectoryVisible || !paid.has(model.modelId)) return false;
    const age = ageFromDateOfBirth(model.dateOfBirth);
    return age !== null && age >= AGE_MIN && model.stageName.trim().length > 0;
  });
}

export function readAgencies(): AgencyAccount[] {
  const parsed = readJson<unknown>(AGENCIES_KEY, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(isAgency);
}

export function readAgency(id: string): AgencyAccount | undefined {
  return readAgencies().find((agency) => agency.id === id);
}

export function readAgencySession(): AgencyAccount | undefined {
  const id = readJson<unknown>(AGENCY_SESSION_KEY, "");
  if (typeof id !== "string" || !id) return undefined;
  return readAgency(id);
}

export function readMasterCode(): string {
  return readStoredId(MASTER_CODE_KEY);
}

export function claimMasterCode(code: string): string {
  const existing = readMasterCode();
  if (existing) return existing;
  const trimmed = code.trim();
  if (!trimmed) return "";
  localStorage.setItem(MASTER_CODE_KEY, JSON.stringify(trimmed));
  return trimmed;
}

export function replaceMasterCode(code: string): string {
  const trimmed = code.trim();
  if (!trimmed) return readMasterCode();
  localStorage.setItem(MASTER_CODE_KEY, JSON.stringify(trimmed));
  return trimmed;
}

function readStoredId(key: string): string {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return "";
    const parsed = JSON.parse(raw) as unknown;
    return typeof parsed === "string" ? parsed : "";
  } catch {
    return "";
  }
}

function signInAgency(agency: AgencyAccount) {
  localStorage.setItem(AGENCY_SESSION_KEY, JSON.stringify(agency.id));
  notify();
}

export function registerAgency(input: Omit<AgencyAccount, "id" | "status" | "createdAt" | "notices" | "agreedToCodeOfConduct"> & { agreedToCodeOfConduct: true }): AgencyAccount {
  const code = input.referralCode?.trim() ?? "";
  const masterCode = readStoredId(MASTER_CODE_KEY);
  if (code && masterCode && code === masterCode) {
    const existing = readAgency(readStoredId(MASTER_AGENCY_KEY));
    if (existing) {
      signInAgency(existing);
      return existing;
    }
  }
  const companyName = input.companyName.trim();
  const officialEmail = input.officialEmail.trim();
  if (companyName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(officialEmail) || isConsumerEmail(officialEmail)) {
    throw new Error("business-account");
  }
  if (input.activeLlcOrCorporation !== true) {
    throw new Error("business-entity");
  }
  const agency: AgencyAccount = {
    ...input,
    companyName,
    officialEmail,
    referralCode: code,
    id: crypto.randomUUID(),
    agreedToCodeOfConduct: true,
    status: "PENDING",
    createdAt: new Date().toISOString(),
    notices: [],
  };
  writeJson(AGENCIES_KEY, [...readAgencies(), agency]);
  signInAgency(agency);
  if (code && (!masterCode || code === masterCode)) {
    localStorage.setItem(MASTER_CODE_KEY, JSON.stringify(code));
    localStorage.setItem(MASTER_AGENCY_KEY, JSON.stringify(agency.id));
  }
  return agency;
}

export function setAgencyStatus(id: string, status: "APPROVED" | "REJECTED") {
  const agencies = readAgencies().map((agency) => {
    if (agency.id !== id) return agency;
    const notice: AgencyNotice = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      subject: status === "APPROVED" ? "Directory access is open" : "Directory access stays closed",
      body:
        status === "APPROVED"
          ? `${agency.companyName} is verified. Directory access is open.`
          : `${agency.companyName} was not verified. Directory access stays closed.`,
    };
    return { ...agency, status, notices: [...agency.notices, notice] };
  });
  writeJson(AGENCIES_KEY, agencies);
}

export function readInquiries(modelId?: string): CastingInquiry[] {
  const parsed = readJson<unknown>(INQUIRIES_KEY, []);
  if (!Array.isArray(parsed)) return [];
  const inquiries = parsed.filter(isInquiry);
  if (!modelId) return inquiries;
  return inquiries.filter((inquiry) => inquiry.modelId === modelId);
}

export function saveInquiry(input: Omit<CastingInquiry, "id" | "createdAt">): CastingInquiry {
  const inquiry: CastingInquiry = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  writeJson(INQUIRIES_KEY, [...readInquiries(), inquiry]);
  return inquiry;
}

export function readFileAsDataUrl(file: File, maxBytes: number): Promise<string> {
  if (file.size > maxBytes) return Promise.reject(new Error("too-large"));
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("read"));
    reader.readAsDataURL(file);
  });
}
