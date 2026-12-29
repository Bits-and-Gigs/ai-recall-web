import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { SELL_IN } from "@/lib/country";
import { SUPPORT_EMAIL } from "@/lib/site";
import { getStripe, isSecond } from "@/lib/subscriptions";

export const metadata: Metadata = { title: "Your purchase", robots: { index: false } };

/** Does the webhook undo this purchase (see lib/country.ts)? "country": the billing address is outside
 *  the US. "second": they already have a subscription. */
async function undone(id: unknown): Promise<"country" | "second" | null> {
  if (typeof id !== "string" || !id.startsWith("cs_")) return null;
  try {
    const stripe = getStripe();
    const { customer_details, subscription } = await stripe.checkout.sessions.retrieve(id, { expand: ["subscription"] });
    const country = customer_details?.address?.country, email = customer_details?.email;
    if (country && country !== SELL_IN) return "country";
    if (email && subscription && typeof subscription !== "string" && await isSecond(stripe, email, subscription)) return "second";
  } catch {}   // the email tells them either way
  return null;
}

export default async function Success({ searchParams }: { searchParams: Promise<{ session_id?: string | string[] }> }) {
  const why = await undone((await searchParams).session_id);
  if (why === "country") {
    return (
      <section className="band">
        <div className="wrap">
          <PageHead title="We couldn't start your subscription">
            For now, we only sell AI Recall in the United States, and your billing address is in another country. We&apos;re cancelling the subscription and paying back anything you were charged. You&apos;ll get an email about it.
          </PageHead>
          <p>Live in the United States? Write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> and we&apos;ll help.</p>
        </div>
      </section>
    );
  }
  if (why === "second") {
    return (
      <section className="band">
        <div className="wrap">
          <PageHead title="You already have a subscription">
            So we&apos;re cancelling this second one and paying back anything you were charged for it. Your first subscription and its license key stay as they are. You&apos;ll get an email about it.
          </PageHead>
          <p>Can&apos;t find your license key? Write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> and we&apos;ll help.</p>
        </div>
      </section>
    );
  }
  return (
    <section className="band">
      <div className="wrap">
        <PageHead title="You're all set">Your license key is on its way to your inbox. Here&apos;s what to do next.</PageHead>
        <ol className="steps">
          <li><h2>Install AI Recall</h2><p>Download it for your computer and open it.</p></li>
          <li><h2>Paste in your license key</h2><p>It&apos;s in the email called &ldquo;Your AI Recall license key&rdquo;. Already using AI Recall free? Choose Relay in Settings, and it asks for the key.</p></li>
          <li><h2>Connect an AI app</h2><p>Click Copy setup prompt in AI Recall and paste it into your AI app.</p></li>
        </ol>
        <div className="btns" style={{ marginTop: 40 }}>
          <Link className="btn btn--primary" href="/download">Download AI Recall</Link>
          <Link className="btn btn--secondary" href="/docs/docker-setup">Set it up on a server</Link>
        </div>
        <p className="small" style={{ marginTop: 24 }}>
          No email after a few minutes? Check your spam folder, then write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </div>
    </section>
  );
}
