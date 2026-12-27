"use client";

import Link from "next/link";
import { useState } from "react";

/** Sends `body` to /api/refund. */
function useRefund() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  async function send(body: object) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/refund", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.status === 429) throw new Error("Too many tries. Please wait 10 minutes, then try again.");   // Vercel's firewall
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setDone(true);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    }
    setLoading(false);
  }
  return { loading, error, done, send };
}

export function AskForRefund({ support }: { support: string }) {
  const { loading, error, done, send } = useRefund();
  if (done) {
    return (
      <div className="callout" role="status">
        <p><b>Check your email.</b> If you&apos;ve subscribed with that address, we&apos;ve sent you a message with the next step. The link in it works for 24 hours.</p>
        <p>Nothing after a few minutes? Check your spam folder and the address, or write to <a href={`mailto:${support}`}>{support}</a>.</p>
      </div>
    );
  }
  return (
    <form className="buy-form" style={{ maxWidth: 420 }} onSubmit={(e) => { e.preventDefault(); send({ email: new FormData(e.currentTarget).get("email") }); }}>
      <label htmlFor="refund-email">The email address you signed up with</label>
      <input id="refund-email" name="email" type="email" autoComplete="email" required maxLength={254} />
      <button type="submit" disabled={loading} className="btn btn--wide btn--primary">{loading ? "Sending…" : "Email me a refund link"}</button>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}

/** Optional, and only once the money is on its way, so it can't look like a condition. */
function Feedback({ token }: { token: string }) {
  const { loading, error, done, send } = useRefund();
  if (done) return <p role="status"><b>Thank you.</b> We read every message.</p>;
  return (
    <form className="buy-form" style={{ maxWidth: 560 }} onSubmit={(e) => { e.preventDefault(); send({ token, feedback: new FormData(e.currentTarget).get("feedback") }); }}>
      <label htmlFor="feedback"><b>What could we have done better?</b> (optional)</label>
      <textarea id="feedback" name="feedback" rows={4} required maxLength={4000} aria-describedby="feedback-note" />
      <p id="feedback-note" className="small">We get what you write and your email address, so we can reply. Please leave out your license key and MCP URL.</p>
      <div><button type="submit" disabled={loading} className="btn btn--secondary">{loading ? "Sending…" : "Send feedback"}</button></div>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}

export function ConfirmRefund({ token, amount, fees, less }: { token: string; amount: string; fees?: string; less?: string }) {
  const { loading, error, done, send } = useRefund();
  const [leave, setLeave] = useState(false);
  if (done) {
    return (
      <>
        <div className="callout" role="status">
          <p><b>Done. Your {leave ? less : amount} is on its way back to your card.</b> Banks usually take 5 to 10 days to show it. Your subscription has ended, and you won&apos;t be charged again.</p>
          <p>Your memories are still on your computer or server. To take them somewhere else, click Export in AI Recall&apos;s Settings. Thanks for giving AI Recall a try{leave && ", and for covering the fees"}.</p>
        </div>
        <Feedback token={token} />
      </>
    );
  }
  return (
    <>
      {fees && (
        <fieldset className="choices">
          <legend>How much would you like back?</legend>
          <label><input type="radio" name="amount" checked={!leave} disabled={loading} onChange={() => setLeave(false)} />
            <span><b>{amount}, the full refund</b></span></label>
          <label><input type="radio" name="amount" checked={leave} disabled={loading} onChange={() => setLeave(true)} />
            <span><b>{less}, and leave us the {fees} in fees</b><br />Stripe keeps its fee when we refund you. Covering it is optional. It helps make our refund policy more sustainable, and we don&apos;t make any profit from it.</span></label>
        </fieldset>
      )}
      <div className="btns">
        <button type="button" disabled={loading} className="btn btn--primary" onClick={() => send({ token, leave_fees: leave })}>{loading ? "Refunding…" : `Refund ${leave ? less : amount} and end my subscription`}</button>
        <Link className="btn btn--secondary" href="/">Never mind</Link>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </>
  );
}
