import PageHead from "@/components/PageHead";

/** The terms and the privacy policy. Without a date they're drafts. */
export default function LegalPage({ title, effective, children }: { title: string; effective: string; children: React.ReactNode }) {
  return (
    <section className="band">
      <div className="wrap wrap--text doc">
        <PageHead title={title} />
        {effective
          ? <p><b>Effective {effective}</b></p>
          : <div className="callout"><p><b>Draft.</b> AI Recall isn&apos;t on sale yet, and this page may change before it is.</p></div>}
        {children}
      </div>
    </section>
  );
}
