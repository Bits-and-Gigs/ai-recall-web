import type { Metadata } from "next";
import Link from "next/link";
import AppTabs from "@/components/AppTabs";
import CodeBlock from "@/components/CodeBlock";
import PageHead from "@/components/PageHead";
import { APPS } from "@/lib/apps";
import { standingInstructions } from "@/lib/instructions";

export const metadata: Metadata = {
  title: "Connect your AI apps",
  description: "How to connect AI Recall to Claude, Claude Code, ChatGPT, Gemini, Codex, Cursor and VS Code.",
  alternates: { canonical: "/setup" },
};

export default function Setup() {
  return (
    <>
      <section className="band">
        <div className="wrap">
          <PageHead title="Connect your AI apps">
            Let your AI app set itself up, or follow the steps for it below. You&apos;ll do this once for each app.
          </PageHead>
          <ol className="steps">
            <li>
              <h3>Copy the setup prompt</h3>
              <p>In AI Recall, click <b>Copy setup prompt</b>. It includes your MCP URL, the address AI apps use to reach your memory.</p>
            </li>
            <li>
              <h3>Paste it into your AI app</h3>
              <p>Apps like Claude Code do most of it themselves. Chat apps like Claude tell you what to click.</p>
            </li>
            <li>
              <h3>Match the number, click Allow</h3>
              <p>Your browser and AI Recall show the same number. Click Allow, then ask your AI to save a test thought.</p>
            </li>
          </ol>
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
            Using something else? Any app that supports remote MCP servers with sign-in should work. Menus
            change often, so if yours looks different, look for Connectors, Integrations or MCP servers.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap wrap--text stack">
          <h2>Keep your MCP URL to yourself</h2>
          <p className="muted">
            With the desktop app, nobody can use your URL without your OK, but anyone who has it can ask. So
            don&apos;t put it in files you share. If it gets out, choose <b>Change my MCP URL</b>{" "}
            in Settings:
            it&apos;s free, and your memories stay put.
          </p>
          <div className="callout">
            <p><b>On your own server, the URL works like a password.</b> The server version doesn&apos;t ask before an app connects, so only give the URL to apps you trust.</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap stack stack--lg">
          <div className="sec-head" style={{ margin: 0 }}>
            <h2>Tell your assistant how to use it</h2>
            <p className="muted">
              This note tells your AI when to look things up and what to save. The setup prompt already asks
              your app to add it. If it can&apos;t, paste it in yourself.
            </p>
          </div>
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
          <p className="small">
            Stuck? See <Link href="/support">common fixes</Link>. AI agents can read this guide at{" "}
            <a href="/install.md">/install.md</a>.
          </p>
        </div>
      </section>
    </>
  );
}
