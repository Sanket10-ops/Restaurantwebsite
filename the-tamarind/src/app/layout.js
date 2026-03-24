import "./globals.css";
import { Inter, Poppins } from "next/font/google";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://thetamarind.netlify.app"),
  title: {
    default: "The Tamarind | Mangalore",
    template: "%s | The Tamarind",
  },
  description:
    "The Tamarind in Mangalore serving bold coastal flavors — biriyanis, seafood, meals, and more. Call 9606893244 for takeaway and enquiries.",
  applicationName: "The Tamarind",
  keywords: [
    "The Tamarind",
    "Mangalore restaurant",
    "seafood",
    "biriyani",
    "coastal food",
    "takeaway",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: "The Tamarind | Mangalore",
    description:
      "Warm hospitality and bold coastal flavors — explore famous dishes and browse the menu.",
    siteName: "The Tamarind",
    locale: "en_IN",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "The Tamarind - Mangalore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Tamarind | Mangalore",
    description:
      "Warm hospitality and bold coastal flavors — explore famous dishes and browse the menu.",
    images: ["/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} min-h-dvh bg-surface text-ink antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
