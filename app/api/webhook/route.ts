import { after, NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { activateLicenseKey, deactivateLicenseKey } from "@/lib/license";
import { SELL_IN, undoPurchase } from "@/lib/country";
import { sendLicenseEmail, sendNotSoldEmail, sendSecondEmail } from "@/lib/email";
import { tellChanged, tellEnded, tellStarted } from "@/lib/notify";
import { addRefundNote } from "@/lib/refund";
import { ACTIVE_STATUSES, getStripe, isHandmade, isSecond, PRODUCT, takeOverKey } from "@/lib/subscriptions";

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
    if (session.metadata?.product !== PRODUCT) {
      return NextResponse.json({ received: true, ignored: "not an AI Recall checkout" });
    }
    const email = session.customer_details?.email;
    let licenseKey = session.metadata?.license_key;

    if (!email || !licenseKey) {
      console.error(`Checkout ${session.id} is missing ${!email ? "the customer email" : "license_key metadata"}`);
      return NextResponse.json({ error: "Missing email or license key" }, { status: 400 });
    }

    try {
      // A late or retried delivery must not revive a subscription that has since ended.
      const subscriptionId =
        typeof session.subscription === "string" ? session.subscription : session.subscription?.id;
      let trialEnd: number | null = null;
      let returning = false;
      let started: Stripe.Subscription | null = null;
      if (subscriptionId) {
        const subscription = await stripe.subscriptions.retrieve(subscriptionId);
        const country = session.customer_details?.address?.country;
        if (!country) console.error(`Checkout ${session.id} has no billing country`);   // cards always have one
        if (country && country !== SELL_IN) {
          const refunded = await undoPurchase(stripe, subscription);
          await deactivateLicenseKey(licenseKey);   // an earlier event may have activated it
          await sendNotSoldEmail(email, refunded);
          console.log(`Checkout ${session.id}: billing address outside the US, undone${refunded ? " and refunded" : ""}`);
          return NextResponse.json({ received: true });
        }
        // They paid in two checkouts that were open at once: keep the first subscription.
        if (await isSecond(stripe, email, subscription)) {
          const refunded = await undoPurchase(stripe, subscription);
          await deactivateLicenseKey(licenseKey);   // an earlier event may have activated it
          await sendSecondEmail(email, refunded);
          console.log(`Checkout ${session.id}: already has a subscription, undone${refunded ? " and refunded" : ""}`);
          return NextResponse.json({ received: true });
        }
        if (!ACTIVE_STATUSES.has(subscription.status)) {
          console.log(`Checkout ${session.id}: subscription is ${subscription.status}, not issuing`);
          return NextResponse.json({ received: true });
        }
        // Someone coming back gets the key they had. The one made for this checkout goes unused.
        const oldKey = session.metadata?.returning_from
          ? await takeOverKey(stripe, subscription, session.metadata.returning_from)
          : null;
        if (oldKey && subscription.metadata?.license_key === licenseKey) {
          await stripe.subscriptions.update(subscription.id, { metadata: { license_key: oldKey } });
          subscription.metadata.license_key = oldKey;
        }
        if (oldKey) {
          await deactivateLicenseKey(licenseKey);   // an earlier event may have activated it
          licenseKey = oldKey;
          returning = true;
        }
        // Don't bring back a key that support has since replaced (/api/admin/replace-key).
        if (subscription.metadata?.license_key && subscription.metadata.license_key !== licenseKey) {
          console.log(`Checkout ${session.id}: the subscription's key was replaced, not re-issuing the original`);
          return NextResponse.json({ received: true });
        }
        trialEnd = subscription.trial_end;
        started = subscription;
      }
      // Both steps are safe to repeat: a webhook retry re-sends the same key.
      await activateLicenseKey(licenseKey);
      await sendLicenseEmail(email, licenseKey, session.metadata?.plan, trialEnd, returning);
      if (started) {
        const subscription = started;
        after(async () => {   // once Stripe has its answer
          await tellStarted(subscription, returning);
          await addRefundNote(stripe, subscription);
        });
      }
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
    if (snapshot.metadata?.product === PRODUCT && licenseKey) {
      try {
        // Events can arrive out of order (a late "updated: active" after "deleted"), so act
        // on the subscription's current status rather than the event's snapshot.
        // The key comes from the current subscription too: a late event from before a key
        // replacement must not re-activate the old key.
        const subscription = await stripe.subscriptions.retrieve(snapshot.id);
        const currentKey = subscription.metadata?.license_key || licenseKey;
        // Its key now belongs to the subscription they came back with: leave it alone.
        if (subscription.metadata?.key_moved_to) return NextResponse.json({ received: true });
        const active = subscription.metadata?.product === PRODUCT && ACTIVE_STATUSES.has(subscription.status);
        if (active) await activateLicenseKey(currentKey);
        else await deactivateLicenseKey(currentKey);
        if (!isHandmade(subscription)) after(() => event.type === "customer.subscription.deleted"
          ? tellEnded(snapshot)
          : tellChanged(snapshot, (event.data.previous_attributes ?? {}) as Partial<Stripe.Subscription>));
        console.log(`License ${active ? "active" : "revoked"} for subscription ${subscription.id} (${subscription.status})`);
      } catch (err) {
        console.error(`Failed to update license for subscription ${snapshot.id}:`, err);
        return NextResponse.json({ error: "License update failed" }, { status: 500 });
      }
    }
  }

  return NextResponse.json({ received: true });
}
