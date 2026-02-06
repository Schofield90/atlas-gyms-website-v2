import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FacebookPixel } from "@/components/FacebookPixel";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.atlas-gyms.co.uk"),
  title: {
    default: "Atlas Fitness | Premium Small Group Training in North Yorkshire",
    template: "%s | Atlas Fitness",
  },
  description:
    "Transform your body and mind with Atlas Fitness. Premium small group training for men & women over 30 in Harrogate and men over 40 in York. 2,000+ transformations. 100+ 5-star reviews.",
  keywords: [
    "gym harrogate",
    "personal trainer harrogate",
    "gym york",
    "mens fitness york",
    "small group training",
    "fitness over 30",
    "fitness over 40",
    "personal training north yorkshire",
    "atlas fitness",
    "atlas gyms",
  ],
  authors: [{ name: "Atlas Fitness" }],
  creator: "Atlas Fitness",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.atlas-gyms.co.uk",
    siteName: "Atlas Fitness",
    title: "Atlas Fitness | Premium Small Group Training",
    description:
      "2,000+ locals transformed. 100+ 5-star reviews. North Yorkshire's #1 rated fitness studio.",
    images: [
      {
        url: "/images/PXL_20250713_095132976.MP.jpg",
        width: 1200,
        height: 630,
        alt: "Atlas Fitness - Premium Small Group Training",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Fitness | Premium Small Group Training",
    description:
      "2,000+ locals transformed. 100+ 5-star reviews. North Yorkshire's #1 rated fitness studio.",
    images: ["/images/PXL_20250713_095132976.MP.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.atlas-gyms.co.uk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/images/atlas-logo.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/images/logo-01.png" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-atlas-black text-atlas-white`}>
        {children}
        <FacebookPixel />
      </body>
    </html>
  );
}
