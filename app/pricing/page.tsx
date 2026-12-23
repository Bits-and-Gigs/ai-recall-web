import type { Metadata } from "next";
import Link from "next/link";
import BuyButton from "@/components/BuyButton";
import LevelBadge from "@/components/LevelBadge";
import PageHead from "@/components/PageHead";
import { APPS } from "@/lib/apps";
import { PRICE, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: `AI Recall costs ${PRICE.monthly} a month or ${PRICE.annual} a year, with a ${PRICE.trialDays}-day free trial.`,
  alternates: { canonical: "/pricing" },
};

const included = [
  "Desktop app or server version, one running copy at a time",
  "Move it to a new computer whenever you like",
  "As many AI apps and memories as you like",
  "All updates",
];

export default function Pricing() {
  return (
    <>
      <section className="band">
        <div className="wrap">
          <PageHead title="Pricing">
            One plan, paid monthly or yearly. Try it free for {PRICE.trialDays}{" "}
            days, and cancel before they&apos;re up to pay nothing.
          </PageHead>
          <div className="grid2">
            <div className="card">
              <h2>Monthly</h2>
              <p className="price">{PRICE.monthly} <span>a month</span></p>
              <ul>{included.map((i) => <li key={i}>{i}</li>)}</ul>
              <div className="push"><BuyButton plan="monthly" /></div>
            </div>
            <div className="card card--featured">
              <h2>Yearly</h2>
              <p className="price">{PRICE.annual} <span>a year</span></p>
              <ul>
                <li>Everything in monthly</li>
                <li>Works out to {PRICE.annualPerMonth} a month, so you save $24 a year</li>
              </ul>
              <div className="push"><BuyButton plan="annual" primary /></div>
            </div>
          </div>
          <p className="small" style={{ marginTop: 16 }}>
            Starting a trial takes a card. Payments are handled by Stripe, and your license key arrives by email.
          </p>
        </div>
      </section>

      <section className="band" id="apps">
        <div className="wrap">
          <div className="sec-head">
            <h2>Check your AI app first</h2>
            <p className="muted">
              AI Recall needs an app that lets you add an MCP server or custom connector. Here&apos;s what
              we&apos;ve tested on the current version. <Link href="/setup#apps">See the steps for each app</Link>
            </p>
          </div>
          <div className="scroll">
            <table className="stacks">
              <thead><tr><th scope="col">App</th><th scope="col">Status</th><th scope="col">Good to know</th></tr></thead>
              <tbody>
                {APPS.map((a) => (
                  <tr key={a.id}>
                    <th scope="row">{a.name}</th>
                    <td><LevelBadge level={a.level} /></td>
                    <td>{a.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap wrap--text">
          <h2 style={{ marginBottom: 16 }}>Before you buy</h2>
          <details className="faq">
            <summary>Can I get a refund?</summary>
            <div><p>Yes. Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> within 30 days of your first payment for a full refund, once per customer.</p></div>
          </details>
          <details className="faq">
            <summary>How do I cancel?</summary>
            <div><p>Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> at any time. You keep access until the end of the period you&apos;ve paid for.</p></div>
          </details>
          <details className="faq">
            <summary>What does one subscription cover?</summary>
            <div><p>One running copy: the desktop app on one computer, or the server version on one server. Connect as many AI apps to it as you like, on any device.</p></div>
          </details>
          <details className="faq">
            <summary>Is there a plan for teams or companies?</summary>
            <div><p>Not yet. This plan is for individual use. Team and business plans are coming, and businesses will need one once they&apos;re available.</p></div>
          </details>
        </div>
      </section>
    </>
  );
}
