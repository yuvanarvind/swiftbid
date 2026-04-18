import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swiftbid — AI Quote Generator for Trade Contractors",
  description: "Generate professional, itemized quotes for HVAC, plumbing, electrical, and roofing jobs in 60 seconds. No templates. No spreadsheets.",
  openGraph: {
    title: "Swiftbid — AI Quote Generator for Trade Contractors",
    description: "Generate professional quotes in 60 seconds. Built for plumbers, roofers, HVAC, and electricians.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
