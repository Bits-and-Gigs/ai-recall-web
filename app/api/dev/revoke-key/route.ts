import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { deactivateLicenseKey } from "@/lib/license";
import { isHandmade, PRODUCT } from "@/lib/subscriptions";

// Revoke a development license key: a free one from the admin dashboard, or one no Stripe
// subscription holds (made with the ops scripts). Called by the desktop app's developer mode when it
// deactivates a device, so testing doesn't need a reinstall.
//
// No admin secret: proof of holding the key is the authorization, and the only thing a
// caller can do is switch off a key they already have. Keys from a checkout are refused,
// whatever the subscription's status, so a paying customer can't lose theirs this way.
// Stripe search is eventually consistent, so a key bought in the last minute or so could be
// missed; that only affects the key's own holder.

const KEY_PATTERN = /^(air|bwz)-[0-9a-f-]{20,40}$/i;

export async function POST(req: NextRequest) {
  let body: { license_key?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body must be JSON" }, { status: 400 });
  }
  const key = typeof body.license_key === "string" ? body.license_key.trim() : "";
  if (!KEY_PATTERN.test(key)) {
    return NextResponse.json({ error: "That doesn't look like a license key" }, { status: 400 });
  }
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const found = await stripe.subscriptions.search({ query: `metadata['license_key']:'${key}'` });
  const ours = found.data.filter((s) => s.metadata?.product === PRODUCT);
  if (ours.some((s) => !isHandmade(s))) {
    return NextResponse.json({ error: "This key belongs to a subscription", revoked: false }, { status: 409 });
  }

  try {
    for (const s of ours) if (s.status !== "canceled") await stripe.subscriptions.cancel(s.id);
    await deactivateLicenseKey(key);
  } catch (err) {
    console.error("Dev revoke failed:", err);
    return NextResponse.json({ error: "It didn't work. Try again" }, { status: 502 });
  }
  console.log("Dev revoke: a development key was revoked");
  return NextResponse.json({ revoked: true });
}
