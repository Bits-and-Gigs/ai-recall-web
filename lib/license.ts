import { randomUUID } from "crypto";

/** Generate a license key in the form air-<uuid> */
export function generateLicenseKey(): string {
  return `air-${randomUUID()}`;
}

/** Register a license key with the relay's admin API (adding an existing key is a no-op) */
export async function activateLicenseKey(key: string): Promise<void> {
  await relayTokens("POST", key);
}

/** Remove a license key from the relay; its tunnel is dropped immediately */
export async function deactivateLicenseKey(key: string): Promise<void> {
  await relayTokens("DELETE", key);
}

async function relayTokens(method: "POST" | "DELETE", key: string): Promise<void> {
  const relayUrl = process.env.RELAY_URL!;
  const secret = process.env.RELAY_ADMIN_SECRET!;

  const res = await fetch(`${relayUrl}/admin/tokens`, {
    method,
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
