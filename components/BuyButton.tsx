"use client";

import { useState } from "react";
import { COMING_SOON, PRICE } from "@/lib/site";

export default function BuyButton({ plan, primary = false }: { plan: "monthly" | "annual"; primary?: boolean }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const className = `btn btn--wide ${primary ? "btn--primary" : "btn--secondary"}`;

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      window.location.href = data.url;
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setLoading(false);
    }
  }

  if (COMING_SOON) return <button type="button" disabled className={className}>Coming soon</button>;

  return (
    <div>
      <button type="button" onClick={handleClick} disabled={loading} className={className}>
        {loading ? "Opening checkout…" : `Start free trial, then ${plan === "annual" ? `${PRICE.annual} a year` : `${PRICE.monthly} a month`}`}
      </button>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}
