import Image from "next/image";
import Link from "next/link";
import { PORTAL_URL } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="stack">
          <Image src="/logo.png" alt="AI Recall" width={125} height={32} />
          <p className="small">© {new Date().getFullYear()} Bits and Gigs LLC</p>
        </div>
        <nav aria-label="Product">
          <h2>Product</h2>
          <ul>
            <li><Link href="/download">Download</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/compatibility">Supported AI apps</Link></li>
            <li><Link href="/changelog">Changelog</Link></li>
          </ul>
        </nav>
        <nav aria-label="Help">
          <h2>Help</h2>
          <ul>
            <li><Link href="/setup">Connect your AI apps</Link></li>
            <li><Link href="/docs/docker-setup">Server setup (Docker)</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/usage">Your AI plan&apos;s limits</Link></li>
            <li><Link href="/support">Support</Link></li>
            {PORTAL_URL && <li><a href={PORTAL_URL}>Manage subscription</a></li>}
            <li><Link href="/refund">Get a refund</Link></li>
          </ul>
        </nav>
        <nav aria-label="More">
          <h2>More</h2>
          <ul>
            <li><Link href="/terms">Terms of service</Link></li>
            <li><Link href="/privacy">Privacy policy</Link></li>
            <li><Link href="/encryption">How encryption works</Link></li>
            <li><a href="/install.md">Install guide for AI agents</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
