import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://laxraniailabs.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LaxPOS Privacy Policy | LaxRani AI Labs",
    template: "%s | LaxRani AI Labs"
  },
  description:
    "Privacy Policy for LaxPOS, an Android application by LaxRani AI Labs, covering data collection, use, security, user rights, and account deletion.",
  applicationName: "LaxPOS",
  authors: [{ name: "Sarthak Srivastava", url: siteUrl }],
  creator: "LaxRani AI Labs",
  publisher: "LaxRani AI Labs",
  alternates: {
    canonical: "/privacy-policy"
  },
  openGraph: {
    title: "LaxPOS Privacy Policy",
    description:
      "Official Privacy Policy for the LaxPOS Android application by LaxRani AI Labs.",
    url: "/privacy-policy",
    siteName: "LaxRani AI Labs",
    type: "website",
    images: [
      {
        url: "/privacy-hero.png",
        width: 1024,
        height: 1024,
        alt: "Secure business data visual for LaxPOS"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "LaxPOS Privacy Policy",
    description:
      "Official Privacy Policy for the LaxPOS Android application by LaxRani AI Labs.",
    images: ["/privacy-hero.png"]
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#070b14" }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
