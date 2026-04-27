import type { Metadata } from "next";
import { Fraunces, Jost } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AppStoreProvider } from "@/stores/app-store";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-display",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BetterMinds | Mental Health Namibia",
  description:
    "Your trusted platform for mental health support in Namibia. Connect with HPCNA-verified professionals.",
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
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "BetterMinds | Mental Health Namibia",
    description:
      "Your trusted platform for mental health support in Namibia.",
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
      <body className={`${jost.variable} ${fraunces.variable} antialiased bg-cream text-ink font-sans`}>
        <AppStoreProvider>
          {children}
          <Toaster />
        </AppStoreProvider>
      </body>
    </html>
  );
}
