import { NextRequest } from "next/server";
import { timingSafeEqual } from "crypto";

// Shared by the routes behind the admin dashboard (admin.airecall.app). They hold the Stripe key, and
// the caller proves itself with the relay's admin secret.

const ADMIN_ORIGIN = "https://admin.airecall.app";
export const KEY_PATTERN = /^(air|bwz)-[0-9a-f-]{20,40}$/i;

export function corsHeaders(req: NextRequest, methods: string): Record<string, string> {
  if (req.headers.get("origin") !== ADMIN_ORIGIN) return {};
  return {
    "Access-Control-Allow-Origin": ADMIN_ORIGIN,
    "Access-Control-Allow-Methods": `${methods}, OPTIONS`,
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
  };
}

export function authorized(req: NextRequest): boolean {
  const secret = process.env.RELAY_ADMIN_SECRET;
  const header = req.headers.get("authorization") ?? "";
  if (!secret || !header.startsWith("Bearer ")) return false;
  const given = Buffer.from(header.slice(7));
  const expected = Buffer.from(secret);
  return given.length === expected.length && timingSafeEqual(given, expected);
}
