import Link from "next/link";
import Cancel from "@/components/Cancel";
import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/meta";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata = pageMeta("/support", "Support", "Report a problem with AI Recall, find your log file, and fixes for common problems.");

const logLocations = [
  { os: "Windows", path: "%USERPROFILE%\\.airecall\\airecall.log" },
  { os: "macOS", path: "~/.airecall/airecall.log", tip: "In Finder: Go → Go to Folder, then paste the path." },
  { os: "Linux", path: "~/.airecall/airecall.log" },
  { os: "Docker", path: "docker compose logs airecall", tip: "Run it in the folder with your docker-compose.yml." },
];

const fixes: { q: string; a: React.ReactNode }[] = [
  {
    q: "My AI app can't reach my memory",
    a: (
      <>
        AI Recall has to be running: look for its icon in the tray (Windows, Linux) or the menu bar
        (Mac). If you quit it, open it again. Closing the window is fine; quitting isn&apos;t.
        <br /><br />
        <b>With a subscription:</b> the setup guide should show <em>Relay connected</em> (Settings has{" "}
        <em>Show setup guide</em>). If AI Recall says your subscription isn&apos;t active, a payment may have failed.
        <br /><br />
        <b>Using it free:</b> coding apps on your computer can connect, such as Claude Code and VS Code. ChatGPT, Claude and Gemini need a subscription, even their desktop apps. <Link href="/compatibility">Check your app</Link>
        <br /><br />
        <b>Just switched between Relay and Local?</b> Apps on this computer that you set up in Relay mode need the
        setup prompt again in Local mode.
      </>
    ),
  },
  {
    q: "The app is stuck on “Starting…” or says it couldn't start",
    a: <>Quit AI Recall from its tray or menu bar icon and open it again. If it happens again, email us and attach your log file (see below).</>,
  },
  {
    q: "Connecting an AI app",
    a: (
      <>
        In AI Recall, click <em>Copy setup prompt</em> and paste it into the AI app: it sets up what it
        can and tells you the rest. Or follow the{" "}
        <Link href="/setup#apps">steps for your app</Link>.
      </>
    ),
  },
  {
    q: "The Linux AppImage doesn't open",
    a: (
      <>
        Make it executable (<code>chmod +x</code>{" "}
        on the file). AppImages also need FUSE 2, which newer
        Ubuntu versions don&apos;t install by default: run <code>sudo apt install libfuse2t64</code>{" "}
        (Ubuntu 24.04 and later) or <code>sudo apt install libfuse2</code> (22.04). Or use the .deb
        package from the <Link href="/download">download page</Link>.
      </>
    ),
  },
  {
    q: "macOS won't open AI Recall the first time",
    a: <>Go to System Settings → Privacy &amp; Security, scroll down and click <em>Open Anyway</em>. In the next box click <em>Open Anyway</em> again (not <em>Move to Trash</em>), then enter your Mac password. You only need to do this once.</>,
  },
  {
    q: "My Mac says AI Recall “was not downloaded from the App Store”",
    a: (
      <>
        Your Mac is set to allow only App Store apps. Go to System Settings → Privacy &amp; Security, scroll
        down to Security, and set <em>Allow applications from</em> to <em>App Store &amp; Known Developers</em>.
        Then open AI Recall again. If macOS still blocks it, click <em>Open Anyway</em> on the same page.
      </>
    ),
  },
  {
    q: "I want to cancel or get a refund",
    a: <><Cancel /> For a full refund within 30 days of your first payment, use the <Link href="/refund">refund page</Link>.</>,
  },
  {
    q: "I lost my license key",
    a: <>Search your email for “Your AI Recall license key”. Can&apos;t find it? Email us from the address you bought with.</>,
  },
  {
    q: "An app is listed twice in Connected apps",
    a: <>That happens when you add AI Recall to the same AI app again: the old entry stays. It does no harm, but you can remove it.
      Open Settings, then <em>Connected apps</em>, and remove the one that wasn&apos;t used lately. If you&apos;re about to reconnect
      an app anyway, remove it there first, and you won&apos;t have to work out which one is old.</>,
  },
  {
    q: "I shared my MCP URL by mistake",
    a: (
      <>
        <b>Desktop app with a subscription:</b> nobody can use it to see your memories unless you click Allow in AI Recall. To
        stop others from asking, open Settings and choose &ldquo;Change my MCP URL&rdquo;. It&apos;s free, and
        your license and memories stay the same. Then add the new URL to your AI apps.
        <br /><br />
        <b>Using it free:</b> there&apos;s nothing to do. That URL only works on your own computer.
        <br /><br />
        <b>Your own server:</b> change it now, because anyone who has the URL can read and change your
        memories. Delete the <code>server_token</code> file in the data folder, restart the server, and add
        the new URL to your AI apps.
      </>
    ),
  },
];

export default function Support() {
  return (
    <section className="band">
      <div className="wrap wrap--text doc">
        <PageHead title="Get help">Something not working? Try the common fixes below, or write to us. Have an idea instead? <a href="#feedback">Tell us</a>.</PageHead>

        <h2 style={{ margin: 0 }}>Common fixes</h2>
        <div>
          {fixes.map((f) => (
            <details className="faq" key={f.q}>
              <summary>{f.q}</summary>
              <div><p>{f.a}</p></div>
            </details>
          ))}
        </div>

        <h2>Report a problem</h2>
        <p>
          <b>From the app (easiest):</b> open Settings (the gear icon) and click <em>Report a problem</em>, or
          choose <em>Report a problem…</em>{" "}
          from AI Recall&apos;s tray or menu bar icon. It starts an email with
          the details we need.
        </p>
        <p><b>Or email us</b> at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with:</p>
        <ul>
          <li>what happened, and what you expected instead</li>
          <li>the steps that make it happen, if you know them</li>
          <li>your AI Recall version (Settings shows it) and your operating system</li>
          <li>which AI app you were using, if it&apos;s about one</li>
        </ul>
        <div className="callout"><p>Please don&apos;t send your license key or MCP URL. We never need them to help you.</p></div>

        <h2>Your log file</h2>
        <p>
          If we ask for it, attach this file to your email. It can contain error details, so look it over first.
          It never contains your license key. In the app, <em>Report a problem</em> has a link that opens this folder.
        </p>
        <div className="scroll">
          <table>
            <tbody>
              {logLocations.map((l) => (
                <tr key={l.os}>
                  <th scope="row">{l.os}</th>
                  <td><code>{l.path}</code>{l.tip && <p className="small">{l.tip}</p>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="feedback">Help us make AI Recall better</h2>
        <p>
          What&apos;s missing, confusing or annoying, in the app or on this website? What do you wish it did? Tell us
          at <a href={`mailto:${SUPPORT_EMAIL}?subject=AI%20Recall%20feedback`}>{SUPPORT_EMAIL}</a>. A sentence is
          enough, and we read every message.
        </p>
      </div>
    </section>
  );
}
