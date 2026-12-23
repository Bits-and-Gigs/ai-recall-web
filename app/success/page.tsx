import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "You're all set", robots: { index: false } };

export default function Success() {
  return (
    <section className="band">
      <div className="wrap">
        <PageHead title="You're all set">Your license key is on its way to your inbox. Here&apos;s what to do next.</PageHead>
        <ol className="steps">
          <li><h3>Install AI Recall</h3><p>Download it for your computer and open it.</p></li>
          <li><h3>Paste in your license key</h3><p>It&apos;s in the email called &ldquo;Your AI Recall license key&rdquo;.</p></li>
          <li><h3>Connect an AI app</h3><p>Click Copy setup prompt in AI Recall and paste it into your AI app.</p></li>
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
