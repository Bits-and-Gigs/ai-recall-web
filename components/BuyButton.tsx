"use client";

import { useState } from "react";
import { COMING_SOON, PRICE } from "@/lib/site";

export default function BuyButton({ plan, primary = false }: { plan: "monthly" | "annual"; primary?: boolean }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [manage, setManage] = useState<string | null>(null);
  const className = `btn btn--wide ${primary ? "btn--primary" : "btn--secondary"}`;
  const id = `email-${plan}`;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setLoading(true);
    setError(null);
    setManage(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, email }),
      });
      if (res.status === 429) throw new Error("Too many tries. Please wait 10 minutes, then try again.");   // Vercel's firewall
      const data = await res.json();
      setManage(data.manage ?? null);
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      window.location.href = data.url;
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setLoading(false);
    }
  }

  if (COMING_SOON) return <button type="button" disabled className={className}>Coming soon</button>;

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {`Start free trial, then ${plan === "annual" ? `${PRICE.annual} a year` : `${PRICE.monthly} a month`}`}
      </button>
    );
  }

  // The email comes first so that someone coming back gets their old license key again.
  return (
    <form onSubmit={handleSubmit} className="buy-form">
      <label htmlFor={id}>Your email address</label>
      <input id={id} name="email" type="email" autoComplete="email" required maxLength={254} autoFocus aria-describedby={`${id}-note`} />
      <p className="small" id={`${id}-note`}>We send your license key here. Been a customer before? Use the same address to get your old key back. For now, we only sell AI Recall in the United States.</p>
      <button type="submit" disabled={loading} className={className}>
        {loading ? "Opening checkout…" : "Continue to payment details"}
      </button>
      {error && <p className="error" role="alert">{error}{manage && <> <a href={manage}>Manage subscription</a></>}</p>}
    </form>
  );
}
