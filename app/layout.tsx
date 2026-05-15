import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HashTrack – Instagram Hashtag Performance Tracker",
  description: "Monitor hashtag reach, engagement rates, trending patterns, and get AI-powered hashtag recommendations for Instagram creators and social media managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="45c1e1dd-96f6-4451-a849-43eabdee39c1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
