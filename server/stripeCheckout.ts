import type { Connect, Plugin } from "vite";
import { loadEnv } from "vite";

type PlanId = "upfront" | "installments";

function isPlan(value: unknown): value is PlanId {
  return value === "upfront" || value === "installments";
}

function readBody(req: Connect.IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function sendJson(res: Connect.ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(body));
}

async function stripeForm(secret: string, path: string, body?: URLSearchParams) {
  const response = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      authorization: `Bearer ${secret}`,
      ...(body ? { "content-type": "application/x-www-form-urlencoded" } : {}),
    },
    body,
  });
  const payload = (await response.json()) as {
    url?: string;
    payment_status?: string;
    status?: string;
    created?: number;
    metadata?: { plan?: string };
    error?: { message?: string };
  };
  return { ok: response.ok, payload };
}

function sessionFields(plan: PlanId, origin: string): URLSearchParams {
  const fields = new URLSearchParams();
  fields.set("ui_mode", "hosted_page");
  fields.set("billing_address_collection", "auto");
  fields.set("phone_number_collection[enabled]", "false");
  fields.set("automatic_tax[enabled]", "false");
  fields.set("allow_promotion_codes", "true");
  fields.set("submit_type", "auto");
  fields.set("saved_payment_method_options[payment_method_save]", "enabled");
  fields.set("integration_identifier", "hosted_web_0001");
  fields.set("origin_context", "web");
  fields.set("success_url", `${origin}/checkout?session_id={CHECKOUT_SESSION_ID}`);
  fields.set("cancel_url", `${origin}/checkout`);
  fields.set("metadata[plan]", plan);
  fields.set("line_items[0][quantity]", "1");
  fields.set("line_items[0][price_data][currency]", "usd");
  fields.set("line_items[0][price_data][product_data][name]", "Model Me Pro lesson");
  if (plan === "installments") {
    fields.set("mode", "subscription");
    fields.set("payment_method_collection", "always");
    fields.set("line_items[0][price_data][unit_amount]", "30000");
    fields.set(
      "line_items[0][price_data][product_data][description]",
      "Pay over time. $300.",
    );
    fields.set("line_items[0][price_data][recurring][interval]", "month");
  } else {
    fields.set("mode", "payment");
    fields.set("line_items[0][price_data][unit_amount]", "120000");
    fields.set("line_items[0][price_data][product_data][description]", "Full payment $1,200.");
  }
  return fields;
}

export function stripeCheckout(): Plugin {
  return {
    name: "stripe-checkout",
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, "");
      const secret = env.STRIPE_SECRET_KEY || "";
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url || "/", "http://127.0.0.1");
        if (url.pathname === "/api/checkout/session" && req.method === "GET") {
          const sessionId = url.searchParams.get("session_id") || "";
          if (!secret || !sessionId.startsWith("cs_")) {
            sendJson(res, 400, { paid: false });
            return;
          }
          const { ok, payload } = await stripeForm(secret, `checkout/sessions/${encodeURIComponent(sessionId)}`);
          const plan = payload.metadata?.plan;
          const paid = ok && payload.payment_status === "paid" && isPlan(plan);
          sendJson(res, 200, {
            paid,
            plan: paid ? plan : null,
            paidAt: paid && payload.created ? new Date(payload.created * 1000).toISOString() : null,
          });
          return;
        }
        if (url.pathname === "/api/checkout" && req.method === "POST") {
          if (!secret) {
            sendJson(res, 500, { error: "The payment form could not be opened." });
            return;
          }
          let plan: unknown;
          try {
            plan = JSON.parse(await readBody(req)).plan;
          } catch {
            plan = null;
          }
          if (!isPlan(plan)) {
            sendJson(res, 400, { error: "The payment form could not be opened." });
            return;
          }
          const origin = `http://${req.headers.host || "127.0.0.1:5173"}`;
          const { ok, payload } = await stripeForm(secret, "checkout/sessions", sessionFields(plan, origin));
          if (!ok || !payload.url) {
            console.error(payload.error?.message || "Stripe session was not created.");
            sendJson(res, 502, { error: "The payment form could not be opened." });
            return;
          }
          sendJson(res, 200, { url: payload.url });
          return;
        }
        next();
      });
    },
  };
}
