import { createHash } from "crypto";
import { dollars, type RefundState } from "@/lib/refund";
import { PORTAL_URL, PRICE, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";
import { Resend } from "resend";

function getResend() {
  if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY is not set");
  return new Resend(process.env.RESEND_API_KEY);
}

/** `trialEnd` is Stripe's timestamp (seconds), or null if there's no trial. `returning`: they have
 * this key from before. */
export async function sendLicenseEmail(
  to: string, licenseKey: string, plan: string | undefined, trialEnd: number | null,
  returning = false,
): Promise<void> {
  const price = plan === "annual" ? `${PRICE.annual} a year` : `${PRICE.monthly} a month`;
  const date = trialEnd && new Date(trialEnd * 1000).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  const cancel = PORTAL_URL
    ? `To cancel, open <a href="${PORTAL_URL}" style="color: #111;">Manage subscription</a>.`
    : `To cancel, email <a href="mailto:${SUPPORT_EMAIL}" style="color: #111;">${SUPPORT_EMAIL}</a>.`;
  // Resend returns errors instead of throwing them. Throw, so the webhook fails and Stripe tries again.
  const { error } = await getResend().emails.send({
    from: process.env.RESEND_FROM || "AI Recall <licenses@airecall.app>",
    replyTo: SUPPORT_EMAIL,
    to,
    subject: "Your AI Recall license key",   // the support and thank-you pages name it
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px; color: #111;">
        <h1 style="font-size: 24px; margin-bottom: 8px;">${returning ? "Welcome back" : date ? "Your free trial has started" : "Your subscription has started"}</h1>
        <p style="color: #555; margin-bottom: 32px;">${returning ? "Your AI Recall license key is the same as before:" : "Here&apos;s your AI Recall license key:"}</p>

        <div style="background: #f5f5f5; border-radius: 8px; padding: 20px; font-family: monospace; font-size: 16px; letter-spacing: 0.5px; word-break: break-all;">
          ${licenseKey}
        </div>

        <p style="color: #555; margin-top: 32px; line-height: 1.6;">
          ${returning ? "<strong>Still have AI Recall?</strong> Open it, and your AI apps can use your memories again within about 10 minutes. If you switched to free use, choose Relay in Settings first. <strong>On a new computer:</strong>" : "<strong>Next:</strong>"} open this email on your Windows, Mac or Linux computer and
          <a href="${SITE_URL}/download" style="color: #111;">download AI Recall</a>. Paste in the key when it asks.${returning ? "" : " Already using AI Recall free? Choose Relay in Settings, and it asks for the key."}
        </p>
        <p style="color: #555; line-height: 1.6;">
          ${date
            ? `<strong>Your trial:</strong> it&apos;s free until ${date}. Then you&apos;ll be charged ${price} until you cancel. ${cancel} If you cancel before ${date}, you pay nothing.`
            : `<strong>Your subscription:</strong> ${price} until you cancel. ${cancel}`}
          Not for you? Get a <a href="${SITE_URL}/refund" style="color: #111;">full refund</a> within 30 days of your first payment, once per customer.
        </p>
        <p style="color: #555; line-height: 1.6;">
          Keep this key private. If you run AI Recall on your own server, follow the
          <a href="${SITE_URL}/docs/docker-setup" style="color: #111;">server setup guide</a> instead.
        </p>

        <p style="color: #666; font-size: 12px; margin-top: 48px; border-top: 1px solid #eee; padding-top: 16px;">
          Questions? Reply to this email, or see <a href="${SITE_URL}/support" style="color: #666;">${SITE_URL.replace("https://", "")}/support</a>.
        </p>
      </div>
    `,
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}

/** Sent when support replaces a customer's key (e.g. it leaked). Their MCP URL stays the same: it doesn't contain the key. */
export async function sendReplacementKeyEmail(to: string, licenseKey: string): Promise<void> {
  const { error } = await getResend().emails.send({
    from: process.env.RESEND_FROM || "AI Recall <licenses@airecall.app>",
    replyTo: SUPPORT_EMAIL,
    to,
    subject: "Your new AI Recall license key",
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px; color: #111;">
        <h1 style="font-size: 24px; margin-bottom: 8px;">Your new license key</h1>
        <p style="color: #555; margin-bottom: 32px;">As requested, we've replaced your AI Recall license key. Your old key has stopped working, and your subscription is unchanged.</p>

        <div style="background: #f5f5f5; border-radius: 8px; padding: 20px; font-family: monospace; font-size: 16px; letter-spacing: 0.5px; word-break: break-all;">
          ${licenseKey}
        </div>

        <h2 style="font-size: 18px; margin-top: 40px;">What to do now</h2>
        <ol style="color: #555; line-height: 1.8;">
          <li><strong>Desktop app:</strong> open AI Recall and enter the new key when it asks. <strong>Docker:</strong> set <code>LICENSE_KEY</code> to the new key in your <code>.env</code> file and restart the container.</li>
          <li>That's all. Your MCP URL stays the same, so your AI apps keep working once the new key is in.</li>
        </ol>
        <p style="color: #555;">Your saved memories aren't affected. Keep the new key private, like a password.</p>

        <p style="color: #999; font-size: 12px; margin-top: 48px; border-top: 1px solid #eee; padding-top: 16px;">
          Didn't ask for this? Reply to this email and we'll help you out.
        </p>
      </div>
    `,
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}

/** Sent when the billing address turns out to be outside the US (see lib/country.ts). */
export async function sendNotSoldEmail(to: string, refunded: boolean): Promise<void> {
  const { error } = await getResend().emails.send({
    from: process.env.RESEND_FROM || "AI Recall <licenses@airecall.app>",
    replyTo: SUPPORT_EMAIL,
    to,
    subject: "We couldn't start your AI Recall subscription",
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px; color: #111;">
        <h1 style="font-size: 24px; margin-bottom: 8px;">We couldn&apos;t start your subscription</h1>
        <p style="color: #555; line-height: 1.6;">For now, we only sell AI Recall in the United States, and your billing address is in another country. We&apos;ve cancelled your subscription${refunded ? " and refunded your payment in full. Your bank can take a few days to show it" : ", and you haven&apos;t been charged"}.</p>
        <p style="color: #555; line-height: 1.6;">Live in the United States? Reply to this email and we&apos;ll help.</p>
      </div>
    `,
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}

/** A short message in the same style as the others. `once`: Resend sends it only once a day with the same value. */
async function sendNote(to: string, subject: string, title: string, paragraphs: string[], once?: string): Promise<void> {
  const { error } = await getResend().emails.send({
    from: process.env.RESEND_FROM || "AI Recall <licenses@airecall.app>",
    replyTo: SUPPORT_EMAIL,
    to,
    subject,
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px; color: #111;">
        <h1 style="font-size: 24px; margin-bottom: 8px;">${title}</h1>
        ${paragraphs.map((p) => `<p style="color: #555; line-height: 1.6;">${p}</p>`).join("\n        ")}
        <p style="color: #666; font-size: 12px; margin-top: 48px; border-top: 1px solid #eee; padding-top: 16px;">
          Questions? Reply to this email.
        </p>
      </div>
    `,
  }, once ? { idempotencyKey: once } : undefined);
  if (error) throw new Error(`Resend: ${error.message}`);
}

const button = (link: string, text: string) =>
  `<a href="${link}" style="display: inline-block; background: #111; color: #fff; padding: 12px 20px; border-radius: 8px; text-decoration: none;">${text}</a>`;
const manage = PORTAL_URL
  ? `<a href="${PORTAL_URL}" style="color: #111;">Manage subscription</a>`
  : `an email to <a href="mailto:${SUPPORT_EMAIL}" style="color: #111;">${SUPPORT_EMAIL}</a>`;

/** Sent when someone who already has a subscription bought another (see isSecond in lib/subscriptions.ts). */
export async function sendSecondEmail(to: string, refunded: boolean): Promise<void> {
  await sendNote(to, "You already have an AI Recall subscription", "You already have a subscription", [
    `It looks like you signed up twice, so we&apos;ve cancelled the second subscription${refunded ? " and refunded that payment in full. Your bank can take a few days to show it" : ", and you haven&apos;t been charged for it"}.`,
    "Your first subscription and its license key stay as they are. Can&apos;t find the key? Reply to this email and we&apos;ll help.",
  ]);
}

/** The answer to someone who typed their address on the refund page. Anyone can type it, again and
 *  again, so the same answer goes out once an hour (`link` changes every hour). */
export async function sendRefundLinkEmail(to: string, refund: RefundState, link: string): Promise<void> {
  const once = (text: string) => `refund-link-${createHash("sha256").update(`${to} ${link} ${text}`).digest("hex")}`;
  const ignore = "Didn&apos;t ask for this? You can ignore it. Nothing changes unless you use the link.";
  if (refund.state === "ok") {
    return sendNote(to, "Your AI Recall refund link", "Get your refund", [
      `You can get ${dollars(refund.amount)} back. Open this link to check the details and confirm. It works for 24 hours.`,
      button(link, "Continue to your refund"),
      ignore,
    ], once(dollars(refund.amount)));
  }
  const why = {
    none: "",
    unpaid: refund.state === "unpaid" && refund.subscribed
      ? `You haven&apos;t been charged for AI Recall, so there&apos;s nothing to refund. To make sure you never are, cancel before your trial ends: ${manage}.`
      : "You were never charged for AI Recall, and your subscription has ended. There&apos;s nothing to refund, and you don&apos;t need to do anything.",
    used: "You&apos;ve already had your refund, which is once per customer. Banks usually take 5 to 10 days to show it. If something else went wrong, reply to this email.",
    late: "It&apos;s been more than 30 days since your first payment, so we can&apos;t refund it automatically. If something went wrong or a renewal caught you by surprise, reply to this email and tell us what happened.",
    ask: "We can&apos;t do this refund automatically. Reply to this email and we&apos;ll look into it.",
  }[refund.state];
  return sendNote(to, "About your AI Recall refund", "About your refund", [why], once(why));
}

export async function sendRefundedEmail(to: string, cents: number, left: number, invoice: string): Promise<void> {
  await sendNote(to, "Your AI Recall refund", "Your refund is on its way", [
    `We&apos;ve refunded ${dollars(cents)} to the card you paid with. Banks usually take 5 to 10 days to show it. Your subscription has ended, and you won&apos;t be charged again.`,
    ...(left ? [`Thank you for leaving us the ${dollars(left)} that Stripe charged for your payment. It helps us keep offering refunds.`] : []),
    "Your memories are still on your computer or server, and you can still open them in AI Recall. To take them somewhere else, open Settings and click Export: you get a plain text file to use however you like.",
    "Was something missing or broken? Reply and tell us. We read every message.",
  ], `refunded-${invoice}`);
}

/** What someone wrote on the refund page, to our own mailbox. As plain text: it's a stranger's words. */
export async function sendFeedback(from: string, text: string): Promise<void> {
  const { error } = await getResend().emails.send({
    from: process.env.RESEND_FROM || "AI Recall <licenses@airecall.app>",
    replyTo: from,
    to: SUPPORT_EMAIL,
    subject: "Feedback after a refund",
    text: `${text}\n\n--\nFrom ${from}, on the refund page. Your reply goes to them.`,
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}
