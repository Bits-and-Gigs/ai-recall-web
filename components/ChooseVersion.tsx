import Link from "next/link";
import { COMING_SOON, PRICE } from "@/lib/site";

/** Subscription, free or server version, with the most common one first. `lead` false: the page already says which one most people want. */
export default function ChooseVersion({ lead = true }: { lead?: boolean }) {
  return (
    <section className="band" id="choose">
      <div className="wrap">
        <div className="sec-head">
          <h2>Which one do you need?</h2>
          {lead && <p className="lead"><b>Not a developer? You probably want the subscription.</b> It&apos;s the one that works with ChatGPT, Claude and Gemini.</p>}
        </div>
        <div className="grid3">
          <div className="card card--featured">
            <span className="badge">Subscription, right for most people</span>
            <h3>ChatGPT, Claude or Gemini</h3>
            <p>On the web or in their desktop apps, plus coding apps and your other computers. Install the desktop app, and our relay connects your AI apps to it while your computer is on.</p>
            <div className="push"><Link className="btn btn--primary btn--wide" href="/pricing#plans">{COMING_SOON ? "See the price" : `Try it free for ${PRICE.trialDays} days`}</Link></div>
          </div>
          <div className="card">
            <span className="badge badge--works">Free</span>
            <h3>Only coding apps on this computer</h3>
            <p>Such as Claude Code, Codex and VS Code. Install the desktop app and choose &ldquo;Use it free on this computer&rdquo;. No account and no card.</p>
            <div className="push"><Link className="btn btn--secondary btn--wide" href="/download">{COMING_SOON ? "See the desktop app" : "Download it free"}</Link></div>
          </div>
          <div className="card">
            <span className="badge">Subscription, advanced</span>
            <h3>Any of these, even when your computer is off</h3>
            <p>Run the server version instead of the desktop app. You need your own Linux server with Docker and a domain name. AI apps connect straight to it, not through our relay.</p>
            <div className="push"><Link className="btn btn--secondary btn--wide" href="/download#compare">See how it compares</Link></div>
          </div>
        </div>
        <p className="muted" style={{ marginTop: 24 }}>
          Not sure about your app? <Link href="/compatibility">See if it works free</Link>. The subscription costs the same for the desktop app and the server
          version, and covers one of them at a time. If you switch, you can export your memories and take them with you.
        </p>
      </div>
    </section>
  );
}
