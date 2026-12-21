import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { activateLicenseKey, deactivateLicenseKey } from "@/lib/license";
import { sendLicenseEmail } from "@/lib/email";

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
      // Both steps are safe to repeat: a webhook retry re-sends the same key.
      await activateLicenseKey(licenseKey);
      await sendLicenseEmail(email, licenseKey);
      console.log(`License issued for checkout ${session.id} (subscription ${session.subscription})`);
    } catch (err) {
      console.error(`Failed to issue license for checkout ${session.id}:`, err);
      return NextResponse.json({ error: "License issuance failed" }, { status: 500 });
    }
  }

  // Fires when the subscription actually ends: at the end of the paid period after a
  // cancellation, when a trial ends unpaid, or after failed renewal payments run out.
  if (event.type === "customer.subscription.deleted") {
    const subscription = event.data.object as Stripe.Subscription;
    const licenseKey = subscription.metadata?.license_key;
    if (subscription.metadata?.product === "airecall" && licenseKey) {
      try {
        await deactivateLicenseKey(licenseKey);
        console.log(`License revoked for subscription ${subscription.id}`);
      } catch (err) {
        console.error(`Failed to revoke license for subscription ${subscription.id}:`, err);
        return NextResponse.json({ error: "License revocation failed" }, { status: 500 });
      }
    }
  }

  return NextResponse.json({ received: true });
}
