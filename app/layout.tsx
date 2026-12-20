import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Recall — Centralized memory for all your AI assistants",
  description:
    "Give your AI assistant a long-term memory. AI Recall stores your thoughts locally on your machine and makes them searchable by Claude, ChatGPT, and other AI tools.",
  openGraph: {
    title: "AI Recall — Centralized memory for all your AI assistants",
    description:
      "Give your AI assistant a long-term memory. AI Recall stores your thoughts locally and makes them searchable by any AI tool.",
    url: "https://airecall.app",
    siteName: "AI Recall",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geist.className}>
      <body className="bg-white text-gray-900 antialiased min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
