import { createHmac, timingSafeEqual } from "crypto";
import type Stripe from "stripe";
import { PRODUCT } from "@/lib/subscriptions";

// The refund we promise (the terms, section 5): 30 days from the first payment, once per customer.
// Two more days here, for time zones and for someone who asks on the last day and confirms the next.
const DAY = 86400;
const WINDOW = 32 * DAY;

export type RefundState =
  | { state: "none" }              // never a customer
  | { state: "unpaid"; subscribed: boolean }   // a trial, or one that ended before the first payment
  | { state: "used" | "late" | "ask" }   // "ask": a person has to look at it
  | { state: "ok"; first: string; amount: number; fees: number; charges: { charge: Stripe.Charge; left: number; fee: number }[]; open: Stripe.Subscription[]; plan: Stripe.Subscription };

/**
 * What this address can get back. It ends the subscription, so it covers everything paid since the
 * first payment: a second month can start inside the 30 days. Looks at every customer with the
 * address, because each checkout makes a new one.
 */
export async function refundFor(stripe: Stripe, email: string): Promise<RefundState> {
  const customers = await stripe.customers.list({ email, limit: 100 });
  const subs = (await Promise.all(customers.data.map((c) =>
    stripe.subscriptions.list({ customer: c.id, status: "all", limit: 100 })))).flatMap((l) => l.data)
    .filter((s) => s.metadata?.product === PRODUCT && s.status !== "incomplete" && s.status !== "incomplete_expired");
  if (!subs.length) return { state: "none" };
  const open = subs.filter((s) => s.status !== "canceled");

  const paid = (await Promise.all(subs.map((s) =>
    stripe.invoices.list({ subscription: s.id, status: "paid", limit: 100 }).autoPagingToArray({ limit: 1000 })
      .then((list) => list.map((invoice) => ({ invoice, sub: s, at: invoice.status_transitions.paid_at ?? invoice.created }))))))
    .flat().filter((p) => p.invoice.amount_paid > 0).sort((a, b) => a.at - b.at);
  if (!paid.length) return { state: "unpaid", subscribed: open.length > 0 };

  const chargesOf = async (invoice: Stripe.Invoice) => {
    const payments = await stripe.invoicePayments.list({ invoice: invoice.id!, status: "paid" });
    const lists = await Promise.all(payments.data.map(({ payment }) => {
      const intent = typeof payment.payment_intent === "string" ? payment.payment_intent : payment.payment_intent?.id;
      return intent ? stripe.charges.list({ payment_intent: intent }) : null;
    }));
    return lists.flatMap((l) => l?.data ?? []).filter((c) => c.paid);
  };
  const first = await chargesOf(paid[0].invoice);
  if (first.some((c) => c.amount_refunded > 0)) return { state: "used" };
  if (paid[0].at < Date.now() / 1000 - WINDOW) return { state: "late" };
  const charges = [...first, ...(await Promise.all(paid.slice(1).map((p) => chargesOf(p.invoice)))).flat()]
    .filter((c) => !c.refunded);
  if (!first.length || charges.some((c) => c.disputed)) return { state: "ask" };
  const parts = await Promise.all(charges.map(async (charge) => (
    { charge, left: charge.amount - charge.amount_refunded, fee: await feeOf(stripe, charge) })));
  return {
    state: "ok", first: paid[0].invoice.id!, charges: parts, open, plan: paid[paid.length - 1].sub,
    amount: parts.reduce((sum, p) => sum + p.left, 0),
    // 0: don't offer to keep them. We only ever keep the exact fees, so all of them have to be known.
    fees: parts.every((p) => p.fee > 0) ? parts.reduce((sum, p) => sum + Math.min(p.fee, p.left), 0) : 0,
  };
}

/** What Stripe charged us for a payment, which it keeps when we refund it. 0 if it doesn't say. */
async function feeOf(stripe: Stripe, charge: Stripe.Charge): Promise<number> {
  const id = typeof charge.balance_transaction === "string" ? charge.balance_transaction : charge.balance_transaction?.id;
  if (!id) return 0;
  try {
    return (await stripe.balanceTransactions.retrieve(id)).fee;
  } catch (err) {   // such as a key without permission to read them
    console.error(`Can't read the fee for ${charge.id}:`, err instanceof Error ? err.message : "unknown");
    return 0;
  }
}

/**
 * End the subscription, then pay everything back, or everything but the fees if the customer chose to
 * leave us those. Returns how much. If it breaks off halfway, asking again finishes it:
 * the first payment goes last, and until that one is refunded, the refund doesn't count as used.
 */
export async function giveRefund(stripe: Stripe, refund: Extract<RefundState, { state: "ok" }>, leaveFees: boolean): Promise<number> {
  let total = 0;
  for (const s of refund.open) {
    await stripe.subscriptions.update(s.id, { metadata: { refunded: "yes" } });   // for lib/notify.ts
    try {
      await stripe.subscriptions.cancel(s.id);   // the webhook turns off the key
    } catch (err) {   // a second click can get here first
      if ((await stripe.subscriptions.retrieve(s.id)).status !== "canceled") throw err;
    }
  }
  for (const { charge: c, left, fee } of [...refund.charges].reverse()) {
    const amount = leaveFees && refund.fees ? left - fee : left;
    if (amount <= 0) continue;   // done before it broke off
    try {
      await stripe.refunds.create({ charge: c.id, amount, reason: "requested_by_customer" }, { idempotencyKey: `promised-${c.id}-${amount}`, maxNetworkRetries: 4 });
    } catch (err) {
      if ((await stripe.charges.retrieve(c.id)).amount_refunded < c.amount_refunded + amount) throw err;
    }
    total += amount;
  }
  return total;
}

/**
 * Puts "Full refund within 30 days: https://airecall.app/refund" on the receipt for the first payment
 * after a trial, as a $0 item. Stripe's receipt email shows the items on the bill, but not the memo,
 * the footer or a description (those are only on the PDFs). The item goes on the next invoice only.
 * Its wording is the name of the product behind the price. Never throws: the refund page works without it.
 */
export async function addRefundNote(stripe: Stripe, s: Stripe.Subscription) {
  if (s.status !== "trialing" || s.metadata.refund_note) return;
  try {
    const { data: [price] } = await stripe.prices.list({ lookup_keys: ["airecall_refund_note"], active: true });
    if (!price || price.unit_amount !== 0) throw new Error("no $0 price called airecall_refund_note");
    await stripe.subscriptions.update(s.id, {
      add_invoice_items: [{ price: price.id }], metadata: { refund_note: "yes" }, proration_behavior: "none",
    }, { idempotencyKey: `refund-note-${s.id}` });
  } catch (err) {
    console.error(`Subscription ${s.id} has no refund line for its receipt:`, err instanceof Error ? err.message : "unknown");
  }
}

// The link in our emails proves that whoever opens it can read the customer's mail. It names the
// Stripe customer, not the address, because addresses in links end up in logs.
function sign(text: string): string {
  const secret = process.env.RELAY_ADMIN_SECRET;
  if (!secret) throw new Error("RELAY_ADMIN_SECRET is not set");
  return createHmac("sha256", secret).update(`refund-link:${text}`).digest("base64url");
}

export function refundLink(customer: string): string {
  const text = `${customer}.${Math.floor(Date.now() / 1000) + DAY}`;
  return `${process.env.NEXT_PUBLIC_SITE_URL || "https://airecall.app"}/refund?token=${text}.${sign(text)}`;
}

/** The customer's address, or null if the link is wrong or too old. */
export async function openRefundLink(stripe: Stripe, token: unknown): Promise<string | null> {
  const [, customer, until, signature] = (typeof token === "string" && /^(cus_\w+)\.(\d+)\.([\w-]+)$/.exec(token)) || [];
  if (!customer) return null;
  const given = Buffer.from(signature), expected = Buffer.from(sign(`${customer}.${until}`));
  if (given.length !== expected.length || !timingSafeEqual(given, expected) || Number(until) < Date.now() / 1000) return null;
  const found = await stripe.customers.retrieve(customer);
  return found.deleted ? null : found.email;
}

export const dollars = (cents: number) => `$${(cents / 100).toFixed(2).replace(/\.00$/, "")}`;
