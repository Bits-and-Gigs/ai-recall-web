const VERSION = "0.1.0";
const REPO = "Bits-and-Gigs/brainwiz";
const BASE = `https://github.com/${REPO}/releases/download/v${VERSION}`;

const platforms = [
  {
    name: "Windows",
    icon: "🪟",
    description: "Windows 10 or later (64-bit)",
    filename: `brainwiz_${VERSION}_x64-setup.exe`,
    ext: ".exe",
    instructions: [
      "Download and run the installer",
      "Enter your license key when prompted",
      "BrainWiz will appear in your system tray",
    ],
  },
  {
    name: "macOS",
    icon: "🍎",
    description: "macOS 11 or later (Intel + Apple Silicon)",
    filename: `brainwiz_${VERSION}_universal.dmg`,
    ext: ".dmg",
    instructions: [
      "Download and open the DMG file",
      "Drag BrainWiz to your Applications folder",
      "Open BrainWiz and enter your license key",
    ],
  },
  {
    name: "Linux",
    icon: "🐧",
    description: "Ubuntu 22.04+ / Debian 11+ (64-bit)",
    filename: `brainwiz_${VERSION}_amd64.deb`,
    ext: ".deb",
    instructions: [
      "Download the .deb package",
      `Run: sudo dpkg -i brainwiz_${VERSION}_amd64.deb`,
      "Launch BrainWiz from your applications menu",
    ],
  },
];

export default function Download() {
  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <a href="/" className="font-semibold text-lg tracking-tight">BrainWiz</a>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Download BrainWiz</h1>
          <p className="text-gray-500 text-lg">
            Version {VERSION} — <a href={`https://github.com/${REPO}/releases/tag/v${VERSION}`} className="underline hover:text-gray-900">release notes</a>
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
              <a
                href={`${BASE}/${p.filename}`}
                className="block text-center bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
              >
                Download {p.ext}
              </a>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Prefer self-hosting?</h2>
          <p className="text-gray-500 mb-4">
            Deploy BrainWiz on your own Linux server using Docker. One compose file, five minutes.
          </p>
          <a href="/docs/docker-setup" className="text-gray-900 font-medium underline hover:no-underline">
            View the Docker setup guide →
          </a>
        </div>
      </div>
    </main>
  );
}
