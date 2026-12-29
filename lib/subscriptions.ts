import Stripe from "stripe";

// Marks our checkouts and subscriptions in Stripe. Tests use another name, so that the live site,
// which gets the same sandbox events, leaves them alone.
export const PRODUCT = process.env.STRIPE_PRODUCT_TAG || "airecall";

/** A free key we gave out ourselves (app/api/admin/keys), not something a customer bought. */
export const isHandmade = (s: Stripe.Subscription) =>
  s.metadata?.product === PRODUCT && s.metadata.handmade === "yes";

// Statuses that keep a working key. past_due keeps it during Stripe's payment retries;
// unpaid, paused, canceled and incomplete_expired revoke it. If an unpaid or paused
// subscription becomes active again, the same key is re-activated.
export const ACTIVE_STATUSES = new Set<Stripe.Subscription.Status>(["active", "trialing", "past_due"]);

// Over for good: Stripe can't restart these, so coming back means a new checkout.
const ENDED_STATUSES = new Set<Stripe.Subscription.Status>(["canceled", "incomplete_expired"]);

export function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error("STRIPE_SECRET_KEY is not set");
  return new Stripe(process.env.STRIPE_SECRET_KEY);
}

/** An email address the way we give it to Stripe, whose lookup is case-sensitive. Null if it isn't one. */
export function cleanEmail(value: unknown): string | null {
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

/**
 * Every subscription this email address has had, those of the newest customer first. Every checkout
 * makes a new Stripe customer, so one person can have several. (Reusing the old customer would show
 * their saved card to anyone who types their address, since nobody has proved it's theirs at that point.)
 */
export async function allSubscriptions(stripe: Stripe, email: string): Promise<Stripe.Subscription[]> {
  const customers = await stripe.customers.list({ email, limit: 100 });
  const lists = await Promise.all(
    customers.data.map((c) => stripe.subscriptions.list({ customer: c.id, status: "all", limit: 100 })),
  );
  return lists.flatMap((l) => l.data)
    .filter((s) => s.metadata?.product === PRODUCT && s.status !== "incomplete");
}

/**
 * What this email address has had before.
 *   current: a subscription that hasn't ended, also if a payment is overdue
 *   ended:   the last one that ended and still holds its key
 *   returning: there was one before, so no second free trial
 */
export async function subscriptionsFor(stripe: Stripe, email: string) {
  const ours = (await allSubscriptions(stripe, email))
    .sort((a, b) => (b.ended_at ?? 0) - (a.ended_at ?? 0));
  return {
    current: ours.find((s) => !ENDED_STATUSES.has(s.status)),
    ended: ours.find((s) => ENDED_STATUSES.has(s.status) && s.metadata.license_key && !s.metadata.key_moved_to),
    returning: ours.length > 0,
  };
}

/**
 * Did this address already have a subscription when it bought this one? Checkout refuses that, but two
 * checkouts can be open at once. The older one counts, so both webhooks agree on which to keep.
 */
export async function isSecond(stripe: Stripe, email: string, subscription: Stripe.Subscription): Promise<boolean> {
  return (await allSubscriptions(stripe, email)).some((s) => s.id !== subscription.id && !ENDED_STATUSES.has(s.status) &&
    (s.created < subscription.created || (s.created === subscription.created && s.id < subscription.id)));
}

/**
 * Give a returning customer's new subscription the key of the one that ended, so their app starts
 * working again by itself. Returns that key, or null if it can't be used (another subscription got
 * it first). The old subscription notes where its key went, so its late events can't revoke it.
 * Safe to repeat.
 */
export async function takeOverKey(stripe: Stripe, subscription: Stripe.Subscription, endedId: string): Promise<string | null> {
  const ended = await stripe.subscriptions.retrieve(endedId);
  const key = ended.metadata?.license_key;
  const movedTo = ended.metadata?.key_moved_to;
  if (!key || ended.metadata.product !== PRODUCT || !ENDED_STATUSES.has(ended.status)) return null;
  if (movedTo && movedTo !== subscription.id) return null;
  if (!movedTo) {
    await stripe.subscriptions.update(ended.id, { metadata: { key_moved_to: subscription.id } });
  }
  return key;
}
