import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Changelog · AI Recall",
  description: "What's new in each version of AI Recall.",
};

// changelog.json is published with each release (from CHANGELOG.md in the app repo).
// Re-fetch at most every 10 minutes so a new release shows up without a redeploy.
export const revalidate = 600;

const CHANGELOG_URL = "https://download.airecall.app/changelog.json";

type Release = { version: string; date: string; changes: string[] };

async function getReleases(): Promise<Release[]> {
  try {
    const res = await fetch(CHANGELOG_URL, { next: { revalidate: 600 } });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data?.releases)) return [];
    return data.releases.filter(
      (r: Release) =>
        typeof r?.version === "string" &&
        typeof r?.date === "string" &&
        Array.isArray(r?.changes),
    );
  } catch {
    return [];
  }
}

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export default async function Changelog() {
  const releases = await getReleases();

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-semibold text-lg tracking-tight">AI Recall</Link>
          <Link href="/download" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
            Download
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-4">Changelog</h1>
        <p className="text-gray-500 text-lg mb-12">
          What&apos;s new in each version. The desktop app updates itself automatically.
        </p>

        {releases.length === 0 ? (
          <p className="text-gray-500">No releases yet. Check back soon.</p>
        ) : (
          <div className="space-y-10">
            {releases.map((r) => (
              <section
                key={r.version}
                id={`v${r.version}`}
                className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm scroll-mt-8"
              >
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <h2 className="text-2xl font-semibold">
                    <a href={`#v${r.version}`} className="hover:underline">v{r.version}</a>
                  </h2>
                  <time dateTime={r.date} className="text-sm text-gray-400 shrink-0">
                    {formatDate(r.date)}
                  </time>
                </div>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  {r.changes.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
