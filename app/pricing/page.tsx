import Link from "next/link";
import BuyButton from "@/components/BuyButton";
import Cancel from "@/components/Cancel";
import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/meta";
import { COMING_SOON, PRICE, RELAY_REPO } from "@/lib/site";

export const metadata = pageMeta(
  "/pricing",
  "Pricing",
  `AI Recall costs ${PRICE.monthly} a month or ${PRICE.annual} a year, with a ${PRICE.trialDays}-day free trial. It's free with coding apps like Claude Code and VS Code.`,
);

const included = [
  "Desktop app or server version, one running copy at a time",
  "Move it to a new computer whenever you like",
  "As many AI apps and memories as you like",
  "All updates",
  "Your memories stay yours: export them whenever you like, even after you cancel",
];

const where = [
  ["Only in coding apps on this computer, such as Claude Code, Codex and VS Code", "Free"],
  ["In ChatGPT, Claude or Gemini, in the browser or their desktop apps", "Subscription"],
  ["On more than one computer", "Subscription"],
  ["Anywhere, and I'm happy to run my own relay", "Free"],
];

export default function Pricing() {
  return (
    <>
      <section className="band">
        <div className="wrap">
          <PageHead title="Pricing">
            One plan, paid monthly or yearly, connects ChatGPT, Claude, Gemini and more. Try it free for{" "}
            {PRICE.trialDays} days. Only use coding apps like Claude Code or VS Code?{" "}
            <Link href="/compatibility">See which ones are free</Link>.
          </PageHead>
          <p className="muted" style={{ marginBottom: 24 }}>
            Runs on Windows 10 or later, Macs with an Apple chip (M1 or newer) on macOS 14 or later, and most
            64-bit Linux computers. Intel Macs aren&apos;t supported.
          </p>
          <p className="callout phone-only" style={{ marginBottom: 24 }}>
            <b>On your phone?</b> AI Recall runs on a computer.
            {!COMING_SOON && " You can start your trial here, then open our email on your computer to install it."}
          </p>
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
          <p className="muted" style={{ marginTop: 24 }}>
            You need a card to start, and you pay nothing for {PRICE.trialDays} days. After that it&apos;s{" "}
            {PRICE.monthly} a month or {PRICE.annual} a year until you cancel. Changed your mind? You can get a{" "}
            <Link href="/refund">full refund</Link> within 30 days of your first payment, once per customer. Stripe handles the payment,
            and your license key arrives by email. For now, we only sell AI Recall in the United States.
          </p>
          {/* Stripe Climate, 1% of revenue. Change or remove this line the day the contribution changes. */}
          <p className="muted" style={{ marginTop: 12 }}>1% of your purchase goes to removing CO₂ from the atmosphere.</p>
        </div>
      </section>

      <section className="band" id="free">
        <div className="wrap">
          <div className="sec-head">
            <h2>What&apos;s free, and what you pay for</h2>
            <p className="muted">
              The desktop app is the same either way, with no limit on memories. What you pay us for is the
              connection between your computer and AI apps that run somewhere else.
            </p>
          </div>
          <h3 style={{ marginBottom: 8 }}>Where do you use AI?</h3>
          <div className="scroll" style={{ marginBottom: 24 }}>
            <table className="stacks">
              <thead><tr><th scope="col">Where</th><th scope="col">What you need</th></tr></thead>
              <tbody>
                {where.map(([place, need]) => <tr key={place}><th scope="row">{place}</th><td>{need}</td></tr>)}
              </tbody>
            </table>
          </div>
          <div className="grid2">
            <div className="card">
              <h3>Free</h3>
              <ul>
                <li>Coding apps on your computer: Claude Code, Codex and VS Code. <Link href="/compatibility">Check your app</Link></li>
                <li>Not ChatGPT, Claude or Gemini, even their desktop apps</li>
                <li>Any AI app, through a relay you run yourself. <a href={RELAY_REPO}>Its code is public</a></li>
                <li>No license key from us, no account and no card</li>
                <li>For personal use and for work</li>
              </ul>
            </div>
            <div className="card">
              <h3>With a subscription</h3>
              <ul>
                <li>ChatGPT, Claude and Gemini, in the browser and their desktop apps</li>
                <li>AI apps on your other computers</li>
                <li>We run the relay, so there&apos;s no server to set up</li>
                <li>The server version, if you&apos;d rather run AI Recall on your own server</li>
                <li>Help by email when something doesn&apos;t work</li>
              </ul>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 24 }}>
            To use it free, install the desktop app and choose &ldquo;Use it free on this computer&rdquo; when it
            asks for a license key. If you subscribe later, your memories stay where they are, and the AI apps you&apos;ve
            already set up keep working.
          </p>
        </div>
      </section>

      <section className="band" id="apps">
        <div className="wrap">
          <div className="sec-head">
            <h2>Check that it works with your AI app</h2>
            <p className="muted">
              Our list shows which apps work free and which need a subscription. We can only test some apps, so
              if yours is missing and nothing says it isn&apos;t compatible, it&apos;s worth trying with the free trial.
            </p>
          </div>
          <Link className="btn btn--secondary" href="/compatibility">See which AI apps work</Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap wrap--text">
          <h2 style={{ marginBottom: 16 }}>Before you buy</h2>
          <details className="faq">
            <summary>Can I get a refund?</summary>
            <div><p>Yes. Use the <Link href="/refund">refund page</Link> within 30 days of your first payment for a full refund, once per customer.</p></div>
          </details>
          <details className="faq">
            <summary>How do I cancel?</summary>
            <div><p><Cancel /> Cancel during the trial and you pay nothing. Cancel later and everything keeps working until the end of the period you&apos;ve paid for.</p></div>
          </details>
          <details className="faq">
            <summary>What happens to my memories if I cancel?</summary>
            <div><p>You keep them. Once your subscription ends, you can still open, search, add, edit and delete them in AI Recall. The connection to your AI apps through our relay or the server version stops. AI apps you set up in Local mode keep working, because <Link href="/compatibility">coding apps on your computer are free</Link>. To use the others on your computer that way too, choose free use when AI Recall says your subscription isn&apos;t active, then paste the setup prompt into them again.</p></div>
          </details>
          <details className="faq">
            <summary>Can I come back after cancelling?</summary>
            <div><p>Yes. Check out again with the same email address, and you get the same license key back. AI Recall then works with your AI apps again by itself, without setting them up again. If you switched to free use in between, choose Relay in Settings first. The free trial is once per customer, so you pay from the first day.</p></div>
          </details>
          <details className="faq">
            <summary>Can I use it for work?</summary>
            <div><p>Yes. You can use the same subscription for everything: your personal life, freelance work and your job. Each subscription is for one person. If you&apos;re using it for an employer, check that they&apos;re OK with it.</p></div>
          </details>
          <details className="faq">
            <summary>What does one subscription cover?</summary>
            <div><p>One running copy: the desktop app on one computer, or the server version on one server. Connect as many AI apps to it as you like, including apps you use on another computer.</p></div>
          </details>
          <details className="faq">
            <summary>Is there a plan for teams or companies?</summary>
            <div><p>Not yet, but a company can pay for a separate subscription for each person.</p></div>
          </details>
        </div>
      </section>
    </>
  );
}
