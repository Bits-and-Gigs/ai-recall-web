import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import Stripe from "stripe";
import { activateLicenseKey, deactivateLicenseKey, generateLicenseKey } from "@/lib/license";
import { sendReplacementKeyEmail } from "@/lib/email";

// Replace a customer's license key, e.g. after their MCP URL (which contains the key) leaked.
// Called by the admin dashboard (admin.airecall.app) and ai-recall-ops/replace_key.py, both
// authenticated with the relay's admin secret.
//
// Order, so the customer is never left without a working key and Stripe always names the key
// that the webhook should revoke when the subscription ends:
//   1. find the subscription whose metadata holds the old key
//   2. add the new key to the relay
//   3. point the subscription's metadata at the new key
//   4. email the new key to the customer
//   5. remove the old key from the relay
// If 3 or 4 fails, the earlier steps are undone and the old key keeps working.

const ADMIN_ORIGIN = "https://admin.airecall.app";
const ACTIVE_STATUSES = new Set<Stripe.Subscription.Status>(["active", "trialing", "past_due"]);
const KEY_PATTERN = /^(air|bwz)-[0-9a-f-]{20,40}$/i;

function corsHeaders(req: NextRequest): Record<string, string> {
  const origin = req.headers.get("origin");
  if (origin !== ADMIN_ORIGIN) return {};
  return {
    "Access-Control-Allow-Origin": ADMIN_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
  };
}

function authorized(req: NextRequest): boolean {
  const secret = process.env.RELAY_ADMIN_SECRET;
  const header = req.headers.get("authorization") ?? "";
  if (!secret || !header.startsWith("Bearer ")) return false;
  const given = Buffer.from(header.slice(7));
  const expected = Buffer.from(secret);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  return `${user.slice(0, 1)}***@${domain ?? ""}`;
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req) });
}

export async function POST(req: NextRequest) {
  const headers = corsHeaders(req);
  const reply = (status: number, body: Record<string, unknown>) =>
    NextResponse.json(body, { status, headers });

  if (!authorized(req)) return reply(401, { error: "Unauthorized" });

  let body: { license_key?: unknown; dry_run?: unknown };
  try {
    body = await req.json();
  } catch {
    return reply(400, { error: "Body must be JSON" });
  }
  const oldKey = typeof body.license_key === "string" ? body.license_key.trim() : "";
  const dryRun = body.dry_run === true;
  if (!KEY_PATTERN.test(oldKey)) return reply(400, { error: "That doesn't look like a license key" });

  if (!process.env.STRIPE_SECRET_KEY) return reply(500, { error: "STRIPE_SECRET_KEY is not set" });
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  // 1. Find the subscription. Search is eventually consistent: a subscription created in the
  // last minute or so may not show up yet.
  const found = await stripe.subscriptions.search({
    query: `metadata['license_key']:'${oldKey}'`,
    expand: ["data.customer"],
  });
  const matches = found.data.filter((s) => s.metadata?.product === "airecall");
  if (matches.length === 0) {
    return reply(404, {
      error: "No subscription holds this key. It may be a manually issued key (use the ops scripts), already replaced, or from the last minute.",
    });
  }
  if (matches.length > 1) {
    return reply(409, { error: `${matches.length} subscriptions hold this key; fix them in Stripe first`, subscriptions: matches.map((s) => s.id) });
  }
  const subscription = matches[0];
  const customer = subscription.customer as Stripe.Customer | Stripe.DeletedCustomer;
  const email = "deleted" in customer && customer.deleted ? null : (customer as Stripe.Customer).email;

  const summary = {
    subscription: subscription.id,
    status: subscription.status,
    customer: typeof customer === "string" ? customer : customer.id,
    email: email ? maskEmail(email) : null,
  };
  if (!ACTIVE_STATUSES.has(subscription.status)) {
    return reply(409, { ...summary, error: `The subscription is ${subscription.status}, so the key is already revoked` });
  }
  if (!email) return reply(409, { ...summary, error: "The customer has no email address in Stripe" });
  if (dryRun) return reply(200, { ...summary, dry_run: true });

  // 2–5. Replace it.
  const newKey = generateLicenseKey();
  const replacedAt = new Date().toISOString();
  await activateLicenseKey(newKey);

  try {
    await stripe.subscriptions.update(subscription.id, {
      metadata: { license_key: newKey, key_replaced_at: replacedAt },
    });
  } catch (err) {
    await deactivateLicenseKey(newKey).catch(() => {});
    console.error(`Replace key: updating subscription ${subscription.id} failed:`, err);
    return reply(502, { ...summary, error: "Stripe update failed; nothing changed" });
  }

  try {
    await sendReplacementKeyEmail(email, newKey);
  } catch (err) {
    console.error(`Replace key: email for subscription ${subscription.id} failed:`, err);
    // Undo, so the customer keeps their working key and Stripe names it again.
    let undone = true;
    try {
      await stripe.subscriptions.update(subscription.id, { metadata: { license_key: oldKey, key_replaced_at: "" } });
      await deactivateLicenseKey(newKey);
    } catch (undoErr) {
      undone = false;
      console.error(`Replace key: undo for subscription ${subscription.id} failed:`, undoErr);
    }
    return reply(502, {
      ...summary,
      error: undone
        ? "Sending the email failed; nothing changed and the old key still works"
        : `Sending the email failed AND the undo failed: check subscription ${subscription.id} in Stripe`,
    });
  }

  try {
    await deactivateLicenseKey(oldKey);
  } catch (err) {
    console.error(`Replace key: removing the old key for subscription ${subscription.id} failed:`, err);
    return reply(200, {
      ...summary,
      replaced: true,
      warning: "The new key was emailed, but removing the old key from the relay failed. Remove it with remove_tokens.py.",
    });
  }

  console.log(`Replace key: subscription ${subscription.id} has a new key`);
  return reply(200, { ...summary, replaced: true });
}
