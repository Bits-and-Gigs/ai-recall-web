import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("/changelog", "Changelog", "What's new in each version of AI Recall.");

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
        !r.version.startsWith("0.0.") &&   // test releases from before launch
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
    <section className="band">
      <div className="wrap wrap--text doc">
        <PageHead title="Changelog">What&apos;s new in each version. The desktop app updates itself, except the Linux .deb package.</PageHead>
        {releases.length === 0 ? (
          <p>The first release comes out at launch. You&apos;ll see what&apos;s new in each version here.</p>
        ) : (
          releases.map((r) => (
            <section className="card" key={r.version} id={`v${r.version}`}>
              <h2 style={{ margin: 0 }}>v{r.version}</h2>
              <time className="small" dateTime={r.date}>{formatDate(r.date)}</time>
              <ul>{r.changes.map((c, i) => <li key={i}>{c}</li>)}</ul>
            </section>
          ))
        )}
      </div>
    </section>
  );
}
