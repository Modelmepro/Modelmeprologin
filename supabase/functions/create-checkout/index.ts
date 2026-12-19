import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";
import Stripe from "npm:stripe";

const DEFAULT_PRICE_ID = "price_1UnOMUCMCx25bAU9smHJ21bA";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function resolveOrigin(req: Request): string {
  const configured = Deno.env.get("SITE_URL")?.trim();
  const candidates = [req.headers.get("origin")?.trim(), configured];
  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.origin;
      }
    } catch {
      // ignore invalid URL
    }
  }
  return "https://modelmepro.co";
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  const stripeSecretKey = Deno.env.get("STRIPE_SECRET_KEY");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");

  if (!stripeSecretKey || !supabaseUrl || !supabaseAnonKey) {
    console.error("Missing required server environment variables.");
    return json({ error: "Checkout is not configured yet." }, 500);
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) {
    return json({ error: "Sign in before starting checkout." }, 401);
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authHeader } },
  });

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return json({ error: "Sign in before starting checkout." }, 401);
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("has_access, stripe_customer_id")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.has_access === true) {
    return json({ error: "Your account already has full access." }, 409);
  }

  const stripe = new Stripe(stripeSecretKey);
  const priceId = Deno.env.get("STRIPE_PRICE_ID")?.trim() || DEFAULT_PRICE_ID;
  const origin = resolveOrigin(req);

  const sessionParams: Stripe.Checkout.SessionCreateParams = {
    mode: "payment",
    line_items: [{ price: priceId, quantity: 1 }],
    client_reference_id: user.id,
    automatic_tax: { enabled: true },
    allow_promotion_codes: true,
    billing_address_collection: "auto",
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout/cancel`,
    ...(profile?.stripe_customer_id
      ? { customer: profile.stripe_customer_id }
      : user.email
        ? { customer_email: user.email }
        : {}),
  };

  try {
    const session = await stripe.checkout.sessions.create(sessionParams);
    if (!session.url) {
      return json({ error: "Could not start checkout." }, 502);
    }
    return json({ url: session.url }, 200);
  } catch (err) {
    console.error("Stripe checkout session error:", err);
    return json({ error: "Could not start checkout." }, 502);
  }
});
