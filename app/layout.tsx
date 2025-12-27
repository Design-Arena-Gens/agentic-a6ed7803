import "./globals.css";
import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { ReactNode } from "react";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-a6ed7803.vercel.app"),
  title: "YouTube Shorts AI Workflow by n8n",
  description:
    "Autonomous YouTube Shorts generation pipeline for n8n that scripts, illustrates, narrates, and assembles videos using free AI services.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={plexSans.className}>
      <body>{children}</body>
    </html>
  );
}
