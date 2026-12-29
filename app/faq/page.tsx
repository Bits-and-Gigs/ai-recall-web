import Link from "next/link";
import type { ReactNode } from "react";
import Cancel from "@/components/Cancel";
import PageHead from "@/components/PageHead";
import { APPS } from "@/lib/apps";
import { pageMeta } from "@/lib/meta";
import { PRICE, SUPPORT_EMAIL } from "@/lib/site";

export const metadata = pageMeta(
  "/faq",
  "How AI Recall works: questions and answers",
  "How AI Recall works, where your memories are stored, what it costs and which AI apps it works with.",
  true,
);

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
const working = APPS.filter((a) => a.level === "works").map((a) => a.name).join(", ");

const groups: [string, [string, ReactNode][]][] = [
  ["The basics", [
    ["What is AI Recall?", <p key="a">A memory for your AI assistant that lasts between conversations. Your assistant saves what&apos;s worth keeping and can look it up again in any later chat.</p>],
    ["Claude and ChatGPT already remember things. Why use this?", <p key="a">Their memory stays with that company and works in that one app. AI Recall keeps your memory on your own computer and shares it with every AI app you connect.</p>],
    ["Which AI apps does it work with?", <p key="a">Apps that let you add an MCP server or custom connector. MCP is the open standard many AI apps use to plug in tools. Tested on the current version so far: {working}. <Link href="/compatibility">See which ones work free, and which need a subscription</Link>.</p>],
    ["Does it save everything I say?", <p key="a">No. Your AI app saves things that last, like preferences, decisions and facts about you, following a short note you give it during setup. The note tells it to leave out passwords and one-off details. AI apps can get that wrong, so you can see, edit or delete everything in AI Recall.</p>],
    ["Do I need to tell my assistant how to use it?", <p key="a">The setup prompt does that for you: it asks your AI app to keep a short note about when to look things up and what to save. <Link href="/setup">See the note</Link>.</p>],
  ]],
  ["Setup and devices", [
    ["Do I need to be technical?", <p key="a">Not for the desktop app. You install it, paste in your license key (or choose to use it free), copy a prompt into your AI app and, for apps like ChatGPT and Claude, click Allow. The server version is for people who are comfortable with Docker.</p>],
    ["Should I get the desktop app or the server version?", <p key="a">Most people should get the desktop app. Choose the server version if you want your memory available around the clock and already run a server. The subscription costs the same for both. <Link href="/pricing#choose">See which one you need</Link>, or <Link href="/download#compare">compare them in detail</Link>.</p>],
    ["Which computers does the desktop app run on?", <p key="a">Windows 10 or later (64-bit), macOS 14 or later on Apple Silicon, and most 64-bit Linux distributions.</p>],
    ["Does my computer need to stay on?", <p key="a">With the desktop app, yes. Your AI apps reach your memory through it, so it has to be running. It starts when you sign in, and closing the window leaves it running in the background.</p>],
    ["What happens when my computer is off?", <p key="a">Your AI apps still work, but they can&apos;t look up or save memories until your computer is on and AI Recall is running again.</p>],
    ["Does it work on my phone?", <p key="a">AI Recall runs on a computer or server, not on a phone. Anthropic says connectors you add to your account also work in Claude&apos;s phone apps, but we haven&apos;t tested that yet.</p>],
    ["What if someone gets my MCP URL?", <>
      <p>With a subscription and the desktop app, they still can&apos;t read anything unless you click Allow on your computer. If you use it free on one computer, the URL only works on that computer. To stop them asking, open Settings and choose Change my MCP URL. It&apos;s free, and your license and memories stay the same.</p>
      <p>With the server version, the URL works like a password. Delete the <code>server_token</code> file in the data folder and restart the server to get a new one.</p>
    </>],
  ]],
  ["Your memories", [
    ["Where are my memories stored?", <p key="a">On the machine that runs AI Recall. The desktop app keeps them in a folder called <code>.airecall</code> in your home folder. The server version keeps them on your server.</p>],
    ["Can you see my memories?", <p key="a">No. They&apos;re stored on your computer or server, not ours. With the desktop app and a subscription, cloud AI apps connect through our relay, but the connection is end-to-end encrypted and only your computer has the key. With the server version, nothing passes through us at all. The company behind your AI app does see the memories that app looks up. <Link href="/encryption">How to check this yourself</Link>.</p>],
    ["Can the company behind my AI app see them?", <p key="a">It sees the ones your assistant looks up or saves, because they become part of that chat. It can&apos;t see the rest.</p>],
    ["Can I see, edit or delete what's been saved?", <p key="a">Yes, all of it, in the AI Recall app. You can also ask your assistant to update or forget something.</p>],
    ["Does AI Recall use up my AI plan?", <p key="a">Some of it. Your AI app has to read a memory to use it, and that counts toward your plan&apos;s limits. It&apos;s most noticeable in short chats. You can turn it down in Settings, but then your AI knows a bit less about you. <Link href="/usage">How to find a balance</Link></p>],
    ["How many memories can it hold?", <p key="a">There&apos;s no set limit. In our test on a Windows PC, looking through 10,000 memories took about a twentieth of a second, and 100,000 took under a second.</p>],
    ["How do I back them up?", <p key="a">In AI Recall, open Settings and click Export. It saves all your memories in one file. To put them back, click Import and choose that file. Keep it somewhere private, because anyone who opens it can read your memories.</p>],
    ["What can I do with an exported file?", <>
      <p>Export works for everyone: free, subscribed or cancelled. You can use the file to:</p>
      <ul>
        <li>put your memories back, or add them to AI Recall on another computer or in the server version</li>
        <li>read them yourself: it&apos;s a plain text file (JSON) that opens in any text editor</li>
        <li>give them to an AI app that isn&apos;t connected, by attaching the file to a chat or pasting from it. The company behind that app then sees all of it, and it&apos;s up to the app what it remembers.</li>
      </ul>
      <p>What it doesn&apos;t do:</p>
      <ul>
        <li><b>Stay up to date.</b> It&apos;s a copy from the moment you export. Later changes aren&apos;t in it, so export again now and then.</li>
        <li><b>Keep two computers in step.</b> Import only adds memories you don&apos;t have yet. It never changes or deletes any, and one you deleted since comes back.</li>
        <li><b>Load straight into other memory apps.</b> The format is our own. It&apos;s simple, so someone technical can convert it.</li>
        <li><b>Protect itself.</b> The file isn&apos;t encrypted, so keep it somewhere private.</li>
        <li><b>Include your setup.</b> Your license key, settings and connected apps aren&apos;t in it.</li>
      </ul>
    </>],
    ["How do I move to a new computer?", <p key="a">Click Export in Settings, install AI Recall on the new computer, and import the file there. With a subscription, enter your license key on the new computer too. It works on one computer at a time. Then connect your AI apps again with the new setup prompt.</p>],
    ["What happens if I uninstall?", <p key="a">Your memories stay on your computer, so you can&apos;t lose them by accident. To remove them too, delete the <code>.airecall</code> folder in your home folder.</p>],
  ]],
  ["Buying and updates", [
    ["Is there a free version?", <>
      <p>Yes. The desktop app is free with coding apps that run on your computer, such as Claude Code, Codex and VS Code. <Link href="/compatibility">See which apps work free</Link>. Choose &ldquo;Use it free on this computer&rdquo; when it asks for a license key. You don&apos;t need an account or a card, and you can use it for work.</p>
      <p>ChatGPT, Claude and Gemini need a subscription, even if you use their desktop apps. They run in the cloud, so they need a relay to reach your computer. The subscription pays for the one we run.</p>
    </>],
    ["What's the catch with the free version?", <p key="a">There isn&apos;t one: it doesn&apos;t expire, and it has no limit on memories. We can&apos;t promise help by email for it, and any app on your computer can use your memories without asking you first. With a subscription, you approve each app that connects through our relay.</p>],
    ["Can I switch between free and paid?", <>
      <p>Yes, and your memories stay where they are. When you subscribe, choose Relay in Settings and enter your license key. AI apps you set up for free keep working, and apps on this computer can still connect that way without asking you. You can turn that off in Settings.</p>
      <p>When you go back to free, AI apps on the web and on other computers stop. So do apps on this computer that you set up with a subscription, until you paste the setup prompt into them again.</p>
    </>],
    ["How much does the subscription cost?", <p key="a">{PRICE.monthly} a month, or {PRICE.annual} a year, which works out to {PRICE.annualPerMonth} a month. The first {PRICE.trialDays} days are free. Starting the trial takes a card, and you won&apos;t be charged if you cancel before it ends.</p>],
    ["What does my subscription cover?", <p key="a">One person, with one running copy: either the desktop app or the server version. You can move it to another computer whenever you like, and connect as many AI apps as you want.</p>],
    ["Can I get a refund, or cancel?", <p key="a">Yes to both. <Cancel /> Everything keeps working until the end of the period you&apos;ve paid for. For a full refund, use the <Link href="/refund">refund page</Link> within 30 days of your first payment. Refunds are once per customer.</p>],
    ["What happens to my memories if I cancel?", <p key="a">You keep them. Once your subscription ends, you can still open, search, add, edit and delete them in AI Recall. The connection to your AI apps through our relay or the server version stops. AI apps you set up in Local mode keep working, because <Link href="/compatibility">coding apps on your computer are free</Link>. To use the others on your computer that way too, choose free use when AI Recall says your subscription isn&apos;t active, then paste the setup prompt into them again.</p>],
    ["Can I come back after cancelling?", <p key="a">Yes. Check out again with the same email address, and you get the same license key back. AI Recall then works with your AI apps again by itself, without setting them up again. If you switched to free use in between, choose Relay in Settings first. The free trial is once per customer, so you pay from the first day.</p>],
    ["Can I use it for work?", <p key="a">Yes. You can use the same subscription for everything: your personal life, freelance work and your job. Each subscription is for one person. If you&apos;re using it for an employer, check that they&apos;re OK with it.</p>],
    ["Is there a plan for teams or companies?", <p key="a">Not yet, but a company can pay for a separate subscription for each person.</p>],
    ["How do updates work?", <p key="a">The desktop app updates itself, and you can turn that off in Settings. The Linux .deb package is the exception: you install new versions yourself. The server version updates with one Docker command.</p>],
    ["How do I get help?", <p key="a">Start with the <Link href="/support">support page</Link>, or email {mail}.</p>],
  ]],
];

export default function Faq() {
  return (
    <section className="band">
      <div className="wrap wrap--text">
        <PageHead title="Questions and answers" />
        {groups.map(([name, items]) => (
          <div className="faq-group" key={name}>
            <h2>{name}</h2>
            {items.map(([q, a]) => (
              <details className="faq" key={q}>
                <summary>{q}</summary>
                <div>{a}</div>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
