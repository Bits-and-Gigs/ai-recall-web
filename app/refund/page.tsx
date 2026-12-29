import Link from "next/link";
import Cancel from "@/components/Cancel";
import PageHead from "@/components/PageHead";
import { AskForRefund, ConfirmRefund } from "@/components/RefundForms";
import { pageMeta } from "@/lib/meta";
import { dollars, openRefundLink, refundFor } from "@/lib/refund";
import { SUPPORT_EMAIL } from "@/lib/site";
import { allSubscriptions, getStripe } from "@/lib/subscriptions";

export const metadata = pageMeta("/refund", "Get a refund", "Get a full refund for AI Recall within 30 days of your first payment.");

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

/** What the link from our email leads to. Only looks: mail programs open links too. */
async function FromLink({ token }: { token: string }) {
  const stripe = getStripe();
  const email = await openRefundLink(stripe, token);
  if (!email) return <><p>This link has expired or isn&apos;t complete. We can send you a new one.</p><AskForRefund support={SUPPORT_EMAIL} /></>;
  const refund = await refundFor(stripe, await allSubscriptions(stripe, email));
  if (refund.state === "ok") {
    const amount = dollars(refund.amount);
    return (
      <>
        <p>You can get <b>{amount}</b> back to the card you used. Before you confirm:</p>
        <ul>
          <li>Your subscription ends right away, and AI apps that need it can&apos;t use your memories anymore.</li>
          <li>Your memories stay on your computer or server. You can still open and edit them in AI Recall, or export them all to a plain text file and use it however you like.</li>
          <li>The refund is once per customer. You can subscribe again later, without a free trial.</li>
        </ul>
        <ConfirmRefund token={token} amount={amount} {...(refund.fees && { fees: dollars(refund.fees), less: dollars(refund.amount - refund.fees) })} />
      </>
    );
  }
  if (refund.state === "used") return <p>You&apos;ve already had your refund. Banks usually take 5 to 10 days to show it. Can&apos;t find it after that? Write to {mail}.</p>;
  if (refund.state === "unpaid") return <p>You haven&apos;t been charged, so there&apos;s nothing to refund. To make sure you never are, cancel your subscription. <Cancel /></p>;
  if (refund.state === "late") return <p>It&apos;s been more than 30 days since your first payment, so we can&apos;t refund it automatically. If something went wrong, write to {mail}.</p>;
  return <p>We can&apos;t do this one automatically. Write to {mail} and we&apos;ll look into it.</p>;
}

export default async function Refund({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams;
  return (
    <section className="band">
      <div className="wrap wrap--text doc">
        <PageHead title="Get a refund">AI Recall not for you? Get a full refund within 30 days of your first payment, once per customer.</PageHead>
        {typeof token === "string" ? <FromLink token={token} /> : (
          <>
            <p>Enter your email address and we&apos;ll send you a link. Open it to confirm, and the money goes back to your card. Your subscription ends at the same time.</p>
            <AskForRefund support={SUPPORT_EMAIL} />
            <h2>Good to know</h2>
            <ul>
              <li><b>Still in your free trial?</b> You haven&apos;t been charged. Cancel before it ends and you pay nothing. <Cancel /></li>
              <li><b>Your memories stay yours.</b> They&apos;re on your computer or server, and you can still open them in AI Recall after you leave. You can also export them all to a plain text file and use it however you like: click Export in Settings. <Link href="/faq">See what you can do with the file</Link>.</li>
              <li><b>More than 30 days, or a renewal you didn&apos;t expect?</b> Write to {mail} and tell us what happened.</li>
              <li><b>Something not working?</b> <Link href="/support">We may be able to fix it</Link>.</li>
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
