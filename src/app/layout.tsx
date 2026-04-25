import type { Metadata } from "next";
import { Fraunces, Jost } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BetterMinds | Mental Health Namibia",
  description:
    "Your trusted platform for mental health support in Namibia. Connect with HPCNA-verified professionals for secure therapy sessions.",
  keywords: [
    "BetterMinds",
    "Mental Health",
    "Namibia",
    "Therapy",
    "HPCNA",
    "Psychology",
    "Counseling",
    "Wellness",
  ],
  authors: [{ name: "BetterMinds Namibia" }],
  icons: {
    icon: "/betterminds-logo.png",
  },
  openGraph: {
    title: "BetterMinds | Mental Health Namibia",
    description:
      "Your trusted platform for mental health support in Namibia. Connect with HPCNA-verified professionals.",
    siteName: "BetterMinds",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BetterMinds | Mental Health Namibia",
    description:
      "Your trusted platform for mental health support in Namibia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${jost.variable} antialiased bg-cream text-ink font-sans`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
