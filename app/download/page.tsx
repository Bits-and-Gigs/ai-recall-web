import Link from "next/link";
import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/meta";
import { COMING_SOON, VERSION } from "@/lib/site";

export const metadata = pageMeta("/download", "Download for Windows, Mac and Linux", "Download AI Recall for Windows, macOS and Linux, or run it on your own server with Docker.");

const BASE = `https://download.airecall.app/v${VERSION}`;

// ai-recall-ops/infra_check.py checks that every file linked here exists.
const platforms = [
  {
    name: "Windows",
    needs: "Windows 10 or later (64-bit)",
    files: [{ label: "Download for Windows", file: `airecall_${VERSION}_x64-setup.exe` }],
    steps: ["Run the installer.", "Paste in your license key, or choose to use it free.", "Look for AI Recall in your system tray."],
    // Remove once Microsoft stops showing it (it goes by how many people have downloaded the file).
    note: "Microsoft Edge may say the installer isn't commonly downloaded, because AI Recall is new. Check that the publisher is Bits and Gigs LLC, then click the arrow next to Delete and choose to keep it.",
  },
  {
    name: "macOS",
    needs: "macOS 14 or later, Apple Silicon (M1 or newer)",
    files: [{ label: "Download for Mac", file: `airecall_${VERSION}_aarch64.dmg` }],
    steps: ["Open the file and drag AI Recall to Applications.", "Open it and paste in your license key, or choose to use it free.", "Look for AI Recall in your menu bar."],
    // Remove once macOS notarization is on (MACOS_NOTARIZE=true in ai-recall).
    note: "macOS blocks AI Recall the first time you open it, because Apple hasn't finished approving our developer account. Go to System Settings → Privacy & Security, scroll down and click Open Anyway. In the next box click Open Anyway again (not Move to Trash), then enter your Mac password. You only need to do this once.",
  },
  {
    name: "Linux",
    needs: "Most 64-bit distributions",
    files: [
      { label: "Download AppImage", file: `airecall_${VERSION}_amd64.AppImage` },
      { label: "Download .deb", file: `airecall_${VERSION}_amd64.deb` },
    ],
    steps: ["Make the AppImage executable, then run it.", "Paste in your license key, or choose to use it free.", "Prefer the .deb? It needs Ubuntu 22.04 or Debian 12 or later, and you install updates yourself."],
  },
];

const rows = [
  ["Where your memory lives", "On this computer", "On a server you run"],
  ["When AI apps can reach it", "While this computer is on and the app is running", "Whenever the server is running"],
  ["What you need", "A Windows, Mac or Linux computer", "A Linux server with Docker, a domain name, and ports 80 and 443 open"],
  ["Connecting a new AI app", "You click Allow on your computer. With the free option, coding apps on your computer connect without asking", "The app needs your MCP URL, which works like a password"],
  ["Updates", "Automatic, except the Linux .deb", "One Docker command"],
  ["Price", "Free with coding apps such as Claude Code and VS Code, or through your own relay. A subscription for ChatGPT, Claude and Gemini", "Subscription"],
];

export default function Download() {
  return (
    <>
      <section className="band">
        <div className="wrap">
          <PageHead title="Download AI Recall">
            {COMING_SOON
              ? "Downloads open at launch. Here's what you'll need."
              : <>You&apos;ll need the license key from your <Link href="/pricing">free trial</Link>, or you can <Link href="/pricing#free">use it free</Link> with coding apps on the same computer. <Link href="/pricing#choose">Not sure which one you need?</Link> Version {VERSION}, and <Link href="/changelog">what&apos;s new in it</Link>.</>}
          </PageHead>
          <p className="callout phone-only" style={{ marginBottom: 24 }}>
            <b>On your phone?</b> AI Recall runs on a computer. Open this page there to install it.
          </p>
          <div className="grid3">
            {platforms.map((p) => (
              <div className="card" key={p.name}>
                <h2>{p.name}</h2>
                <p className="small">{p.needs}</p>
                <ol>{p.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                {p.note && <div className="callout small"><p><b>You may see a warning the first time.</b> {p.note}</p></div>}
                <div className="push stack">
                  {COMING_SOON
                    ? <button type="button" className="btn btn--secondary btn--wide" disabled>Coming soon</button>
                    : p.files.map((f, i) => (
                        <a key={f.file} className={`btn btn--wide ${i === 0 ? "btn--primary" : "btn--secondary"}`} href={`${BASE}/${f.file}`}>{f.label}</a>
                      ))}
                </div>
              </div>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 24 }}>
            Installed it? <Link href="/setup">Connect your AI apps</Link>. Something not working? <Link href="/support">Get help</Link>.
          </p>
        </div>
      </section>

      <section className="band" id="compare">
        <div className="wrap stack stack--lg">
          <div className="sec-head" style={{ margin: 0 }}>
            <h2>Advanced: run it on your own server</h2>
            <p className="muted">
              Most people want the desktop app. If you&apos;re comfortable with Docker and want your memory
              available around the clock, run the server version instead.
            </p>
          </div>
          <div className="scroll">
            <table className="stacks">
              <thead><tr><td /><th scope="col">Desktop app</th><th scope="col">Server version</th></tr></thead>
              <tbody>
                {rows.map(([label, desktop, server]) => (
                  <tr key={label}><th scope="row">{label}</th><td data-label="Desktop app">{desktop}</td><td data-label="Server version">{server}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="btns"><Link className="btn btn--secondary" href="/docs/docker-setup">Read the server setup guide</Link></div>
        </div>
      </section>
    </>
  );
}
