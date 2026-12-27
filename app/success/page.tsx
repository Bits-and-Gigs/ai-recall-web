import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { SELL_IN } from "@/lib/country";
import { SUPPORT_EMAIL } from "@/lib/site";
import { getStripe } from "@/lib/subscriptions";

export const metadata: Metadata = { title: "Your purchase", robots: { index: false } };

/** Was the billing address outside the US? Then the webhook undoes the purchase (see lib/country.ts). */
async function notSold(id: unknown): Promise<boolean> {
  if (typeof id !== "string" || !id.startsWith("cs_")) return false;
  try {
    const country = (await getStripe().checkout.sessions.retrieve(id)).customer_details?.address?.country;
    return !!country && country !== SELL_IN;
  } catch {
    return false;   // the email tells them either way
  }
}

export default async function Success({ searchParams }: { searchParams: Promise<{ session_id?: string | string[] }> }) {
  if (await notSold((await searchParams).session_id)) {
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
