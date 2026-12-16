import { supabase } from "./supabaseClient";

export type AdminModelProfile = {
  id: string;
  name: string;
  stageName: string;
  email: string;
  age: number;
  location: string;
  heightInches: number;
  weightLbs: number;
  category: string;
  plan: string;
};

export type AdminAgencyStatus = "PENDING" | "APPROVED" | "DECLINED";

export type AdminAgency = {
  id: string;
  companyName: string;
  officialEmail: string;
  contactName: string;
  city: string;
  website: string;
  status: AdminAgencyStatus;
};

type RemoteModelRow = {
  id: string;
  name: string;
  stage_name: string;
  email: string;
  age: number;
  location: string;
  height_inches: number;
  weight_lbs: number;
  category: string;
  plan: string;
};

type RemoteAgencyRow = {
  id: string;
  company_name: string;
  official_email: string;
  contact_name: string;
  city: string;
  website: string;
  status: string;
};

const DEMO_MODELS: AdminModelProfile[] = [
  { id: "demo-m1", name: "Camila Reyes", stageName: "Camila R.", email: "camila.reyes@demo.modelmepro.co", age: 21, location: "Los Angeles, CA", heightInches: 69, weightLbs: 122, category: "Editorial", plan: "Full program" },
  { id: "demo-m2", name: "Naomi Brooks", stageName: "Naomi B.", email: "naomi.brooks@demo.modelmepro.co", age: 24, location: "New York, NY", heightInches: 71, weightLbs: 130, category: "Runway", plan: "Full program" },
  { id: "demo-m3", name: "Sienna Morales", stageName: "Sienna M.", email: "sienna.morales@demo.modelmepro.co", age: 19, location: "Miami, FL", heightInches: 67, weightLbs: 114, category: "Commercial", plan: "Four-payment plan" },
  { id: "demo-m4", name: "Maya Lin", stageName: "Maya L.", email: "maya.lin@demo.modelmepro.co", age: 26, location: "Chicago, IL", heightInches: 68, weightLbs: 118, category: "Beauty", plan: "Full program" },
  { id: "demo-m5", name: "Jordan Ellis", stageName: "Jordan E.", email: "jordan.ellis@demo.modelmepro.co", age: 28, location: "Atlanta, GA", heightInches: 73, weightLbs: 168, category: "Editorial", plan: "Full program" },
  { id: "demo-m6", name: "Tessa Vance", stageName: "Tessa V.", email: "tessa.vance@demo.modelmepro.co", age: 22, location: "Austin, TX", heightInches: 66, weightLbs: 112, category: "Commercial", plan: "Four-payment plan" },
  { id: "demo-m7", name: "Elena Novak", stageName: "Elena N.", email: "elena.novak@demo.modelmepro.co", age: 31, location: "New York, NY", heightInches: 70, weightLbs: 128, category: "Runway", plan: "Full program" },
  { id: "demo-m8", name: "Devon Cole", stageName: "Devon C.", email: "devon.cole@demo.modelmepro.co", age: 25, location: "Los Angeles, CA", heightInches: 72, weightLbs: 162, category: "Fitness", plan: "Full program" },
  { id: "demo-m9", name: "Amara Okafor", stageName: "Amara O.", email: "amara.okafor@demo.modelmepro.co", age: 23, location: "Seattle, WA", heightInches: 70, weightLbs: 134, category: "Editorial", plan: "Four-payment plan" },
  { id: "demo-m10", name: "Hana Sato", stageName: "Hana S.", email: "hana.sato@demo.modelmepro.co", age: 29, location: "Miami, FL", heightInches: 65, weightLbs: 108, category: "Beauty", plan: "Free profile" },
];

const DEMO_AGENCIES: AdminAgency[] = [
  { id: "demo-a1", companyName: "Lumen Talent Management", officialEmail: "casting@lumentalent.demo", contactName: "Claire Bennett", city: "New York, NY", website: "https://lumentalent.demo", status: "PENDING" },
  { id: "demo-a2", companyName: "Pacific Frame Casting", officialEmail: "bookings@pacificframe.demo", contactName: "Marcus Vega", city: "Los Angeles, CA", website: "https://pacificframe.demo", status: "PENDING" },
  { id: "demo-a3", companyName: "Solstice Model Group", officialEmail: "scouts@solsticemodels.demo", contactName: "Valeria Cruz", city: "Miami, FL", website: "https://solsticemodels.demo", status: "PENDING" },
  { id: "demo-a4", companyName: "Mercer & Co. Talent", officialEmail: "hello@mercertalent.demo", contactName: "Hannah Park", city: "Chicago, IL", website: "https://mercertalent.demo", status: "APPROVED" },
  { id: "demo-a5", companyName: "Atelier North Casting", officialEmail: "desk@ateliernorth.demo", contactName: "Darius Webb", city: "Atlanta, GA", website: "https://ateliernorth.demo", status: "APPROVED" },
];

export function formatHeight(inches: number): string {
  const feet = Math.floor(inches / 12);
  const rem = inches % 12;
  return `${feet}'${rem}"`;
}

function mapModel(row: RemoteModelRow): AdminModelProfile {
  return {
    id: row.id,
    name: row.name,
    stageName: row.stage_name,
    email: row.email,
    age: row.age,
    location: row.location,
    heightInches: row.height_inches,
    weightLbs: row.weight_lbs,
    category: row.category,
    plan: row.plan,
  };
}

function mapAgency(row: RemoteAgencyRow): AdminAgency {
  const status: AdminAgencyStatus =
    row.status === "APPROVED" || row.status === "DECLINED" ? row.status : "PENDING";
  return {
    id: row.id,
    companyName: row.company_name,
    officialEmail: row.official_email,
    contactName: row.contact_name,
    city: row.city,
    website: row.website,
    status,
  };
}

export async function fetchAdminModels(): Promise<{ rows: AdminModelProfile[]; fromSupabase: boolean }> {
  const { data: sessionData } = await supabase.auth.getSession();
  if (!sessionData.session) {
    return { rows: DEMO_MODELS, fromSupabase: false };
  }
  const { data, error } = await supabase
    .from("model_profiles")
    .select("id, name, stage_name, email, age, location, height_inches, weight_lbs, category, plan")
    .order("name", { ascending: true });
  if (error || !data) {
    return { rows: [], fromSupabase: true };
  }
  return { rows: (data as RemoteModelRow[]).map(mapModel), fromSupabase: true };
}

export async function fetchAdminAgencies(): Promise<{ rows: AdminAgency[]; fromSupabase: boolean }> {
  const { data: sessionData } = await supabase.auth.getSession();
  if (!sessionData.session) {
    return { rows: DEMO_AGENCIES, fromSupabase: false };
  }
  const { data, error } = await supabase
    .from("agencies")
    .select("id, company_name, official_email, contact_name, city, website, status")
    .order("created_at", { ascending: false });
  if (error || !data) {
    return { rows: [], fromSupabase: true };
  }
  return { rows: (data as RemoteAgencyRow[]).map(mapAgency), fromSupabase: true };
}

export async function updateAdminAgencyStatus(
  id: string,
  status: AdminAgencyStatus,
  fromSupabase: boolean,
): Promise<{ ok: true } | { ok: false; message: string }> {
  if (!fromSupabase) return { ok: true };
  const { error } = await supabase
    .from("agencies")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) return { ok: false, message: error.message };
  return { ok: true };
}

export async function removeAdminAgency(
  id: string,
  fromSupabase: boolean,
): Promise<{ ok: true } | { ok: false; message: string }> {
  if (!fromSupabase) return { ok: true };
  const { error } = await supabase.from("agencies").delete().eq("id", id);
  if (error) return { ok: false, message: error.message };
  return { ok: true };
}
