import { after, NextRequest, NextResponse } from "next/server";
import { sendRefundedEmail, sendRefundLinkEmail } from "@/lib/email";
import { tellRefund } from "@/lib/notify";
import { giveRefund, openRefundLink, refundFor, refundLink } from "@/lib/refund";
import { SUPPORT_EMAIL } from "@/lib/site";
import { cleanEmail, getStripe } from "@/lib/subscriptions";

/** `{ email }` sends that address a link. `{ token }`, from the link, gives the refund, and
 *  with `leave_fees: true` all of it except what Stripe charged us. */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const stripe = getStripe();

  if (body?.token === undefined) {
    const email = cleanEmail(body?.email);
    if (!email) return NextResponse.json({ error: "Enter your email address" }, { status: 400 });
    // Looked up after answering, so neither the answer nor its speed shows who is a customer.
    after(async () => {
      try {
        const refund = await refundFor(stripe, email);
        if (refund.state === "none") return;
        const customer = (await stripe.customers.list({ email, limit: 1 })).data[0];
        await sendRefundLinkEmail(email, refund, refundLink(customer.id));
      } catch (err) {
        console.error("Couldn't send a refund link:", err instanceof Error ? err.message : "unknown");
      }
    });
    return NextResponse.json({ sent: true });
  }

  try {
    const email = await openRefundLink(stripe, body.token);
    if (!email) return NextResponse.json({ error: "This link has expired. Ask for a new one at airecall.app/refund." }, { status: 410 });
    const refund = await refundFor(stripe, email);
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
