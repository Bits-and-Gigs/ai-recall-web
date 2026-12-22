import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { generateLicenseKey } from "@/lib/license";

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error("STRIPE_SECRET_KEY is not set");
  return new Stripe(process.env.STRIPE_SECRET_KEY);
}

export async function POST(req: NextRequest) {
  // Closed unless explicitly opened. The "coming soon" homepage only disables the button,
  // so without this anyone could POST here, pay a sandbox checkout with a test card and
  // get a working license key. Set CHECKOUT_ENABLED=true in Vercel at go-live.
  if (process.env.CHECKOUT_ENABLED !== "true") {
    return NextResponse.json({ error: "Checkout is not open yet" }, { status: 503 });
  }

  const { plan } = await req.json();
  const priceId =
    plan === "annual"
      ? process.env.STRIPE_ANNUAL_PRICE_ID!
      : process.env.STRIPE_MONTHLY_PRICE_ID!;

  const stripe = getStripe();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://airecall.app";

  // The license key is chosen now and stored in Stripe, on both the Checkout Session and
  // the subscription it creates. Stripe is the durable record of which customer has which
  // key: the webhook activates it after payment (webhook retries re-send the same key),
  // and revokes it when the subscription ends. It isn't valid until the webhook adds it
  // to the relay, so abandoned checkouts leave nothing usable behind.
  const licenseKey = generateLicenseKey();
  const metadata = { product: "airecall", plan, license_key: licenseKey };

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    subscription_data: { trial_period_days: 7, metadata },
    success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/#pricing`,
    metadata,
  });

  return NextResponse.json({ url: session.url });
}
