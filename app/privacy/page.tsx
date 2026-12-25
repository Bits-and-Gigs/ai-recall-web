import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { PRIVACY_IS_DRAFT, RELAY_REPO, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What AI Recall stores, what passes through our relay, and what we log.",
  alternates: { canonical: "/privacy" },
  robots: PRIVACY_IS_DRAFT ? { index: false } : undefined,
};

export default function Privacy() {
  return (
    <section className="band">
      <div className="wrap wrap--text doc">
        <PageHead title="Privacy policy">
          Your memories live on your computer or your server. This page covers what we do handle, and why.
        </PageHead>
        {PRIVACY_IS_DRAFT && (
          <div className="callout"><p><b>Draft.</b> AI Recall isn&apos;t on sale yet, and this policy may change before it is.</p></div>
        )}

        <h2>Your memories</h2>
        <p>Your memories are stored on the machine that runs AI Recall: your own computer for the desktop app, or your server for the server version. We don&apos;t have a copy. Uninstalling the desktop app leaves them in place, in the <code>.airecall</code> folder in your home folder, until you delete it.</p>
        <p>When an AI app you&apos;ve connected saves or looks up a memory, that text becomes part of your conversation with it. The company behind that app handles it under its own privacy policy.</p>

        <h2>What passes through our relay</h2>
        <p>With the desktop app, AI apps reach your computer through our relay. The connection is encrypted on both sides, but the relay decrypts requests while it passes them along, so this isn&apos;t end-to-end encryption. The relay never logs or stores what&apos;s in them. <a href={RELAY_REPO}>Its code is public</a>.</p>
        <p>With the server version, AI apps connect straight to your server. The relay only receives a license check when the server starts and once a day after that, or every 10 minutes while the license isn&apos;t active.</p>

        <h2>Usage counts and service logs</h2>
        <p><b>What we count.</b> For each license key, the relay keeps two running totals: how many requests it has handled, and how much data they contained. It also keeps the time the key was last used. None of this includes what&apos;s in your requests.</p>
        <p><b>Why.</b> To detect and prevent abuse, so the service stays fast for everyone.</p>
        <p><b>For how long.</b> Only in the relay&apos;s working memory. It&apos;s never saved to disk, and it resets whenever the relay restarts.</p>
        <p><b>Service logs.</b> The relay writes short logs to help us keep it running. They record when your AI Recall app connects or disconnects, when an AI app registers (with that app&apos;s name) or asks to sign in, and when a server version checks its license (with part of a random ID for that server). Lines about your connection carry a short code made from your license key or connection ID, which can&apos;t be turned back into it. The logs don&apos;t contain your license key, your IP address or your memories.</p>
        <p><b>Where logs are kept.</b> Our hosting provider, Fly.io, stores them for us for up to 7 days.</p>

        <h2>Your email address and payments</h2>
        <p>Payments are handled by Stripe, which stores your email address and payment details. We never see your full card number. Your license key is stored with your subscription at Stripe, and on the relay while your subscription is active.</p>
        <p>We use your email address to send your license key, and to contact you about your subscription or about abuse of the service. Those emails are sent through Resend.</p>

        <h2>What the app contacts by itself</h2>
        <p>The desktop app connects to our relay, and checks our download server for updates. You can turn automatic updates off in Settings. The first time it runs, it downloads the small search model it uses on your computer from Hugging Face. None of these requests include your memories.</p>

        <h2>This website</h2>
        <p>We don&apos;t use advertising or analytics trackers on this site. Our hosting provider, Vercel, processes your IP address to deliver pages, as any web host does.</p>

        <h2>Who can see this information</h2>
        <p>Bits and Gigs LLC and the providers named on this page, as needed to run the service. We don&apos;t sell it or use it for advertising.</p>

        <h2>Contact</h2>
        <p>Questions, or want your details deleted? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
      </div>
    </section>
  );
}
