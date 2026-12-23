"use client";

import { useState } from "react";

export default function CodeBlock({ label, text, wrap = false }: { label: string; text: string; wrap?: boolean }) {
  const [status, setStatus] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Select to copy");
    }
    setTimeout(() => setStatus("Copy"), 1800);
  }

  return (
    <div className="code">
      <div className="code__bar">
        <span>{label}</span>
        <button type="button" className="code__copy" onClick={copy} aria-label={`Copy: ${label}`}>
          <span aria-live="polite">{status}</span>
        </button>
      </div>
      <pre tabIndex={0} className={wrap ? "code__wrap" : undefined}><code>{text}</code></pre>
    </div>
  );
}
