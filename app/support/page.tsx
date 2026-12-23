import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support · AI Recall",
  description: "Report a problem with AI Recall, find your log file, and fixes for common problems.",
};

const EMAIL = "support@airecall.app";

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
        (Mac). If you quit it, open it again. The app&apos;s setup guide should show{" "}
        <em>Relay connected</em>. Closing the window is fine; quitting isn&apos;t.
      </>
    ),
  },
  {
    q: "The app is stuck on “Starting…” or says it couldn't start",
    a: <>Quit AI Recall from its tray or menu bar icon and open it again. If it happens again, email us and attach your log file (see above).</>,
  },
  {
    q: "Connecting an AI app",
    a: (
      <>
        In AI Recall, click <em>Copy setup prompt</em> and paste it into the AI app: it sets up what it
        can and tells you the rest. Step-by-step instructions for each app are in the{" "}
        <a href="/install.md" className="underline hover:no-underline">install guide</a>.
      </>
    ),
  },
  {
    q: "The Linux AppImage doesn't open",
    a: (
      <>
        Make it executable (<code>chmod +x</code> on the file). AppImages also need FUSE 2, which newer
        Ubuntu versions don&apos;t install by default: run <code>sudo apt install libfuse2t64</code>{" "}
        (Ubuntu 24.04 and later) or <code>sudo apt install libfuse2</code> (22.04). Or use the .deb
        package from the <Link href="/download" className="underline hover:no-underline">download page</Link>.
      </>
    ),
  },
  {
    q: "macOS won't open AI Recall the first time",
    a: <>Go to System Settings → Privacy &amp; Security, scroll down and click <em>Open Anyway</em>, then confirm and enter your Mac password. You only need to do this once.</>,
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
    q: "I lost my license key",
    a: <>Search your email for “Your AI Recall license key”. Can&apos;t find it? Email us from the address you bought with.</>,
  },
  {
    q: "I shared my MCP URL by mistake",
    a: <>Nobody can use it to see your memories unless you click Allow in AI Recall. To stop others from asking, open Settings in AI Recall and choose &ldquo;Change my MCP URL&rdquo;. It&apos;s free, and your license and memories stay the same. Then add the new URL to your AI apps.</>,
  },
];

export default function Support() {
  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-semibold text-lg tracking-tight">AI Recall</Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-3">Support</h1>
        <p className="text-gray-500 text-lg mb-12">Something not working? We&apos;re here to help.</p>

        <section className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm mb-12">
          <h2 className="text-xl font-semibold mb-4">Report a problem</h2>
          <p className="text-gray-600 mb-4">
            <strong>From the app (easiest):</strong> open Settings (the gear icon) and click{" "}
            <em>Report a problem</em>, or choose <em>Report a problem…</em> from AI Recall&apos;s tray or
            menu bar icon. It starts an email with the details we need.
          </p>
          <p className="text-gray-600 mb-4">
            <strong>Or email us</strong> at{" "}
            <a href={`mailto:${EMAIL}`} className="font-medium text-gray-900 underline hover:no-underline">{EMAIL}</a>{" "}
            with:
          </p>
          <ul className="list-disc pl-6 text-gray-600 space-y-1 mb-4">
            <li>what happened, and what you expected instead</li>
            <li>the steps that make it happen, if you know them</li>
            <li>your AI Recall version (Settings shows it) and your operating system</li>
            <li>which AI app you were using, if it&apos;s about one</li>
          </ul>
          <p className="text-sm text-gray-500">
            Please don&apos;t send your license key or MCP URL: we never need them to help you.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-2">Your log file</h2>
          <p className="text-gray-600 mb-4">
            If we ask for it, attach this file to your email. It can contain error details, so look it over
            first. It never contains your license key.
          </p>
          <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
            {logLocations.map((l) => (
              <div key={l.os} className="p-4">
                <p className="text-sm font-medium text-gray-900 mb-1">{l.os}</p>
                <code className="text-sm bg-gray-100 rounded px-2 py-1 break-all">{l.path}</code>
                {l.tip && <p className="text-sm text-gray-500 mt-2">{l.tip}</p>}
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-3">
            In the app, <em>Report a problem</em> has a link that opens this folder for you.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Common problems</h2>
          <div className="space-y-6">
            {fixes.map((f) => (
              <div key={f.q}>
                <h3 className="font-medium text-gray-900 mb-1">{f.q}</h3>
                <p className="text-gray-600 [&_code]:bg-gray-100 [&_code]:rounded [&_code]:px-1 [&_code]:text-sm">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
