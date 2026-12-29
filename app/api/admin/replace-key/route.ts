import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { authorized, corsHeaders, KEY_PATTERN } from "@/lib/admin";
import { activateLicenseKey, deactivateLicenseKey, generateLicenseKey } from "@/lib/license";
import { sendReplacementKeyEmail } from "@/lib/email";
import { ACTIVE_STATUSES, getStripe, isHandmade, PRODUCT } from "@/lib/subscriptions";

// Replace a customer's license key, e.g. after it leaked. Their MCP URL stays the same.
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

function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  return `${user.slice(0, 1)}***@${domain ?? ""}`;
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req, "POST") });
}

export async function POST(req: NextRequest) {
  const headers = corsHeaders(req, "POST");
  const reply = (status: number, body: Record<string, unknown>) =>
    NextResponse.json(body, { status, headers });

  if (!authorized(req)) return reply(401, { error: "Unauthorized" });

  let body: { license_key?: unknown; subscription?: unknown; dry_run?: unknown };
  try {
    body = await req.json();
  } catch {
    return reply(400, { error: "Body must be JSON" });
  }
  const oldKey = typeof body.license_key === "string" ? body.license_key.trim() : "";
  const dryRun = body.dry_run === true;
  if (!KEY_PATTERN.test(oldKey)) return reply(400, { error: "That doesn't look like a license key" });

  if (!process.env.STRIPE_SECRET_KEY) return reply(500, { error: "STRIPE_SECRET_KEY is not set" });
  const stripe = getStripe();

  // 1. Find the subscription. Search is eventually consistent: a subscription created in the
  // last minutes may not show up yet. replace_all_keys.py knows the subscription, so it says which.
  let candidates: Stripe.Subscription[];
  if (typeof body.subscription === "string" && /^sub_\w+$/.test(body.subscription)) {
    const one = await stripe.subscriptions.retrieve(body.subscription, { expand: ["customer"] }).catch(() => null);
    candidates = one?.metadata.license_key === oldKey ? [one] : [];
  } else {
    try {
      candidates = (await stripe.subscriptions.search({
        query: `metadata['license_key']:'${oldKey}'`,
        expand: ["data.customer"],
      })).data;
    } catch (err) {
      console.error("Replace key: the search failed:", err instanceof Error ? err.message : "unknown");
      return reply(502, { error: "Stripe's search failed; nothing changed" });
    }
  }
  const matches = candidates.filter((s) => s.metadata?.product === PRODUCT && !s.metadata.key_moved_to);
  if (matches.length === 0) {
    return reply(404, {
      error: "No subscription holds this key. It may be a manually issued key (use the ops scripts), already replaced, or from the last minute.",
    });
  }
  if (matches.length > 1) {
    return reply(409, { error: `${matches.length} subscriptions hold this key; fix them in Stripe first`, subscriptions: matches.map((s) => s.id) });
  }
  const subscription = matches[0];
  if (isHandmade(subscription)) {
    return reply(409, { error: "This is a free key. Turn it off in the list of free keys, and make a new one" });
  }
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
  try {
    await activateLicenseKey(newKey);
  } catch (err) {
    console.error(`Replace key: adding a key for subscription ${subscription.id} failed:`, err);
    return reply(502, { ...summary, error: "The relay didn't accept the new key; the old one still works" });
  }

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
