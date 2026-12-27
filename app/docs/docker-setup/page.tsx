import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";
import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("/docs/docker-setup", "Run AI Recall on your own server", "Set up the AI Recall server version with Docker: what you need, five steps, updates and fixes.");

export default function DockerSetup() {
  return (
    <section className="band">
      <div className="wrap wrap--text doc">
        <PageHead title="Run AI Recall on your own server">
          For people who are comfortable with Docker. Not sure? <Link href="/download">Get the desktop app</Link> instead.
        </PageHead>

        <h2 style={{ margin: 0 }}>What you need</h2>
        <ul>
          <li>A Linux server with <a href="https://docs.docker.com/engine/install/">Docker</a> installed</li>
          <li>A domain or subdomain that points to your server&apos;s IP address</li>
          <li>Ports 80 and 443 open in your firewall</li>
          <li>Your AI Recall license key, from a <Link href="/pricing">free trial or subscription</Link></li>
        </ul>

        <h2>1. Create a folder</h2>
        <CodeBlock label="Terminal" text="mkdir airecall && cd airecall" />

        <h2>2. Download the Compose file</h2>
        <CodeBlock label="Terminal" text="curl -O https://download.airecall.app/docker-compose.yml" />

        <h2>3. Add your license key and domain</h2>
        <p>Create a file called <code>.env</code> in the same folder, with your own values:</p>
        <CodeBlock label=".env" text={"LICENSE_KEY=your-license-key-here\nDOMAIN=airecall.example.com"} />

        <h2>4. Start it</h2>
        <CodeBlock label="Terminal" text="docker compose up -d" />
        <p>The first time, it gets a security certificate for your domain by itself. That only works once your domain points to the server and ports 80 and 443 can be reached.</p>

        <h2>5. Get your MCP URL</h2>
        <CodeBlock label="Terminal" text={'docker compose logs airecall | grep "MCP URL"'} />
        <p>Then <Link href="/setup#apps">add it to your AI apps</Link>. The server version skips the Allow step.</p>
        <div className="callout"><p><b>This URL works like a password.</b> Anyone who has it can read and change your memories. For a new one, delete the <code>server_token</code> file in the container&apos;s <code>/data</code> folder and restart.</p></div>

        <h2>See your memories</h2>
        <p>Open your MCP URL in a browser without the <code>mcp</code> at the end. You can search, add, edit and delete your memories there.</p>

        <h2>Updates</h2>
        <CodeBlock label="Terminal, in the same folder" text="docker compose pull && docker compose up -d" />

        <h2>If something goes wrong</h2>
        <p><b>License rejected:</b> check that <code>LICENSE_KEY</code> in <code>.env</code> matches the key we emailed you exactly.</p>
        <p><b>&ldquo;The license key isn&apos;t active&rdquo;:</b> your subscription has ended or a payment failed. You can still use your memories in the browser, but AI apps can&apos;t connect until it&apos;s active again.</p>
        <p><b>Certificate fails:</b> check that your domain points to this server, ports 80 and 443 are open, and <code>DOMAIN</code> in <code>.env</code> is that same domain.</p>
        <p><b>Anything else:</b> look at the logs, or <Link href="/support">get help</Link>.</p>
        <CodeBlock label="Terminal" text={"docker compose logs -f airecall   # AI Recall\ndocker compose logs -f caddy      # certificate and web server"} />
      </div>
    </section>
  );
}
