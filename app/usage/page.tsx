import Link from "next/link";
import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "/usage",
  "How AI Recall affects your AI plan's limits",
  "What AI Recall adds to the usage of your ChatGPT, Claude or Gemini plan, and how to find the balance between low usage and an AI that knows you.",
);

export default function Usage() {
  return (
    <>
      <section className="band">
        <div className="wrap wrap--text stack">
          <PageHead title="AI Recall and your AI plan's limits">
            Your AI app has to read a memory to use it, and reading counts toward your plan. The more it reads, the better
            it knows you, and the more of your plan it uses. The right balance is up to you.
          </PageHead>
          <p className="callout">
            <b>Never close to your plan&apos;s limits?</b> Then you don&apos;t need to change anything. An AI that knows about
            your allergy, your projects and how you like your answers is the reason to use AI Recall in the first place.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap wrap--text stack">
          <h2>What uses your plan</h2>
          <ul>
            <li><b>Searching and saving.</b> Your AI app looks up memories that fit what you&apos;re talking about, and saves new ones.</li>
            <li><b>Memories used in every chat.</b> The few that always matter, like an allergy, are sent along even when nobody searched for them.</li>
            <li><b>Instructions.</b> Your AI app needs a short explanation of what AI Recall can do.</li>
          </ul>
          <p className="muted">
            Memories that are only stored don&apos;t use anything. You can save as many as you like.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap wrap--text stack">
          <h2>How much is it?</h2>
          <p className="muted">
            We had the same chat of eight short messages many times, with and without AI Recall, and compared the cost:
          </p>
          <div className="scroll">
            <table>
              <thead><tr><th scope="col">The same short chat</th><th scope="col">Compared to no AI Recall</th></tr></thead>
              <tbody>
                <tr><th scope="row">With AI Recall, up to the normal limit</th><td>about 1.5 to 2.5 times</td></tr>
                <tr><th scope="row">With 30,000 characters of memories in every chat</th><td>a little over 3 times</td></tr>
              </tbody>
            </table>
          </div>
          <p className="muted">
            That sounds like a lot because a short chat uses so little to begin with. Most of what AI Recall adds comes once per
            chat, so in long chats, or when you work with files, it&apos;s a much smaller share.
          </p>
          <p className="small">
            Measured in December 2026 in Claude Code with the Sonnet model, at Anthropic&apos;s prices for developers. Every AI app counts
            usage in its own way and most don&apos;t publish the details, so your share can be different.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap wrap--text stack">
          <h2>If you do reach your limits</h2>
          <p className="muted">Start at the top. The first two barely change what your AI knows about you. The others are more of a trade-off.</p>
          <ol className="stack">
            <li><b>Shorten long memories.</b> One clear sentence often works as well as a paragraph. You can ask your AI: &ldquo;Shorten my memories that are used in every chat, without losing anything important.&rdquo;</li>
            <li><b>Check what&apos;s used in every chat.</b> In AI Recall, tick <b>Only show memories used in every chat</b>. Does one only matter sometimes, like a favorite recipe? Click <b>Edit</b> and untick <b>Use in every chat</b>. Your AI still finds it when it&apos;s relevant.</li>
            <li><b>Decide what gets added.</b> In Settings, set <b>When an AI app wants to add one</b> to <b>Ask me first</b>.</li>
            <li><b>Turn them off for one app.</b> In Settings, open <b>Connected apps</b> and untick <b>Send memories used in every chat</b>, for example for a coding tool that doesn&apos;t need to know what you eat. This needs a subscription.</li>
            <li><b>Lower the limit.</b> In Settings, choose less room under <b>Memories used in every chat</b>. Nothing is deleted.</li>
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap wrap--text stack">
          <h2>What you give up by going too low</h2>
          <p className="muted">
            A memory that isn&apos;t used in every chat only helps if your AI thinks of searching for it. Ask for a cookie recipe, and
            it may not look for allergies. So keep the ones where a miss would matter, like health, safety and accessibility,
            even if you turn the rest down.
          </p>
          <p className="muted">
            Questions? <Link href="/support">Write to us</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
