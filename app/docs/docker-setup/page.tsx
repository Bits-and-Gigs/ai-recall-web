import Link from "next/link";

export default function DockerSetup() {
  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-semibold text-lg tracking-tight">AI Recall</Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-3">Self-Hosted Setup</h1>
        <p className="text-gray-500 text-lg mb-12">
          Deploy AI Recall on your own server using Docker.
        </p>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Prerequisites</h2>
          <ul className="space-y-2 text-gray-600">
            {[
              "A Linux server with Docker installed",
              "A domain or subdomain pointing to your server's IP address",
              "Ports 80 and 443 open in your firewall",
              "An AI Recall license key",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-green-500 font-bold shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-10">
          {[
            {
              step: 1,
              title: "Create a working directory",
              code: "mkdir airecall && cd airecall",
            },
            {
              step: 2,
              title: "Download docker-compose.yml",
              code: "curl -O https://download.airecall.app/docker-compose.yml",
              note: "Or create it manually with nano docker-compose.yml and paste the contents from the ai-recall repo.",
            },
            {
              step: 3,
              title: "Create the .env file",
              description: "Run nano .env and fill in your values:",
              code: `LICENSE_KEY=your-license-key-here
DOMAIN=your-domain.example.com`,
              note: 'Save with Ctrl+O, Enter, Ctrl+X.',
            },
            {
              step: 4,
              title: "Start AI Recall",
              code: "docker compose up -d",
              note: "On first run, Caddy will automatically obtain a TLS certificate from Let's Encrypt. This requires ports 80 and 443 to be reachable and DNS to already point at your server.",
            },
            {
              step: 5,
              title: "Get your MCP URL",
              code: "docker compose logs airecall | grep \"MCP URL\"",
              note: 'Copy the URL and add it as an MCP server in your AI client.',
            },
          ].map(({ step, title, description, code, note }) => (
            <div key={step}>
              <div className="flex gap-4 items-start mb-3">
                <span className="flex-shrink-0 w-7 h-7 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  {step}
                </span>
                <h3 className="font-semibold text-lg pt-0.5">{title}</h3>
              </div>
              {description && <p className="text-gray-500 text-sm mb-2 ml-11">{description}</p>}
              <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm overflow-x-auto ml-11">
                <code>{code}</code>
              </pre>
              {note && <p className="text-gray-400 text-sm mt-2 ml-11">{note}</p>}
            </div>
          ))}
        </section>

        <section className="mt-16 border-t border-gray-200 pt-10">
          <h2 className="text-xl font-semibold mb-6">Configure your AI client</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-2">Claude Desktop</h3>
              <p className="text-gray-500 text-sm mb-2">Add to <code className="bg-gray-100 px-1 rounded">claude_desktop_config.json</code>:</p>
              <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm overflow-x-auto">
                <code>{`{
  "mcpServers": {
    "airecall": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://your-domain.example.com/<token>/mcp"]
    }
  }
}`}</code>
              </pre>
            </div>
            <div>
              <h3 className="font-medium mb-1">Claude.ai</h3>
              <p className="text-gray-500 text-sm">Go to Settings → Integrations → Add MCP server and paste your MCP URL.</p>
            </div>
          </div>
        </section>

        <section className="mt-12 border-t border-gray-200 pt-10">
          <h2 className="text-xl font-semibold mb-4">Updates</h2>
          <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm">
            <code>docker compose pull && docker compose up -d</code>
          </pre>
        </section>

        <section className="mt-12 border-t border-gray-200 pt-10">
          <h2 className="text-xl font-semibold mb-4">Troubleshooting</h2>
          <div className="space-y-4 text-sm text-gray-600">
            <div>
              <p className="font-medium text-gray-900">License rejected on startup</p>
              <p>Check that LICENSE_KEY in .env matches exactly what was emailed to you.</p>
            </div>
            <div>
              <p className="font-medium text-gray-900">TLS certificate fails</p>
              <p>Make sure DNS points to your server, ports 80/443 are open, and DOMAIN in .env matches the domain DNS is pointing at.</p>
            </div>
            <div>
              <p className="font-medium text-gray-900">View logs</p>
              <pre className="bg-gray-900 text-gray-100 rounded-lg p-3 mt-1 overflow-x-auto">
                <code>{`docker compose logs -f airecall   # app logs
docker compose logs -f caddy      # TLS/proxy logs`}</code>
              </pre>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
