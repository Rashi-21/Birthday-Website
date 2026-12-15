import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Caveat,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { birthdayConfig } from "@/config/birthday";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: birthdayConfig.siteTitle,
  description: birthdayConfig.siteDescription,
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
    shortcut: [{ url: "/images/logo.png", type: "image/png" }],
    apple: [{ url: "/images/logo.png", type: "image/png" }],
  },
  openGraph: {
    title: birthdayConfig.siteTitle,
    description: birthdayConfig.siteDescription,
    type: "website",
    images: [
      {
        url: "/images/logo.jpg",
        width: 640,
        height: 640,
        alt: birthdayConfig.siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: birthdayConfig.siteTitle,
    description: birthdayConfig.siteDescription,
    images: ["/images/logo.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fffdf7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${caveat.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased selection:bg-blush selection:text-burgundy-dark">
        {children}
      </body>
    </html>
  );
}
