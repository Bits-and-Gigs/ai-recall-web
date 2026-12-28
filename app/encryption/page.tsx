import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/meta";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata = pageMeta("/encryption", "How AI Recall keeps your memories private", "Connections to your computer are end-to-end encrypted. How that works, how to check it yourself, and what it doesn't cover.");

// A.J. approved this wording. It makes promises: don't reword it in passing.
export default function Encryption() {
  return (
    <section className="band">
      <div className="wrap wrap--text doc">
        <PageHead title="How AI Recall keeps your memories private">
          ChatGPT, Claude and Gemini run in the cloud, so they need a way to reach the memories on your computer. That
          way is our relay. It passes connections along, but it can&apos;t read them.
        </PageHead>

        <h2 style={{ margin: 0 }}>How it works</h2>
        <ul>
          <li>Your computer makes its own encryption key. The key never leaves it, and we never get a copy.</li>
          <li>Your AI app encrypts what it sends, and only your computer can open it. The answers go back the same way.</li>
          <li>Our relay sees which address a connection is for, when it&apos;s made and how much data it carries. It can&apos;t see what&apos;s inside.</li>
        </ul>
        <p>You don&apos;t have to set anything up. This is always on when you use a subscription with the desktop app.</p>

        <h2>Check it yourself</h2>
        <p><b>Compare the key.</b> In AI Recall, open Settings and find <em>End-to-end encryption</em>, then <em>Check it yourself</em>. It shows the fingerprint of your computer&apos;s key. Then open your MCP URL in Chrome or Edge and look at the certificate, as Settings explains. If the two match, your browser is talking directly to your computer. You can do this from another computer or network too.</p>
        <p><b>Look at the public lists.</b> Every certificate that browsers and AI apps accept is listed publicly. Look up your address, without its first part, on a site such as <a href="https://sslmate.com/certspotter/">Cert Spotter</a> or <a href="https://crt.sh">crt.sh</a>. Every certificate for it should have the same key. A second key would mean that someone else has a certificate for your address. We check these lists ourselves for every customer, normally several times a day.</p>
        <p><b>For technical people: put a proxy in between.</b> Send your own connection through a tool that inspects traffic, such as mitmproxy. Your browser warns you, because the proxy can&apos;t show your computer&apos;s certificate.</p>

        <h2>What this doesn&apos;t cover</h2>
        <ul>
          <li><b>Your AI app sees what it uses.</b> When ChatGPT looks up a memory, OpenAI sees that memory. The same goes for every AI app.</li>
          <li><b>Your computer.</b> Your memories aren&apos;t encrypted on your own disk. Turn on your computer&apos;s disk encryption, and keep your MCP URL private.</li>
          <li><b>Trust in us.</b> We own the domain your address is on, so in theory we could get a second certificate for it. We couldn&apos;t hide that: it would show up in the public lists above.</li>
          <li><b>Trust in our app.</b> You&apos;re relying on us to build AI Recall and its updates honestly. We sign the updates, and you can turn off automatic ones in Settings.</li>
          <li><b>The free option and the server version.</b> With those, AI apps connect directly to your computer or server, and nothing passes through our relay.</li>
        </ul>
        <p>Questions, or found a problem? Write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
      </div>
    </section>
  );
}
