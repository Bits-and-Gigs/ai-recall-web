import { PORTAL_URL, PRICE, SUPPORT_EMAIL } from "@/lib/site";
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
          <a href="https://airecall.app/download" style="color: #111;">download AI Recall</a>. Paste in the key when it asks.${returning ? "" : " Already using AI Recall free? Choose Relay in Settings, and it asks for the key."}
        </p>
        <p style="color: #555; line-height: 1.6;">
          ${date
            ? `<strong>Your trial:</strong> it&apos;s free until ${date}. Then you&apos;ll be charged ${price} until you cancel. ${cancel} If you cancel before ${date}, you pay nothing.`
            : `<strong>Your subscription:</strong> ${price} until you cancel. ${cancel}`}
        </p>
        <p style="color: #555; line-height: 1.6;">
          Keep this key private. If you run AI Recall on your own server, follow the
          <a href="https://airecall.app/docs/docker-setup" style="color: #111;">server setup guide</a> instead.
        </p>

        <p style="color: #666; font-size: 12px; margin-top: 48px; border-top: 1px solid #eee; padding-top: 16px;">
          Questions? Reply to this email, or see <a href="https://airecall.app/support" style="color: #666;">airecall.app/support</a>.
        </p>
      </div>
    `,
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}

/** Sent when support replaces a customer's key (e.g. it leaked). Their MCP URL changes with it. */
export async function sendReplacementKeyEmail(to: string, licenseKey: string): Promise<void> {
  const { error } = await getResend().emails.send({
    from: process.env.RESEND_FROM || "AI Recall <licenses@airecall.app>",
    replyTo: "support@airecall.app",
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
          <li>Your MCP URL has changed. Copy the new one from the app and update it in each AI app you've connected, removing the old one.</li>
        </ol>
        <p style="color: #555;">Your saved memories aren't affected. Keep the new key and URL private, like a password.</p>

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
