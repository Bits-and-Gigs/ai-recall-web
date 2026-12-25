import Link from "next/link";
import PageHead from "@/components/PageHead";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="band">
      <div className="wrap">
        <PageHead title="We can't find that page">It may have moved, or the link may be wrong.</PageHead>
        <Link className="btn btn--primary" href="/">Go to the home page</Link>
      </div>
    </section>
  );
}
