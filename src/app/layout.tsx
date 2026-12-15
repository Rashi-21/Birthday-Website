import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { birthdayConfig } from "@/config/birthday";

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = localFont({
  src: "./fonts/jakarta.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = localFont({
  src: "./fonts/caveat.woff2",
  weight: "500 700",
  style: "normal",
  variable: "--font-caveat",
  display: "swap",
});

const jetbrains = localFont({
  src: "./fonts/jetbrains.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl =
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
