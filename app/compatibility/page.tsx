import Link from "next/link";
import LevelBadge from "@/components/LevelBadge";
import PageHead from "@/components/PageHead";
import { APPS, FREE_USE, type FreeUse } from "@/lib/apps";
import { pageMeta } from "@/lib/meta";
import { CTA, PRICE, RELAY_REPO } from "@/lib/site";

export const metadata = pageMeta(
  "/compatibility",
  "Which AI apps work with AI Recall",
  "Which AI apps work with AI Recall for free, and which need a subscription: ChatGPT, Claude, Gemini, Claude Code, Codex, VS Code and Grok Build.",
);

const badge: Record<FreeUse, string> = { yes: "works", no: "untested", untested: "retesting" };

export default function Compatibility() {
  return (
    <>
      <section className="band">
        <div className="wrap">
          <PageHead title="Which AI apps work with AI Recall?">
            With a subscription, all of these. For free, coding apps that run on your computer.
          </PageHead>
          <p className="callout" style={{ marginBottom: 24 }}>
            <b>ChatGPT, Claude and Gemini need a subscription, even if you use their desktop apps.</b> Those
            apps run in the cloud, wherever you open them.
          </p>
          <div className="scroll">
            <table className="stacks">
              <thead><tr><th scope="col">App</th><th scope="col">Free</th><th scope="col">With a subscription</th><th scope="col">Good to know</th></tr></thead>
              <tbody>
                {APPS.map((a) => (
                  <tr key={a.id}>
                    <th scope="row">{a.name}</th>
                    <td data-label="Free"><span className={`badge badge--${badge[a.free]}`}>{FREE_USE[a.free]}</span></td>
                    <td data-label="With a subscription"><LevelBadge level={a.level} /></td>
                    <td>{a.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ marginTop: 24 }}>
            We tested these in December 2026. <Link href="/setup#apps">See the steps for each app</Link>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap wrap--text stack">
          <h2>Is your app missing?</h2>
          <p className="muted">
            We can only test some apps, so a missing app doesn&apos;t mean it won&apos;t work. Unless something
            says it isn&apos;t compatible, it&apos;s worth trying with the {PRICE.trialDays}-day free trial. Look in your
            app&apos;s settings for a way to add a custom connector, also called a remote MCP server.
          </p>
          <p className="muted">
            Does it run on your computer, like a coding tool? Then try it free first, without a card. If it
            doesn&apos;t connect that way, it may still work with a subscription.
          </p>
          <div className="btns">
            <Link className="btn btn--primary" href="/pricing">{CTA}</Link>
            <Link className="btn btn--secondary" href="/download">Download AI Recall</Link>
          </div>
          <p className="small">
            Comfortable running a server? With <a href={RELAY_REPO}>your own relay</a>, you can use other AI apps
            without a subscription too.
          </p>
        </div>
      </section>
    </>
  );
}
