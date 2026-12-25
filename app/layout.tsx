import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Open_Sans } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// next/font serves these from our own site, so visitors' browsers never contact Google.
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

const description =
  "One shared memory for the AI apps you use, kept on your own computer.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "AI Recall: one memory for ChatGPT, Claude and Gemini", template: "%s · AI Recall" },
  description,
  openGraph: { siteName: "AI Recall", type: "website", title: "One memory for every AI app you use", description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${openSans.variable} ${jetbrains.variable}`}>
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
