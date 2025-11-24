import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trending Digital Products Insight",
  description:
    "Curated overview of trending digital products sourced from popular launch platforms.",
  openGraph: {
    title: "Trending Digital Products Insight",
    description:
      "Daily updated digest of trending digital products from leading launch communities.",
    url: "https://agentic-8cbb6fce.vercel.app",
    siteName: "Trending Digital Products Insight",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Trending Digital Products Insight",
    description:
      "Stay informed with an automatically refreshed stream of trending digital products."
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
