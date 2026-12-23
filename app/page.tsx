import Link from "next/link";
import ApprovalPicture from "@/components/ApprovalPicture";
import MemoryDiagram from "@/components/MemoryDiagram";
import { CTA, PRICE, RELAY_REPO } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="band">
        <div className="wrap hero">
          <div className="stack stack--lg">
            <h1>One memory for every AI app you use</h1>
            <p className="lead">
              AI Recall gives your AI assistant a memory that lasts between conversations. It saves
              what&apos;s worth keeping and finds it again later, in any app you connect.
            </p>
            <div className="btns">
              <Link className="btn btn--primary" href="/pricing">{CTA}</Link>
              <Link className="btn btn--secondary" href="/setup">See how setup works</Link>
            </div>
            <p className="tag">Keep your AI&apos;s memory on your computer, not in a datacenter.</p>
            <p className="small">
              Works with AI apps that let you add an MCP server or custom connector.{" "}
              <Link href="/pricing#apps">Check your app</Link>
            </p>
          </div>
          <MemoryDiagram />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <h2>Set up in three steps</h2>
            <p className="muted">No config files to edit. Your AI app does what it can and walks you through the rest.</p>
          </div>
          <ol className="steps">
            <li>
              <h3>Install AI Recall</h3>
              <p>Start your {PRICE.trialDays}-day free trial, install the desktop app and paste in the license key we email you.</p>
            </li>
            <li>
              <h3>Copy the setup prompt</h3>
              <p>One click in AI Recall. Paste it into the AI app you want to connect, and it takes it from there.</p>
            </li>
            <li>
              <h3>Click Allow</h3>
              <p>AI Recall asks you on your own computer before a new app can use your memory. Say yes, and you&apos;re done.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <h2>Mention it once and every AI remembers</h2>
            <p className="muted">Every app you connect saves to and reads from the same memory, so you stop repeating yourself.</p>
          </div>
          <div className="grid3">
            <div className="card">
              <h3>Shared across apps</h3>
              <p>Something you told one assistant this morning is there when you open another tonight.</p>
            </div>
            <div className="card">
              <h3>Found by meaning</h3>
              <p>Ask about &ldquo;stress at work&rdquo; and it can find the note about a tight deadline, even if you never used those words.</p>
            </div>
            <div className="card">
              <h3>Yours to manage</h3>
              <p>See, edit and delete what&apos;s been saved, in the app or by asking your assistant.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid2 center">
          <div className="stack">
            <h2>Nothing connects without your OK</h2>
            <p className="muted">
              The first time an AI app connects, your browser shows a number and AI Recall shows the same
              one on your computer. If they match, click Allow. Until you do, that app can&apos;t read a thing.
            </p>
            <p className="muted">Changed your mind? Remove any app in Settings, and it loses access straight away.</p>
          </div>
          <ApprovalPicture />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <h2>Private, and honest about how</h2>
            <p className="muted">Your memory is a file on your own computer. We don&apos;t keep a copy.</p>
          </div>
          <div className="grid3">
            <div className="card">
              <h3>Stored by you</h3>
              <p>Saving and searching happen on your computer. Close AI Recall and nobody can reach your memory, including us.</p>
            </div>
            <div className="card">
              <h3>Passed along, never kept</h3>
              <p>
                Cloud AI apps reach your computer through our relay. It passes requests along without
                logging or storing what&apos;s in them. <a href={RELAY_REPO}>Its code is public</a>.
              </p>
            </div>
            <div className="card">
              <h3>What your AI app sees</h3>
              <p>
                When your assistant looks up a memory, that text goes into your chat, like anything you
                type. The company behind that app handles it under its own policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid2 center">
          <div className="stack">
            <h2>Give your assistant a memory</h2>
            <p className="muted">
              {PRICE.monthly} a month, or {PRICE.annual} a year. One plan covers every AI app you connect.
              Try it free for {PRICE.trialDays} days.
            </p>
          </div>
          <div className="btns">
            <Link className="btn btn--primary" href="/pricing">{CTA}</Link>
            <Link className="btn btn--secondary" href="/faq">Read the FAQ</Link>
          </div>
        </div>
      </section>
    </>
  );
}
