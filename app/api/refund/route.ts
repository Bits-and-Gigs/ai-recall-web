import { after, NextRequest, NextResponse } from "next/server";
import { sendFeedback, sendRefundedEmail, sendRefundLinkEmail } from "@/lib/email";
import { tellRefund } from "@/lib/notify";
import { giveRefund, openRefundLink, refundFor, refundLink } from "@/lib/refund";
import { SUPPORT_EMAIL } from "@/lib/site";
import { allSubscriptions, cleanEmail, getStripe } from "@/lib/subscriptions";

/** `{ email }` sends that address a link. `{ token }`, from the link, gives the refund, and
 *  with `leave_fees: true` all of it except what Stripe charged us. `{ token, feedback }` passes on
 *  what they wrote afterwards. It needs the link, so strangers can't use up our emails with it. */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const stripe = getStripe();

  if (body?.token === undefined) {
    const email = cleanEmail(body?.email);
    if (!email) return NextResponse.json({ error: "Enter your email address" }, { status: 400 });
    // Looked up after answering, so neither the answer nor its speed shows who is a customer.
    after(async () => {
      try {
        const subs = await allSubscriptions(stripe, email);
        const refund = await refundFor(stripe, subs);
        if (refund.state === "none") return;
        const { customer } = subs[0];
        await sendRefundLinkEmail(email, refund, refundLink(typeof customer === "string" ? customer : customer.id));
      } catch (err) {
        console.error("Couldn't send a refund link:", err instanceof Error ? err.message : "unknown");
      }
    });
    return NextResponse.json({ sent: true });
  }

  if (body.feedback !== undefined) {
    const text = typeof body.feedback === "string" ? body.feedback.trim() : "";
    if (!text || text.length > 4000) return NextResponse.json({ error: "Write up to 4,000 characters" }, { status: 400 });
    try {
      const email = await openRefundLink(stripe, body.token);
      if (!email) return NextResponse.json({ error: `This page has expired. Please write to ${SUPPORT_EMAIL} instead.` }, { status: 410 });
      await sendFeedback(email, text);
      return NextResponse.json({ sent: true });
    } catch (err) {
      console.error("Couldn't pass on feedback:", err instanceof Error ? err.message : "unknown");
      return NextResponse.json({ error: `That didn't work. Please try again, or write to ${SUPPORT_EMAIL}.` }, { status: 500 });
    }
  }

  try {
    const email = await openRefundLink(stripe, body.token);
    if (!email) return NextResponse.json({ error: "This link has expired. Ask for a new one at airecall.app/refund." }, { status: 410 });
    const refund = await refundFor(stripe, await allSubscriptions(stripe, email));
    if (refund.state === "used") return NextResponse.json({ error: "You've already had your refund." }, { status: 409 });
    if (refund.state !== "ok") return NextResponse.json({ error: `We can't do this one automatically. Write to ${SUPPORT_EMAIL} and we'll look into it.` }, { status: 409 });
    const amount = await giveRefund(stripe, refund, body.leave_fees === true);
    const left = refund.amount - amount;   // what they chose to leave us
    after(async () => {
      await tellRefund(refund.plan, amount, left);
      await sendRefundedEmail(email, amount, left, refund.first).catch((err) => console.error("Couldn't confirm a refund by email:", err.message));
    });
    return NextResponse.json({ refunded: amount });
  } catch (err) {
    console.error("A refund failed:", err instanceof Error ? err.message : "unknown");
    after(() => tellRefund(null, 0));
    return NextResponse.json({ error: `Something went wrong. Please try again, or write to ${SUPPORT_EMAIL} and we'll finish it for you.` }, { status: 500 });
  }
}
