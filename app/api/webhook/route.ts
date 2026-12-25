import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { activateLicenseKey, deactivateLicenseKey } from "@/lib/license";
import { sendLicenseEmail } from "@/lib/email";

// Statuses that keep a working key. past_due keeps it during Stripe's payment retries;
// unpaid, paused, canceled and incomplete_expired revoke it. If an unpaid or paused
// subscription becomes active again, the same key is re-activated.
const ACTIVE_STATUSES = new Set<Stripe.Subscription.Status>(["active", "trialing", "past_due"]);

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error("STRIPE_SECRET_KEY is not set");
  return new Stripe(process.env.STRIPE_SECRET_KEY);
}

export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Webhook verification failed";
    console.error("Webhook signature verification failed:", message);
    return NextResponse.json({ error: message }, { status: 400 });
  }

  // Never log license keys or customer emails: Stripe IDs are enough to look them up.
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.metadata?.product !== "airecall") {
      return NextResponse.json({ received: true, ignored: "not an AI Recall checkout" });
    }
    const email = session.customer_details?.email;
    const licenseKey = session.metadata?.license_key;

    if (!email || !licenseKey) {
      console.error(`Checkout ${session.id} is missing ${!email ? "the customer email" : "license_key metadata"}`);
      return NextResponse.json({ error: "Missing email or license key" }, { status: 400 });
    }

    try {
      // A late or retried delivery must not revive a subscription that has since ended.
      const subscriptionId =
        typeof session.subscription === "string" ? session.subscription : session.subscription?.id;
      let trialEnd: number | null = null;
      if (subscriptionId) {
        const subscription = await stripe.subscriptions.retrieve(subscriptionId);
        if (!ACTIVE_STATUSES.has(subscription.status)) {
          console.log(`Checkout ${session.id}: subscription is ${subscription.status}, not issuing`);
          return NextResponse.json({ received: true });
        }
        // Nor bring back a key that support has since replaced (/api/admin/replace-key).
        if (subscription.metadata?.license_key && subscription.metadata.license_key !== licenseKey) {
          console.log(`Checkout ${session.id}: the subscription's key was replaced, not re-issuing the original`);
          return NextResponse.json({ received: true });
        }
        trialEnd = subscription.trial_end;
      }
      // Both steps are safe to repeat: a webhook retry re-sends the same key.
      await activateLicenseKey(licenseKey);
      await sendLicenseEmail(email, licenseKey, session.metadata?.plan, trialEnd);
      console.log(`License issued for checkout ${session.id} (subscription ${session.subscription})`);
    } catch (err) {
      console.error(`Failed to issue license for checkout ${session.id}:`, err);
      return NextResponse.json({ error: "License issuance failed" }, { status: 500 });
    }
  }

  // Keep the key in step with the subscription's status. "updated" covers pauses, unpaid
  // invoices and reactivation; "deleted" is the end of the subscription (end of the paid
  // period after a cancellation, an unpaid trial, or failed renewals running out).
  if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    const snapshot = event.data.object as Stripe.Subscription;
    const licenseKey = snapshot.metadata?.license_key;
    if (snapshot.metadata?.product === "airecall" && licenseKey) {
      try {
        // Events can arrive out of order (a late "updated: active" after "deleted"), so act
        // on the subscription's current status rather than the event's snapshot.
        // The key comes from the current subscription too: a late event from before a key
        // replacement must not re-activate the old key.
        const subscription = await stripe.subscriptions.retrieve(snapshot.id);
        const currentKey = subscription.metadata?.license_key || licenseKey;
        const active = ACTIVE_STATUSES.has(subscription.status);
        if (active) await activateLicenseKey(currentKey);
        else await deactivateLicenseKey(currentKey);
        console.log(`License ${active ? "active" : "revoked"} for subscription ${subscription.id} (${subscription.status})`);
      } catch (err) {
        console.error(`Failed to update license for subscription ${snapshot.id}:`, err);
        return NextResponse.json({ error: "License update failed" }, { status: 500 });
      }
    }
  }

  return NextResponse.json({ received: true });
}
