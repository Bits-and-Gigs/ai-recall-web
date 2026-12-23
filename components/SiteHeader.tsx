"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMING_SOON, CTA } from "@/lib/site";

const LINKS = [
  ["/download", "Download"],
  ["/setup", "Setup"],
  ["/pricing", "Pricing"],
  ["/faq", "FAQ"],
  ["/support", "Support"],
];

export default function SiteHeader() {
  const path = usePathname();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {COMING_SOON && (
        <p className="soon"><b>Coming soon.</b> AI Recall isn&apos;t on sale yet. Have a look around.</p>
      )}
      <header className="hdr">
        <div className="wrap">
          <Link href="/" className="hdr__logo">
            <Image src="/logo.png" alt="AI Recall home" width={125} height={32} preload />
          </Link>
          <nav aria-label="Main">
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
          {!COMING_SOON && <Link className="btn btn--primary hdr__cta" href="/pricing">{CTA}</Link>}
        </div>
      </header>
    </>
  );
}
