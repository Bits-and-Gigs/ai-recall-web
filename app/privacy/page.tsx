import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { PRIVACY_DATE, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What AI Recall stores, what passes through our relay, and what we log.",
  alternates: { canonical: "/privacy" },
  robots: PRIVACY_DATE ? undefined : { index: false },
};

// The wording is A.J.'s. Don't reword it in passing: customers agree to it.
export default function Privacy() {
  return (
    <LegalPage title="AI Recall privacy policy" effective={PRIVACY_DATE}>
      <p>Your memories live on your computer or your server, and we don’t keep a copy. This page explains what we do handle, why, and for how long.</p>
      <p>Bits and Gigs LLC (“we” or “us”) makes AI Recall. This policy covers the AI Recall desktop app, the server version, our relay (relay.airecall.app and airecallrelay.com) and the airecall.app website.</p>
      <h2>The short version</h2>
      <ul>
        <li><b>Your memories:</b> stored on your machine, not on ours.</li>
        <li><b>The relay:</b> with the desktop app and a subscription, your AI apps reach your computer through our relay. The connection is encrypted from the AI app to your computer, so our relay can’t read what passes through it. If you only use AI apps that connect directly on your computer, such as Claude Code, nothing goes through the relay.</li>
        <li><b>What we keep:</b> your email address, your license key and your subscription details.</li>
        <li><b>What we don’t do:</b> we don’t sell your information, show ads or use analytics trackers, and we don’t use your memories to train AI.</li>
      </ul>
      <h2>Your memories</h2>
      <p>Your memories are stored on the machine that runs AI Recall: your own computer for the desktop app, or your server for the server version. The search that finds them runs there too.</p>
      <p>Uninstalling the desktop app leaves your memories in place, in the <code>.airecall</code> folder in your home folder, until you delete it. AI Recall doesn’t encrypt that folder, so we suggest turning on your computer’s own disk encryption. The folder also holds your license key, your settings, a list of the AI apps you’ve connected and a log file.</p>
      <p><b>Your AI apps see what they use.</b> When an AI app you’ve connected saves or looks up a memory, that text becomes part of your conversation with it. The company behind that app handles it under its own privacy policy.</p>
      <h2>What passes through our relay</h2>
      <p><b>Desktop app.</b> AI apps reach your computer through our relay. The connection is end-to-end encrypted between the AI app and your computer. The keys that unlock it are made on your computer and stay there, so our relay can’t read your requests or the answers. It can see which address a connection is for, when it’s made and how much data it carries. The company behind your AI app still sees what that app saves and looks up. <Link href="/encryption">How to check this yourself</Link>.</p>
      <p><b>Your address and certificate.</b> AI Recall gives your computer its own web address, made of random-looking letters and numbers. To encrypt connections to it, we get a certificate for that address from Google Trust Services or Let’s Encrypt. Certificates are listed publicly, as they are for every website, and that can’t be undone. The listing shows part of your address and when the certificate was made. It doesn’t show your name, email address, license key, full address or memories.</p>
      <p><b>Desktop app, only on this computer.</b> If you set AI Recall to work only on this computer, AI apps such as Claude Code connect to it directly. Nothing goes through our relay, and you don’t need to give us your email address or have a license key.</p>
      <p><b>Server version.</b> AI apps connect straight to your server, so your memories never pass through us. Your server sends the relay your license key and a random ID to check your license. It does this when it starts and once a day, or every 10 minutes while the license isn’t active.</p>
      <h2>What our relay keeps</h2>
      <p><b>License keys.</b> The relay keeps a list of active license keys, without names or email addresses. We remove your key when your subscription ends. Backups can hold it for about 5 more days.</p>
      <p><b>Addresses.</b> The relay keeps the public part of your address, its certificates, and a code made from your license key. We use this to renew and cancel certificates and to limit how many addresses one license can get. The code can’t be turned back into your key, but we can match it to your key. We delete all of this about 200 days after your last certificate.</p>
      <p><b>Usage counts.</b> With the desktop app, the relay counts connections for each license key and how much data they carried, and notes when the key was last used. With the server version, it only remembers which server is using the key, by its random ID. We use this to spot abuse, keep the service fast and allow one running copy per subscription. It’s only in the relay’s working memory, so it’s never saved to disk and it’s gone when the relay restarts.</p>
      <p><b>IP addresses.</b> Our relay doesn’t log or save IP addresses. To protect it against attacks, it counts connections and requests by IP address, in memory only, for as long as a connection is being set up or up to a minute. Our hosting provider handles them to deliver connections, as any host does.</p>
      <p><b>Requests to connect.</b> When an AI app asks to connect, your own computer handles that request. The relay doesn’t see it.</p>
      <p><b>Service logs.</b> The relay writes short logs that help us keep it running. They record:</p>
      <ul>
        <li>when we add or remove license keys, as a number only</li>
        <li>when a certificate is made, and which service made it</li>
        <li>when something goes wrong with a certificate, which can include the public part of your address</li>
        <li>when a server version starts, with a short code made from its license key</li>
      </ul>
      <p>The code can’t be turned back into your key, but we can match it to your key, for example when you ask for help. The logs don’t contain your license key, your IP address or your memories. Our hosting provider keeps them for up to 7 days.</p>
      <h2>Your email address and payments</h2>
      <p>Stripe handles payments. It collects your card and billing details, and we never see your full card number. We can see your email address, your billing details, your subscription, your payment history and limited card details, such as the last four digits. Your license key is stored with your subscription at Stripe, also after the subscription ends, so that you get the same key if you come back.</p>
      <p>The email address you type to start checkout goes to Stripe even if you don’t finish. We use it to check whether you’ve been a customer before.</p>
      <p>We use your email address to:</p>
      <ul>
        <li>send you your license key, and recognize you if you come back, so you get the same key and one free trial</li>
        <li>tell you about your subscription, including when we can’t start it because your billing address is outside the United States, and about payments, renewals and changes to our terms or this policy</li>
        <li>answer you when you write to us</li>
        <li>contact you if your license key is being misused</li>
      </ul>
      <p>We don’t send marketing emails unless you ask for them.</p>
      <p>If we give you a license key ourselves, for example to test AI Recall, we keep your email address with it at Stripe.</p>
      <h2>When you contact support</h2>
      <p>We get your email address and whatever you send us. The app’s Report a problem button starts an email with your AI Recall version, your operating system, some settings and your connection status. It leaves out your memories, license key and MCP URL, and you can read it before you send it. We only see your log file if you choose to attach it. It can contain error details, so look it over first.</p>
      <p>After a refund, we ask what we could have done better. Answering is optional. If you do, we get what you write and your email address, so we can reply.</p>
      <h2>What the app contacts by itself</h2>
      <p>Besides our relay, AI Recall contacts our download server every few hours to check for updates and announcements. If you turn off automatic updates in Settings, the desktop app still checks for updates, but only downloads one when you choose to install it. The Linux .deb package and the server version only check. These requests don’t include your memories or your license key. As with any internet request, the server that answers sees your IP address.</p>
      <h2>This website</h2>
      <p>We don’t use cookies, advertising or analytics trackers on airecall.app. Our website host processes your IP address and basic details about your browser to deliver pages, as any web host does. At checkout, it also uses your IP address to estimate which country you’re in, because we only sell in the United States. Stripe’s payment pages are run by Stripe and use its own cookies.</p>
      <p>We don’t track you across other websites or let others do it on ours, so browser signals such as Do Not Track and Global Privacy Control don’t change anything here.</p>
      <h2>Companies that help us</h2>
      <p>We share information only with companies that help us run AI Recall, and only what they need for it:</p>
      <div className="scroll">
        <table className="stacks">
          <thead><tr><th scope="col">Company</th><th scope="col">What it does for us</th><th scope="col">What it handles</th></tr></thead>
          <tbody>
            <tr><th scope="row">Stripe</th><td data-label="What it does for us">Payments and subscriptions</td><td data-label="What it handles">Email address, payment and billing details, license key</td></tr>
            <tr><th scope="row">Resend</th><td data-label="What it does for us">Sends our emails about your license key, subscription, payments and refunds, and passes on feedback you write after a refund</td><td data-label="What it handles">Email address and the email, including your license key if we’re sending it</td></tr>
            <tr><th scope="row">Zoho</th><td data-label="What it does for us">Our support mailbox</td><td data-label="What it handles">Emails you send us and our replies</td></tr>
            <tr><th scope="row">Fly.io</th><td data-label="What it does for us">Hosts the relay</td><td data-label="What it handles">Encrypted connections passing through, active license keys, the public part of your address, service logs, IP address and basic connection details</td></tr>
            <tr><th scope="row">Vercel</th><td data-label="What it does for us">Hosts this website and estimates your country at checkout</td><td data-label="What it handles">IP address and browser details, website logs, the email address you type at checkout or to ask for a refund, feedback you write after a refund, and your license key when we issue it</td></tr>
            <tr><th scope="row">Cloudflare</th><td data-label="What it does for us">Hosts downloads and updates, and our domains’ address records</td><td data-label="What it handles">IP address and basic request details, and the public part of your address</td></tr>
            <tr><th scope="row">Google Trust Services and Let’s Encrypt</th><td data-label="What it does for us">Make the certificates that encrypt your connection</td><td data-label="What it handles">The public part of your address</td></tr>
            <tr><th scope="row">GitHub</th><td data-label="What it does for us">Hosts the server version’s download</td><td data-label="What it handles">IP address and basic request details</td></tr>
          </tbody>
        </table>
      </div>
      <p>These companies may process information in the United States and other countries.</p>
      <p>We may also share information if the law requires it, to protect people or our rights, or with a company that takes over AI Recall. That company would have to follow this policy or tell you before anything changes. We don’t have your memories, so we can’t hand them to anyone.</p>
      <p>We don’t sell your information, and we don’t share it for advertising.</p>
      <h2>How long we keep things</h2>
      <div className="scroll">
        <table className="stacks">
          <thead><tr><th scope="col">What</th><th scope="col">How long</th></tr></thead>
          <tbody>
            <tr><th scope="row">Your memories</th><td data-label="How long">We don’t have them. They stay on your machine until you delete them</td></tr>
            <tr><th scope="row">License key on the relay</th><td data-label="How long">While your subscription is active, plus about 5 days in backups</td></tr>
            <tr><th scope="row">Your address and certificates on the relay</th><td data-label="How long">About 200 days after your last certificate, plus about 5 days in backups</td></tr>
            <tr><th scope="row">Public lists of certificates</th><td data-label="How long">Run by others, and permanent</td></tr>
            <tr><th scope="row">Usage counts</th><td data-label="How long">Until the relay restarts</td></tr>
            <tr><th scope="row">The server version’s random ID</th><td data-label="How long">Until the relay restarts</td></tr>
            <tr><th scope="row">Relay logs</th><td data-label="How long">Up to 7 days</td></tr>
            <tr><th scope="row">Website logs</th><td data-label="How long">Up to 30 days</td></tr>
            <tr><th scope="row">Emails we send through Resend</th><td data-label="How long">Up to 30 days</td></tr>
            <tr><th scope="row">Subscription and payment records at Stripe</th><td data-label="How long">As long as we need them for your subscription, taxes, accounting and disputes</td></tr>
            <tr><th scope="row">Support emails</th><td data-label="How long">As long as we need them to help you, or until you ask us to delete them</td></tr>
            <tr><th scope="row">Email addresses for license keys we give out ourselves</th><td data-label="How long">While the key works, or until you ask us to delete it</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Your choices</h2>
      <p>Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> from the address you signed up with to:</p>
      <ul>
        <li>get a copy of the information we have about you</li>
        <li>correct it</li>
        <li>have it deleted</li>
      </ul>
      <p>We’ll answer within 30 days, wherever you live. We may ask you to confirm that the email address is yours. We may need to keep some records, such as payments, for taxes or legal reasons. If you ask us to delete your details while you have a subscription, we’ll need to end it first.</p>
      <p>To see, change or delete your memories, use AI Recall itself, since we don’t have them.</p>
      <h2>Security</h2>
      <p>Connections to our website are encrypted, and connections through our relay are end-to-end encrypted. We limit who can reach our systems, and we store as little as we can. No system is perfectly secure, so keep your license key private. With the server version, keep your MCP URL private too. If a security problem affects your information, we’ll tell you as the law requires.</p>
      <h2>Children</h2>
      <p>AI Recall is for adults aged 18 and over. We don’t knowingly collect information from children. If you think a child has given us information, email us and we’ll delete it.</p>
      <h2>Changes to this policy</h2>
      <p>If we change how we handle your information in a way that matters, we’ll email customers before the change applies. We’ll always show the current policy on this page, with the date it took effect.</p>
      <h2>Contact</h2>
      <p>Bits and Gigs LLC<br />101 Green Lake Dr NE, Milledgeville, GA 31061<br /><a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
    </LegalPage>
  );
}
