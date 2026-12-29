import type Stripe from "stripe";
import { SUPPORT_EMAIL } from "@/lib/site";
import { PRODUCT } from "@/lib/subscriptions";

// Where AI Recall is sold (the terms, section 1).
export const SELL_IN = "US";
export const US_ONLY = `For now, we only sell AI Recall in the United States. If that's where you live, write to ${SUPPORT_EMAIL} and we'll help.`;

/**
 * Undo a purchase with a billing address outside the US, or a second one by someone who already has a
 * subscription. Stripe's page can't refuse those, so this is done right after: pay back anything charged (someone coming back pays at once; a trial costs
 * nothing yet) and end the subscription. The new product name keeps it from counting as an earlier
 * subscription, so a mistake doesn't cost anyone their free trial. Safe to repeat.
 */
export async function undoPurchase(stripe: Stripe, subscription: Stripe.Subscription): Promise<boolean> {
  await stripe.subscriptions.update(subscription.id, { metadata: { product: `${PRODUCT}-not-sold` } });
  let refunded = false;
  const invoice = typeof subscription.latest_invoice === "string" ? subscription.latest_invoice : subscription.latest_invoice?.id;
  if (invoice) {
    const payments = await stripe.invoicePayments.list({ invoice, status: "paid" });
    for (const { id, payment } of payments.data) {
      const intent = typeof payment.payment_intent === "string" ? payment.payment_intent : payment.payment_intent?.id;
      if (!intent) continue;
      await stripe.refunds.create({ payment_intent: intent }, { idempotencyKey: `not-sold-${id}` });
      refunded = true;
    }
  }
  const now = await stripe.subscriptions.retrieve(subscription.id);
  if (now.status !== "canceled") await stripe.subscriptions.cancel(subscription.id);
  return refunded;
}
