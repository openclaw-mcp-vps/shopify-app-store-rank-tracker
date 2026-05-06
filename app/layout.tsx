import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify App Rank Tracker – Track Your App Store Search Rankings Daily",
  description: "Monitor your Shopify app's search position daily, compare against competitors, and get alerts when rankings change. Built for Shopify app developers and agencies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5890568f-4e9c-496f-9846-ee4718034b85"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
