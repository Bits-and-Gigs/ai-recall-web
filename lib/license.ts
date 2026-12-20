import { randomUUID } from "crypto";

/** Generate a license key in the form air-<uuid> */
export function generateLicenseKey(): string {
  return `air-${randomUUID()}`;
}

/** Register a license key with the relay's admin API */
export async function activateLicenseKey(key: string): Promise<void> {
  const relayUrl = process.env.RELAY_URL!;
  const secret = process.env.RELAY_ADMIN_SECRET!;

  const res = await fetch(`${relayUrl}/admin/tokens`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${secret}`,
    },
    body: JSON.stringify({ tokens: [key] }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Relay returned ${res.status}: ${text}`);
  }
}
