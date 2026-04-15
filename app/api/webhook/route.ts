import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { generateLicenseKey, activateLicenseKey } from "@/lib/license";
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

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const email = session.customer_details?.email;

    if (!email) {
      console.error("No customer email in session", session.id);
      return NextResponse.json({ error: "No email" }, { status: 400 });
    }

    try {
      const licenseKey = generateLicenseKey();
      await activateLicenseKey(licenseKey);
      await sendLicenseEmail(email, licenseKey);
      console.log(`License issued to ${email}: ${licenseKey}`);
    } catch (err) {
      console.error("Failed to issue license:", err);
      return NextResponse.json({ error: "License issuance failed" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
