import Link from "next/link";
import AppTabs from "@/components/AppTabs";
import CodeBlock from "@/components/CodeBlock";
import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/meta";
import { APPS } from "@/lib/apps";
import { geminiNotes, standingInstructions } from "@/lib/instructions";

export const metadata = pageMeta("/setup", "Connect ChatGPT, Claude and other AI apps", "How to connect AI Recall to Claude, Claude Code, ChatGPT, Gemini, Codex, Grok Build and VS Code.");

export default function Setup() {
  return (
    <>
      <section className="band">
        <div className="wrap">
          <PageHead title="Connect your AI apps">
            First <Link href="/download">install AI Recall</Link>. Then connect each AI app once. It takes a
            copy, a paste and, for apps like ChatGPT and Claude, a click on Allow.
          </PageHead>
          <ol className="steps">
            <li>
              <h2>Copy the setup prompt</h2>
              <p>In AI Recall, click <b>Copy setup prompt</b>. It includes your MCP URL, the private address your AI apps use to reach your memory.</p>
            </li>
            <li>
              <h2>Paste it into your AI app</h2>
              <p>Chat apps like ChatGPT and Claude tell you what to click. Coding tools like Claude Code do most of it themselves.</p>
            </li>
            <li>
              <h2>Match the number, click Allow</h2>
              <p>Your browser and AI Recall show the same number. Click Allow. Then tell your AI something to remember, and watch it appear in AI Recall.</p>
            </li>
          </ol>
          <div className="callout" style={{ marginTop: 24 }}>
            <p>
              <b>Using AI Recall free on this computer?</b> Skip step 3 and any sign-in step below: your apps connect
              right away. It works with coding apps like Claude Code, VS Code and Codex (also in the ChatGPT desktop
              app). It doesn&apos;t work with ChatGPT, Claude or Gemini, on the web or in their desktop apps.{" "}
              <Link href="/compatibility">Check your app</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="apps">
        <div className="wrap">
          <div className="sec-head">
            <h2>Or do it yourself</h2>
            <p className="muted">
              Pick your app. Click <b>Copy MCP URL</b> in AI Recall and use it wherever you see{" "}
              <code>&lt;MCP_URL&gt;</code>.
            </p>
          </div>
          <AppTabs />
          <p className="small" style={{ marginTop: 24 }}>
            Using something else? Unless something says it isn&apos;t compatible, it&apos;s worth trying: any app that
            supports remote MCP servers with sign-in should work. <Link href="/compatibility">More about other apps</Link>. Menus
            change often, so if yours looks different, look for Connectors, Integrations or MCP servers.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap wrap--text stack">
          <h2>Keep your MCP URL to yourself</h2>
          <p className="muted">
            With a subscription and the desktop app, nobody can use your URL without your OK, but anyone who has it can ask.
            So don&apos;t put it in files you share. If it gets out, choose <b>Change my MCP URL</b>{" "}
            in Settings:
            it&apos;s free, and your memories stay put. If you use AI Recall free, your URL only works on your own computer.
          </p>
          <div className="callout">
            <p><b>On your own server, the URL works like a password.</b> The server version doesn&apos;t ask before an app connects, so only give the URL to apps you trust.</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap stack stack--lg">
          <details className="faq">
          <summary>Add the note by hand</summary>
          <div className="wide">
          <p>
            A short note tells your AI when to look things up and what to save. The setup prompt already asks
            your app to add it. If it can&apos;t, paste it in yourself.
          </p>
          <CodeBlock label="Note for your AI app" text={standingInstructions()} wrap />
          <div className="scroll">
            <table>
              <thead><tr><th scope="col">App</th><th scope="col">Where the note goes</th></tr></thead>
              <tbody>
                {APPS.map((a) => (
                  <tr key={a.id}>
                    <th scope="row">{a.name}</th>
                    <td>{a.instructions.startsWith("~") ? <code>{a.instructions}</code> : a.instructions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {geminiNotes().map((text, i, all) => <CodeBlock key={text} label={`Gemini, note ${i + 1} of ${all.length}`} text={text} wrap />)}
          </div>
          </details>
          <p className="small">
            Stuck? See <Link href="/support">common fixes</Link>. AI agents can read this guide at{" "}
            <a href="/install.md">/install.md</a>.
          </p>
        </div>
      </section>
    </>
  );
}
