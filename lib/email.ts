import { Resend } from "resend";

function getResend() {
  if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY is not set");
  return new Resend(process.env.RESEND_API_KEY);
}

export async function sendLicenseEmail(to: string, licenseKey: string): Promise<void> {
  await getResend().emails.send({
    from: process.env.RESEND_FROM || "AI Recall <licenses@airecall.app>",
    replyTo: "support@airecall.app",
    to,
    subject: "Your AI Recall license key",
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px; color: #111;">
        <h1 style="font-size: 24px; margin-bottom: 8px;">Thanks for purchasing AI Recall!</h1>
        <p style="color: #555; margin-bottom: 32px;">Here is your license key:</p>

        <div style="background: #f5f5f5; border-radius: 8px; padding: 20px; font-family: monospace; font-size: 16px; letter-spacing: 0.5px; word-break: break-all;">
          ${licenseKey}
        </div>

        <p style="color: #555; margin-top: 32px;">
          Keep this key safe — you'll need it to activate AI Recall.
        </p>

        <h2 style="font-size: 18px; margin-top: 40px;">Get started</h2>
        <ul style="color: #555; line-height: 1.8;">
          <li><strong>Desktop app</strong> — Visit <a href="https://airecall.app/download" style="color: #111;">airecall.app/download</a> to download the installer for your platform, then enter your license key when prompted.</li>
          <li><strong>Self-hosted (Docker)</strong> — Follow the <a href="https://airecall.app/docs/docker-setup" style="color: #111;">Docker setup guide</a> and set <code>LICENSE_KEY=${licenseKey}</code> in your <code>.env</code> file.</li>
        </ul>

        <p style="color: #999; font-size: 12px; margin-top: 48px; border-top: 1px solid #eee; padding-top: 16px;">
          Questions or problems? Reply to this email, or see <a href="https://airecall.app/support" style="color: #999;">airecall.app/support</a>.
        </p>
      </div>
    `,
  });
}

/** Sent when support replaces a customer's key (e.g. their MCP URL, which contains it, leaked). */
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
