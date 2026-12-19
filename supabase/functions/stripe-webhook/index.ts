// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "jsr:@supabase/server@^1";
import Stripe from "npm:stripe";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!);

export default {
  fetch: withSupabase({ auth: "none" }, async (req, { supabaseAdmin }) => {
    const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
    if (!webhookSecret) {
      console.error("STRIPE_WEBHOOK_SECRET is not configured.");
      return Response.json({ error: "Webhook not configured" }, { status: 500 });
    }

    const sig = req.headers.get("stripe-signature");
    if (!sig) {
      return Response.json({ error: "Missing stripe-signature header" }, { status: 400 });
    }

    const body = await req.text();

    let event: Stripe.Event;
    try {
      event = await stripe.webhooks.constructEventAsync(body, sig, webhookSecret);
    } catch {
      return Response.json({ error: "Invalid signature" }, { status: 401 });
    }

    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.payment_status === "paid") {
          const userId = session.client_reference_id?.trim();
          if (!userId) {
            console.error(`Webhook event ${event.id} missing client_reference_id.`);
            return Response.json({ error: "Missing client_reference_id" }, { status: 400 });
          }

          const stripeCustomerId =
            typeof session.customer === "string"
              ? session.customer
              : session.customer?.id ?? null;

          const updatePayload: { has_access: boolean; stripe_customer_id?: string | null } = {
            has_access: true,
          };
          if (stripeCustomerId) {
            updatePayload.stripe_customer_id = stripeCustomerId;
          }

          const { error } = await supabaseAdmin
            .from("profiles")
            .update(updatePayload)
            .eq("id", userId);

          if (error) {
            console.error(`Failed to grant access for user ${userId}:`, error.message);
            return Response.json({ error: "Database update failed" }, { status: 500 });
          }
        }
        break;
      }
    }

    console.log(`Event received: ${event.id}`);
    return Response.json({ received: true });
  }),
};
