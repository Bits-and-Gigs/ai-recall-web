import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { authorized, corsHeaders, KEY_PATTERN } from "@/lib/admin";
import { activateLicenseKey, deactivateLicenseKey, generateLicenseKey } from "@/lib/license";
import { getStripe, isHandmade, PRODUCT } from "@/lib/subscriptions";

// Free keys we give out by hand (testers, our own checks), for the admin dashboard.
//
// Each one is a $0 subscription in Stripe, so Stripe is the record of every key, bought or not. They all
// belong to one Stripe customer of ours, and who a key is for is only a note on the subscription. So
// Stripe never emails that person, and they still get the free trial if they buy later.

const headersFor = (req: NextRequest) => ({ ...corsHeaders(req, "GET, POST, DELETE"), "Cache-Control": "no-store" });
const text = (value: unknown) => (typeof value === "string" ? value.trim().slice(0, 200) : "");

const describe = (s: Stripe.Subscription) => ({
  subscription: s.id,
  license_key: s.metadata.license_key,
  person: s.metadata.person ?? "",
  note: s.metadata.note ?? "",
  created: s.created,
});

/** The ones that still work: Stripe leaves out the ended ones. */
async function current(stripe: Stripe): Promise<Stripe.Subscription[]> {
  const all = await stripe.subscriptions
    .list({ customer: process.env.STRIPE_FREE_KEY_CUSTOMER_ID!, limit: 100 })
    .autoPagingToArray({ limit: 1000 });
  return all.filter(isHandmade);
}

async function handle(req: NextRequest, work: (stripe: Stripe) => Promise<[number, object]>) {
  const headers = headersFor(req);
  if (!authorized(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers });
  if (!process.env.STRIPE_FREE_KEY_CUSTOMER_ID || !process.env.STRIPE_FREE_KEY_PRICE_ID) {
    return NextResponse.json({ error: "Free keys aren't set up on the website" }, { status: 500, headers });
  }
  try {
    const [status, body] = await work(getStripe());
    return NextResponse.json(body, { status, headers });
  } catch (err) {
    console.error("Free keys:", err);
    return NextResponse.json({ error: "Stripe or the relay didn't accept it. Refresh the list to see what happened" }, { status: 502, headers });
  }
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: headersFor(req) });
}

export const GET = (req: NextRequest) =>
  handle(req, async (stripe) => [200, { keys: (await current(stripe)).map(describe) }]);

/** `person` is an email address or a name. `license_key` is only for bringing in a key made earlier. */
export const POST = (req: NextRequest) =>
  handle(req, async (stripe) => {
    const body = await req.json().catch(() => null);
    const person = text(body?.person);
    if (!person) return [400, { error: "Say who the key is for" }];
    const given = text(body?.license_key);
    if (given) {
      if (!KEY_PATTERN.test(given)) return [400, { error: "That doesn't look like a license key" }];
      const { data } = await stripe.subscriptions.search({ query: `metadata['license_key']:'${given}'` });
      const listed = await current(stripe);   // search can miss the last minute
      if ([...data, ...listed].some((s) => s.metadata.product === PRODUCT && s.metadata.license_key === given)) {
        return [409, { error: "A subscription in Stripe already has this key" }];
      }
    }
    const key = given || generateLicenseKey();
    const subscription = await stripe.subscriptions.create({
      customer: process.env.STRIPE_FREE_KEY_CUSTOMER_ID!,
      items: [{ price: process.env.STRIPE_FREE_KEY_PRICE_ID! }],
      description: `Free key for ${person}`,
      metadata: { product: PRODUCT, handmade: "yes", license_key: key, person, note: text(body?.note) },
    });
    try {
      await activateLicenseKey(key);
    } catch (err) {
      // Nothing half done. A key brought in from earlier may be working already: leave that as it was.
      await stripe.subscriptions.update(subscription.id, { metadata: { license_key: "" } });
      await stripe.subscriptions.cancel(subscription.id);
      throw err;
    }
    console.log(`Free key made: subscription ${subscription.id}`);
    return [200, describe(subscription)];
  });

export const DELETE = (req: NextRequest) =>
  handle(req, async (stripe) => {
    const body = await req.json().catch(() => null);
    const id = text(body?.subscription);
    if (!/^sub_\w+$/.test(id)) return [400, { error: "Which key?" }];
    const subscription = await stripe.subscriptions.retrieve(id);
    if (!isHandmade(subscription)) return [409, { error: "That's a customer's subscription, not a free key" }];
    if (subscription.status !== "canceled") await stripe.subscriptions.cancel(id);
    await deactivateLicenseKey(subscription.metadata.license_key);
    console.log(`Free key turned off: subscription ${id}`);
    return [200, { off: true }];
  });
