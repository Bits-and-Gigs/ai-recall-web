import Stripe from "stripe";

/**
 * Tells us on Discord when someone starts or ends a subscription (Stripe only writes to us about
 * payments). Never a name, an email address, a key or a Stripe ID: just which plan. Never throws and
 * gives up quickly, so trouble at Discord can't hold up a customer's license key.
 */
async function tell(message: string) {
  const url = process.env.DISCORD_SALES_WEBHOOK_URL;
  if (!url) return;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: message, allowed_mentions: { parse: [] } }),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) console.error(`Discord refused a sales message: HTTP ${res.status}`);
  } catch (err) {
    // Not the error itself: it can contain the address, which works like a password.
    console.error(`Couldn't reach Discord for a sales message (${err instanceof Error ? err.name : "unknown"})`);
  }
}

const plan = (s: Stripe.Subscription) => (s.items.data[0]?.price.recurring?.interval === "year" ? "yearly" : "monthly");
const day = (seconds: number) =>
  new Date(seconds * 1000).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });   // as in the license email

export async function tellStarted(s: Stripe.Subscription, returning: boolean) {
  if (s.status === "trialing" && s.trial_end) {
    await tell(`🎉 New trial: ${plan(s)} plan. First payment ${day(s.trial_end)}.`);
  } else {
    await tell(`🎉 ${returning ? "A customer came back" : "New customer"}: ${plan(s)} plan, paid today.`);
  }
}

/** `before`: what the event says changed. Someone who cancels keeps AI Recall until the time they paid for is over. */
export async function tellChanged(s: Stripe.Subscription, before: Partial<Stripe.Subscription>) {
  const cancels = (x: Partial<Stripe.Subscription>) => Boolean(x.cancel_at_period_end || x.cancel_at);
  const known = "cancel_at_period_end" in before || "cancel_at" in before;
  if (!known || cancels(s) === cancels(before)) return;
  if (cancels(s)) {
    const until = s.cancel_at ?? s.trial_end;
    await tell(`👋 Cancelled${s.status === "trialing" ? " during the trial" : ""}: ${plan(s)} plan${until ? `. Works until ${day(until)}` : ""}.`);
  } else {
    await tell(`🎉 Changed their mind, no longer cancelling: ${plan(s)} plan.`);
  }
}

/** Only the endings `tellChanged` hasn't announced: at once, or because payments kept failing. */
export async function tellEnded(s: Stripe.Subscription) {
  if (s.cancel_at_period_end || s.cancel_at || s.metadata.refunded) return;   // refunds: tellRefund
  const why = s.cancellation_details?.reason === "payment_failed" ? "payments kept failing" : "ended at once";
  await tell(`👋 Subscription over (${why}): ${plan(s)} plan.`);
}

/** `s` null: the refund broke off, and the customer may need help. */
export async function tellRefund(s: Stripe.Subscription | null, cents: number, left = 0) {
  await tell(s
    ? `💸 Refunded $${(cents / 100).toFixed(2)} and ended: ${plan(s)} plan. They used the refund page${left ? ` and left us the $${(left / 100).toFixed(2)} in fees` : ""}.`
    : "⚠️ A refund from the refund page didn't go through. Check Stripe for a subscription marked refunded whose payment wasn't paid back. The website's log says why.");
}
