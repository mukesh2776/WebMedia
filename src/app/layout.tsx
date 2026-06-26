import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Web Media | Professional Websites That Build Trust & Grow Your Business",
  description:
    "WebMedia helps local businesses, clinics, and service providers build professional, modern websites that establish trust, improve online presence, and attract more customers.",
  keywords: [
    "web developer",
    "freelance web developer",
    "business website",
    "clinic website",
    "healthcare website",
    "professional website",
    "Tamil Nadu",
    "India",
    "website development",
    "Next.js developer",
    "React developer",
    "affordable website",
    "SEO",
    "responsive web design",
    "Web Media",
  ],
  authors: [{ name: "WebMedia", url: "https://webmedia.dev" }],
  creator: "WebMedia",
  openGraph: {
    title: "Web Media | Professional Websites That Build Trust",
    description:
      "We help local businesses, clinics, and service providers build professional websites that establish trust and grow online.",
    type: "website",
    locale: "en_IN",
    siteName: "Web Media",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Media | Professional Websites That Build Trust",
    description:
      "We help local businesses and clinics build professional websites.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
