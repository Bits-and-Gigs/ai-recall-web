"use client";

import { useState } from "react";

export default function BuyButton({ plan, variant = "dark", comingSoon = false }: { plan: "monthly" | "annual"; variant?: "dark" | "light"; comingSoon?: boolean }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  const label = plan === "annual" ? "Start free trial — $96/yr" : "Start free trial — $10/mo";
  const btnClass = variant === "light"
    ? "w-full bg-white text-gray-900 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    : "w-full bg-gray-900 text-white py-4 rounded-lg font-medium hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

  if (comingSoon) {
    return (
      <button disabled className={btnClass}>
        Coming soon
      </button>
    );
  }

  return (
    <div>
      <button
        onClick={handleClick}
        disabled={loading}
        className={btnClass}
      >
        {loading ? "Redirecting to checkout…" : label}
      </button>
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
}
