import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vietgarmentexport.com"),
  title: "HOANG ANH GARMENT",
  description:
    "Premium bilingual corporate website for HOANG ANH GARMENT, a Vietnamese garment manufacturing and export company.",
  openGraph: {
    title: "HOANG ANH GARMENT",
    description:
      "Trustworthy garment manufacturing and export partner from Vietnam.",
    url: "https://vietgarmentexport.com",
    siteName: "HOANG ANH GARMENT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HOANG ANH GARMENT",
    description: "Premium bilingual website for global garment manufacturing and export.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
