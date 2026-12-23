import Link from "next/link";
const VERSION = "0.1.0";
const BASE = `https://download.airecall.app/v${VERSION}`;

const platforms = [
  {
    name: "Windows",
    icon: "🪟",
    description: "Windows 10 or later (64-bit)",
    downloads: [{ label: "Download .exe", filename: `airecall_${VERSION}_x64-setup.exe` }],
    instructions: [
      "Download and run the installer",
      "Enter your license key when prompted",
      "AI Recall will appear in your system tray",
    ],
  },
  {
    name: "macOS",
    icon: "🍎",
    description: "macOS 14 or later (Apple Silicon)",
    downloads: [{ label: "Download .dmg", filename: `airecall_${VERSION}_aarch64.dmg` }],
    instructions: [
      "Download and open the DMG file",
      "Drag AI Recall to your Applications folder",
      "Open AI Recall and enter your license key",
    ],
    // Remove once macOS notarization is on (MACOS_NOTARIZE=true in ai-recall).
    note: {
      title: "One extra step on first launch",
      body: "Apple's notarization of AI Recall is still pending. The app is signed by us, but macOS blocks it the first time you open it. Go to System Settings → Privacy & Security, scroll down and click Open Anyway. You only need to do this once.",
    },
  },
  {
    name: "Linux",
    icon: "🐧",
    description: "Most 64-bit distributions",
    downloads: [
      { label: "Download AppImage", filename: `airecall_${VERSION}_amd64.AppImage` },
      { label: ".deb package (no auto-updates)", filename: `airecall_${VERSION}_amd64.deb`, secondary: true },
    ],
    instructions: [
      "Download the AppImage",
      `Make it executable: chmod +x airecall_${VERSION}_amd64.AppImage`,
      "Run it and enter your license key",
      "Prefer a package? The .deb works on Ubuntu 22.04+ and Debian 12+, but you install new versions yourself",
    ],
  },
];

export default function Download() {
  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-semibold text-lg tracking-tight">AI Recall</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Download AI Recall</h1>
          <p className="text-gray-500 text-lg">
            Version {VERSION} · Updates install automatically ·{" "}
            <Link href="/changelog" className="underline hover:no-underline">What&apos;s new</Link>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {platforms.map((p) => (
            <div key={p.name} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col">
              <div className="text-4xl mb-3">{p.icon}</div>
              <h2 className="text-xl font-semibold mb-1">{p.name}</h2>
              <p className="text-sm text-gray-400 mb-6">{p.description}</p>
              <ol className="text-sm text-gray-500 space-y-2 mb-8 flex-1">
                {p.instructions.map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-medium text-gray-400 shrink-0">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
              {"note" in p && p.note && (
                <div className="text-sm bg-amber-50 border border-amber-200 text-amber-900 rounded-lg p-3 mb-6">
                  <p className="font-medium mb-1">{p.note.title}</p>
                  <p>{p.note.body}</p>
                </div>
              )}
              <div className="space-y-2">
                {p.downloads.map((d) =>
                  "secondary" in d && d.secondary ? (
                    <a
                      key={d.filename}
                      href={`${BASE}/${d.filename}`}
                      className="block text-center text-sm text-gray-500 underline hover:text-gray-900"
                    >
                      {d.label}
                    </a>
                  ) : (
                    <a
                      key={d.filename}
                      href={`${BASE}/${d.filename}`}
                      className="block text-center bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
                    >
                      {d.label}
                    </a>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Prefer self-hosting?</h2>
          <p className="text-gray-500 mb-4">
            Deploy AI Recall on your own Linux server using Docker. One compose file, five minutes.
          </p>
          <a href="/docs/docker-setup" className="text-gray-900 font-medium underline hover:no-underline">
            View the Docker setup guide →
          </a>
        </div>

        <p className="text-center text-gray-500 mt-10">
          Trouble installing or using AI Recall?{" "}
          <Link href="/support" className="underline hover:no-underline">Get help or report a problem</Link>
        </p>
      </div>
    </main>
  );
}
