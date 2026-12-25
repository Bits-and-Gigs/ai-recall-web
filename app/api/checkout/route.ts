import { NextRequest, NextResponse } from "next/server";
import { generateLicenseKey } from "@/lib/license";
import { PORTAL_URL, PRICE, SUPPORT_EMAIL } from "@/lib/site";
import { cleanEmail, getStripe, PRODUCT, subscriptionsFor } from "@/lib/subscriptions";

export async function POST(req: NextRequest) {
  // Closed unless explicitly opened. COMING_SOON (lib/site.ts) only disables the button,
  // so without this anyone could POST here, pay a sandbox checkout with a test card and
  // get a working license key. Set CHECKOUT_ENABLED=true in Vercel at go-live.
  if (process.env.CHECKOUT_ENABLED !== "true") {
    return NextResponse.json({ error: "Checkout is not open yet" }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const email = cleanEmail(body?.email);
  if (!email) return NextResponse.json({ error: "Enter your email address" }, { status: 400 });
  const plan = body.plan === "annual" ? "annual" : "monthly";
  const priceId =
    plan === "annual"
      ? process.env.STRIPE_ANNUAL_PRICE_ID!
      : process.env.STRIPE_MONTHLY_PRICE_ID!;

  const stripe = getStripe();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://airecall.app";

  const { current, ended, returning } = await subscriptionsFor(stripe, email);
  if (current) {
    // Also if they cancelled but it hasn't ended yet: Stripe's portal can undo that. It can't
    // restart one that has ended, so those people do go through checkout.
    return NextResponse.json({
      error: "This email address already has a subscription. " + (PORTAL_URL
        ? "You can manage it, or undo a cancellation, on Stripe's page."
        : `To undo a cancellation, or if you've lost your license key, write to ${SUPPORT_EMAIL}.`),
      manage: PORTAL_URL || undefined,
    }, { status: 409 });
  }

  // The license key is chosen now and stored in Stripe, on both the Checkout Session and
  // the subscription it creates. Stripe is the durable record of which customer has which
  // key: the webhook activates it after payment (webhook retries re-send the same key),
  // and revokes it when the subscription ends. It isn't valid until the webhook adds it
  // to the relay, so abandoned checkouts leave nothing usable behind.
  // For someone coming back, the webhook swaps it for the key they had (`returning_from`).
  const metadata: Record<string, string> = { product: PRODUCT, plan, license_key: generateLicenseKey() };
  if (ended) metadata.returning_from = ended.id;

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    // Cards, and the wallets that hold them (Apple Pay, Google Pay). Not bank payments, which can fail
    // days after the key was sent, or pay-later services.
    payment_method_types: ["card"],
    customer_email: email,   // fixed on Stripe's page, so the checks above hold for whoever pays
    line_items: [{ price: priceId, quantity: 1 }],
    subscription_data: { ...(returning ? {} : { trial_period_days: PRICE.trialDays }), metadata },
    ...(returning && {
      custom_text: { submit: { message: "Welcome back. The free trial is once per customer, so your subscription starts today." } },
    }),
    success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/pricing`,
    metadata,
  });

  return NextResponse.json({ url: session.url });
}
