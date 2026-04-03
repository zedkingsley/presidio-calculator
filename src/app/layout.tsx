import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Presidio Rent Clock — How Long Can You Afford It?",
  description:
    "The Presidio Trust raises rent 5-10% every year. No rent control. No protection. How long until it prices you out?",
  openGraph: {
    title: "The Presidio Rent Clock",
    description:
      "The Presidio Trust raises rent 5-10% every year. No rent control. No protection. How long until it prices you out?",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Presidio Rent Clock",
    description:
      "The Presidio Trust raises rent 5-10% every year. No rent control. No protection. How long until it prices you out?",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
