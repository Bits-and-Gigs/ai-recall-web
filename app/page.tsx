import BuyButton from "@/components/BuyButton";

const features = [
  {
    title: "Semantic search",
    description:
      "Finds relevant memories even when you don't use the exact words. Powered by a local embedding model — no cloud AI needed.",
  },
  {
    title: "Fully local",
    description:
      "Your thoughts are stored in a SQLite database on your own machine. They never leave unless you choose to share them.",
  },
  {
    title: "Works with any MCP client",
    description:
      "Connects to Claude Desktop, Claude.ai, and any other tool that supports the Model Context Protocol.",
  },
  {
    title: "Desktop app",
    description:
      "Runs quietly in your system tray on Windows, macOS, and Linux. Start it once and forget about it.",
  },
  {
    title: "Self-hosted option",
    description:
      "Prefer a server? Deploy with Docker on any Linux host. One compose file, five minutes.",
  },
  {
    title: "One-time payment",
    description:
      "No subscriptions. Pay once, use forever. Updates included for the lifetime of the product.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="font-semibold text-lg tracking-tight">BrainWiz</span>
          <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
            Pricing
          </a>
        </div>
      </nav>

      <section className="px-6 py-24 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 mb-6">
            Give your AI assistant
            <br />a long-term memory
          </h1>
          <p className="text-xl text-gray-500 mb-10 leading-relaxed">
            BrainWiz lets you capture thoughts, notes, and context so your AI
            tools can search and use them automatically. Everything stays on
            your machine.
          </p>
          <a
            href="#pricing"
            className="inline-block bg-gray-900 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-700 transition-colors"
          >
            Get BrainWiz — $50
          </a>
          <p className="text-sm text-gray-400 mt-4">One-time payment. No subscription.</p>
        </div>
      </section>

      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-12">How it works</h2>
          <ol className="space-y-8">
            {[
              {
                title: "Install and start BrainWiz",
                body: "Download the desktop app for Windows, macOS, or Linux. It sits in your system tray and runs a local MCP server.",
              },
              {
                title: "Connect your AI tool",
                body: "Add BrainWiz as an MCP server in Claude Desktop, Claude.ai, or any compatible client. Takes about 30 seconds.",
              },
              {
                title: "Capture and search",
                body: "Ask your AI to remember something and it will. Next time you need it, your AI searches your memories automatically.",
              },
            ].map((step, i) => (
              <li key={i} className="flex gap-6">
                <span className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-medium mb-1">{step.title}</h3>
                  <p className="text-gray-500">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-12">Everything you need</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title}>
                <h3 className="font-medium mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="px-6 py-16 bg-gray-50">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-2xl font-semibold mb-8">Pricing</h2>
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <div className="text-5xl font-bold mb-2">$50</div>
            <div className="text-gray-400 mb-8">one-time payment</div>
            <ul className="text-left space-y-3 mb-8 text-sm text-gray-600">
              {[
                "Desktop app for Windows, macOS, and Linux",
                "Docker image for self-hosted server deployment",
                "Unlimited memories",
                "Semantic search powered by local AI",
                "Works with Claude Desktop, Claude.ai, and more",
                "Lifetime updates",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <BuyButton />
          </div>
          <p className="text-xs text-gray-400 mt-4">
            Your license key will be emailed immediately after purchase.
            Payments processed securely by Stripe.
          </p>
        </div>
      </section>

      <footer className="border-t border-gray-100 px-6 py-8 text-center text-sm text-gray-400">
        <p>© {new Date().getFullYear()} BrainWiz. All rights reserved.</p>
      </footer>
    </main>
  );
}
