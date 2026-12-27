import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { SUPPORT_EMAIL, TERMS_DATE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The agreement between you and Bits and Gigs LLC when you buy or use AI Recall.",
  alternates: { canonical: "/terms" },
  robots: TERMS_DATE ? undefined : { index: false },
};

// The wording is A.J.'s. Don't reword it in passing: customers agree to it.
export default function Terms() {
  return (
    <LegalPage title="AI Recall terms of service" effective={TERMS_DATE}>
      <p>These terms are an agreement between you and Bits and Gigs LLC, a Georgia limited liability company (“we” or “us”). They cover the AI Recall desktop app, the AI Recall server version, our relay and the airecall.app website. By buying, installing or using AI Recall, you agree to them. If you don’t agree, please don’t use AI Recall.</p>
      <h2>The short version</h2>
      <ul>
        <li><b>Price:</b> the desktop app is free with coding apps that run on your computer, such as Claude Code, Codex and VS Code, or with any AI app through a relay you run yourself. To use our relay, which ChatGPT, Claude and Gemini need even in their desktop apps, or the server version, it’s $10 a month or $96 a year after a 7-day free trial. That renews automatically until you cancel.</li>
        <li><b>Cancelling:</b> you can cancel online at any time, and get a full refund within 30 days of your first payment.</li>
        <li><b>Who </b><b>a subscription</b><b> covers:</b> one person, for both personal use and work, with one running copy.</li>
        <li><b>Your memories:</b> they’re yours, and they stay on your computer or server. If you cancel, you can still use them in AI Recall, and the desktop app still works for free as described above.</li>
        <li><b>AI makes mistakes:</b> check anything important, and keep a backup.</li>
      </ul>
      <p>This summary is here to help. The full terms below are what apply.</p>
      <h2>1. Who can use AI Recall</h2>
      <p>You need to be at least 18 years old and able to enter into a contract. We currently sell AI Recall only to people in the United States. You can’t use AI Recall if sanctions or export laws bar us from providing it to you.</p>
      <h2>2. Free use, your free trial, price and renewals</h2>
      <p><b>Free use.</b> You can use the desktop app without a subscription or a license key from us, for personal use and for work. It works with AI apps that connect to it directly on your computer, which are mostly coding apps such as Claude Code, Codex and VS Code. It doesn’t work this way with ChatGPT, Claude or Gemini, even in their desktop apps, because those connect from the cloud. You can use any compatible AI app for free through a relay that you run yourself. We don’t charge for this. You need a subscription to use our relay or the server version, and the rest of this section is about that.</p>
      <p><b>Free trial.</b> New customers get 7 days free, once per customer. You need a card to start. When the trial ends, we charge your card for your first month or year unless you’ve cancelled. The email with your license key tells you the date.</p>
      <p><b>Price and automatic renewal.</b> AI Recall costs $10 a month or $96 a year, plus any sales tax shown at checkout. Your subscription renews automatically at the end of each month or year, and we charge your card each time until you cancel.</p>
      <p><b>Yearly plans.</b> We’ll email you a reminder about 30 days before your plan renews.</p>
      <p><b>Payments.</b> Stripe handles payments for us. If a payment fails, we may try your card again, and your AI apps keep working in the meantime. If it still doesn’t go through, your AI apps can’t connect through our relay or the server version anymore, and your subscription can end.</p>
      <p><b>Price changes.</b> If we change the price of your plan, we’ll email you between 14 and 30 days before the new price applies to you. It only applies from your next renewal, so you can cancel first.</p>
      <h2>3. Cancelling</h2>
      <p>You can cancel at any time, without giving a reason. Open Manage subscription on our website, or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
      <ul>
        <li><b>During the free trial:</b> you pay nothing, and AI Recall works with your AI apps until the trial ends.</li>
        <li><b>After that:</b> everything keeps working until the end of the month or year you’ve paid for. Then your subscription ends and we don’t charge you again.</li>
      </ul>
      <p>Uninstalling AI Recall doesn’t cancel your subscription.</p>
      <h2>4. What you keep after your subscription ends</h2>
      <p><b>Your memories stay yours.</b> They stay on your computer or server. We don’t delete them or lock you out of them.</p>
      <p><b>You can keep using them in AI Recall.</b> You can still open, search, add, edit and delete your memories in the desktop app, or in the browser page of the server version. This works in version 0.1.2 and later. For the server version, it works on a server where AI Recall was already set up with your license key.</p>
      <p><b>What stops is the connection </b><b>you subscribed to</b><b>.</b> Without a subscription, AI apps can’t look up or save memories through our relay or the server version. You can still use the desktop app for free, as section 2 describes.</p>
      <p><b>You can come back.</b> Subscribe again with the same email address and you get the same license key back. The free trial is once per customer, so you pay from the first day.</p>
      <h2>5. Refunds</h2>
      <p>If you ask within 30 days of your first payment, we’ll refund that payment in full. Use <Link href="/refund">airecall.app/refund</Link>, or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> from the address you signed up with. This is once per customer, and your subscription ends when we refund you.</p>
      <p>We don’t have to refund other payments, such as renewals or partly used months and years, unless the law requires it or these terms say we will. But if something went wrong or a renewal caught you by surprise, please ask. We may choose to refund all or part of a payment, case by case. Doing that once doesn’t mean we have to do it again.</p>
      <h2>6. Who your subscription covers</h2>
      <p><b>One person.</b> Each subscription is for one person. You can use the same one for everything: your personal life, freelance work and your job, even if your employer pays you back. If you use it for an employer, check that they’re OK with it.</p>
      <p><b>No sharing.</b> You can’t share a subscription between people. Each person needs their own, including when a company pays for them.</p>
      <p><b>Shared computers.</b> You can use AI Recall on a computer you share, such as a family computer. Your subscription still covers only you, so don’t set it up for a group to use, such as on a computer that many people log in to. Other people who use the same computer may be able to open your memories.</p>
      <p><b>One running copy.</b> You can run either the desktop app on one computer or the server version on one server. You can move it to another machine whenever you like, and connect as many of your own AI apps to it as you want.</p>
      <p><b>Your license key.</b> Keep it private. If someone else gets it, email us and we’ll replace it.</p>
      <h2>7. Using the software</h2>
      <p>We give you a personal right to install and use AI Recall under these terms, with a subscription or for free as section 2 describes. You can’t transfer it to someone else. After your subscription ends, you can keep using AI Recall as section 4 describes.</p>
      <p>We own AI Recall, including its name and logo. Unless the law gives you the right to, you can’t:</p>
      <ul>
        <li>sell, rent, lend or share AI Recall or your license key</li>
        <li>copy AI Recall, except to install it, move it or back it up</li>
        <li>take it apart to find its source code, or make a changed version of it</li>
        <li>get around the license check or the limits of our relay or the server version (using the desktop app for free, as section 2 describes, is fine)</li>
      </ul>
      <p><b>Open-source parts.</b> AI Recall includes software made by others under open-source licenses. Those licenses apply to those parts, and nothing here limits the rights they give you.</p>
      <p><b>The relay’s code.</b> We publish the code of our relay so that anyone can check what it does. Any right to copy or reuse that code comes from the license published with it, not from these terms.</p>
      <h2>8. Fair use of our service</h2>
      <p>With the desktop app and a subscription, your AI apps reach your computer through our relay. To keep it working well for everyone, we set reasonable limits, such as how many requests you can send in a minute and how big they can be. These limits may change.</p>
      <p>Don’t use AI Recall to break the law, to harm others, or to attack, overload or get into systems that aren’t yours. That includes ours.</p>
      <h2>9. Your memories</h2>
      <p><b>You own them.</b> We claim no rights over what you save. If you use our relay, you allow us to pass your requests through it, only to deliver them. Our <Link href="/privacy">privacy policy</Link> explains how that works.</p>
      <p><b>You choose what goes in.</b> Only save things you have the right to save. AI Recall isn’t a password manager, so please don’t use it for passwords, card numbers or other secrets.</p>
      <p><b>Backups are up to you.</b> We have no copy of your memories, so we can’t restore them if your computer fails or they’re deleted. Our website explains how to back them up.</p>
      <h2>10. AI apps and other companies</h2>
      <p><b>They’re separate from us.</b> AI Recall works with AI apps made by other companies. You need your own account with them, and their terms, prices and privacy policies apply. They don’t sponsor or endorse AI Recall. They can change or drop the features AI Recall depends on, so we can’t promise that it will always work with a particular app.</p>
      <p><b>What a connected app can do.</b> With the desktop app, an AI app you allow can search, read, add, change and delete your memories until you remove it in AI Recall. If you use the desktop app with AI apps on the same computer, or have done so before (unless you turn that off in Settings), any app on that computer can do the same without asking you first. With the server version, anyone who has your private MCP URL can do the same and open your AI Recall page, so treat that URL like a password. To cut off access, replace the URL.</p>
      <p><b>AI makes mistakes.</b> An AI app may save something wrong, miss something, or change or delete a memory you wanted to keep. Look over what it saves, and check anything important yourself. Don’t rely on AI Recall alone for medical, legal, financial or safety decisions.</p>
      <h2>11. Updates, availability and support</h2>
      <p><b>Updates.</b> The desktop app installs updates by itself unless you turn that off in Settings. Some versions, such as the Linux .deb package and the server version, need you to update them. We may stop supporting old versions, so you may need to update to stay connected.</p>
      <p><b>Availability.</b> Your AI apps can only reach your memories while AI Recall is running on a machine that’s switched on and online. We work to keep our service running, but we can’t promise that it will never be interrupted.</p>
      <p><b>Support.</b> Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> and we’ll do our best to help. If you use AI Recall for free, we may not be able to answer every question, and we can’t help you run your own relay.</p>
      <p><b>If we stop offering AI Recall.</b> If you have a subscription, we’ll email you at least 30 days before, and refund the unused part of anything you’ve paid in advance. Your memories stay on your machine.</p>
      <h2>12. If we suspend or end your subscription</h2>
      <p>We may suspend or end your subscription if you seriously or repeatedly break these terms, don’t pay, or use AI Recall in a way that puts our service or other people at risk. We’ll email you the reason. When we reasonably can, we’ll do that first and give you a chance to fix it.</p>
      <p>If we end your subscription for any other reason, we’ll refund the unused part of what you’ve paid. Section 4 still applies to your memories either way.</p>
      <h2>13. No warranties</h2>
      <p>We want AI Recall to work well for you, but we can’t promise it will be free of errors or fit every need. In legal terms:</p>
      <p><b>TO THE EXTENT THE LAW ALLOWS, AI RECALL IS PROVIDED “AS IS” AND “AS AVAILABLE”, WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED. THIS INCLUDES ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT.</b></p>
      <p>Some places don’t allow some of these exclusions, so they may not all apply to you.</p>
      <h2>14. Limits on what we owe you</h2>
      <p><b>TO THE EXTENT THE LAW ALLOWS, WE AREN’T LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR FOR LOST PROFITS, LOST DATA OR LOST MEMORIES. THE MOST WE’LL OWE YOU FOR ALL CLAIMS ABOUT AI RECALL IS WHAT YOU PAID US FOR IT IN THE 12 MONTHS BEFORE THE CLAIM, OR $100, WHICHEVER IS MORE.</b></p>
      <p>This doesn’t limit anything that the law says can’t be limited, and it doesn’t affect the refunds these terms promise. Some places don’t allow some of these limits, so they may not all apply to you.</p>
      <h2>15. If we disagree</h2>
      <p><b>Talk to us first.</b> Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> and tell us what’s wrong. If we have a complaint about you, we’ll email you too. Each of us will give the other 30 days to sort it out before going to court.</p>
      <p><b>Law and courts.</b> The laws of the State of Georgia apply to these terms, and court cases go to the state or federal courts there. Either of us can use a small claims court that can hear the case, including one where you live.</p>
      <p><b>Your local rights.</b> If the consumer laws where you live give you rights that a contract can’t take away, you keep them.</p>
      <h2>16. Changes to these terms</h2>
      <p>We may update these terms, for example when AI Recall or the law changes. If a change matters to your rights or what you pay, we’ll email you at least 30 days before it applies. Section 2 covers price changes. If you don’t agree with a change, you can cancel before it applies. For small changes, such as clearer wording, we’ll update this page and its date. If you use AI Recall for free, we don’t have your email address, so check this page for changes.</p>
      <h2>17. The rest</h2>
      <ul>
        <li>These terms are the whole agreement between us about AI Recall.</li>
        <li>If a court finds that part of them can’t be enforced, the rest still applies.</li>
        <li>If we don’t enforce something right away, we can still do so later.</li>
        <li>You can’t pass this agreement to someone else. We can pass it to a company that takes over AI Recall, as long as it keeps to these terms, and we’ll tell you.</li>
        <li>If you send us ideas or feedback, we can use them without owing you anything.</li>
      </ul>
      <h2>18. Contact</h2>
      <p>Bits and Gigs LLC<br />101 Green Lake Dr NE, Milledgeville, GA 31061<br /><a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
    </LegalPage>
  );
}
