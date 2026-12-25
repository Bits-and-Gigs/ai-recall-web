import { NextRequest, NextResponse } from "next/server";
import { generateLicenseKey } from "@/lib/license";
import { PORTAL_URL, PRICE, SITE_URL, SUPPORT_EMAIL, TERMS_DATE } from "@/lib/site";
import { SELL_IN, US_ONLY } from "@/lib/country";
import { cleanEmail, getStripe, PRODUCT, subscriptionsFor } from "@/lib/subscriptions";

export async function POST(req: NextRequest) {
  // Closed unless explicitly opened. COMING_SOON (lib/site.ts) only disables the button,
  // so without this anyone could POST here, pay a sandbox checkout with a test card and
  // get a working license key. Set CHECKOUT_ENABLED=true in Vercel at go-live.
  if (process.env.CHECKOUT_ENABLED !== "true") {
    return NextResponse.json({ error: "Checkout is not open yet" }, { status: 503 });
  }

  // A first check, before anyone types in a card. Vercel works the country out from the IP address and
  // overwrites the header if a visitor sends their own. The webhook checks the billing country too.
  const country = req.headers.get("x-vercel-ip-country");
  if (country && country !== SELL_IN) return NextResponse.json({ error: US_ONLY }, { status: 403 });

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
  if (TERMS_DATE) metadata.terms = TERMS_DATE;   // which version they agreed to

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    // Cards, and the wallets that hold them (Apple Pay, Google Pay). Not bank payments, which can fail
    // days after the key was sent, or pay-later services.
    payment_method_types: ["card"],
    wallet_options: { link: { display: "never" } },   // Stripe's Link adds bank payments to "card"
    customer_email: email,   // fixed on Stripe's page, so the checks above hold for whoever pays
    line_items: [{ price: priceId, quantity: 1 }],
    subscription_data: { ...(returning ? {} : { trial_period_days: PRICE.trialDays }), metadata },
    // Stripe won't go on without the tick, and keeps the answer with the purchase (`consent`).
    consent_collection: { terms_of_service: "required" },
    custom_text: {
      terms_of_service_acceptance: {
        message: `I agree to the [terms of service](${SITE_URL}/terms). The [privacy policy](${SITE_URL}/privacy) explains how we handle your information.`,
      },
      ...(returning && {
        submit: { message: "Welcome back. The free trial is once per customer, so your subscription starts today." },
      }),
    },
    success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/pricing`,
    metadata,
  });

  return NextResponse.json({ url: session.url });
}
