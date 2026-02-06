import type { Metadata } from "next";
import { YorkPage } from "./YorkPage";

export const metadata: Metadata = {
  title: "Atlas Fitness York | Men's Only Training for Over 40s",
  description:
    "York's #1 men's fitness studio for over 40s. Brotherhood training, mental health support, proven 6-week transformations. 89 five-star Google reviews. Free consultation.",
  keywords: [
    "gym york",
    "mens fitness york",
    "personal trainer york",
    "fitness over 40",
    "mens gym york",
    "small group training york",
    "mens health york",
    "atlas fitness york",
  ],
  openGraph: {
    title: "Atlas Fitness York | Men Over 40",
    description:
      "Join 150+ York men. Brotherhood training, mental health focus, real results. It's not just a gym — it's a brotherhood. Book your free consultation.",
    url: "https://www.atlas-gyms.co.uk/york",
    images: [
      {
        url: "/images/client-portraits/PXL_20250322_100157025.jpg",
        width: 1200,
        height: 630,
        alt: "Atlas Fitness York - Brotherhood Training",
      },
    ],
  },
  alternates: {
    canonical: "https://www.atlas-gyms.co.uk/york",
  },
};

export default function Page() {
  return <YorkPage />;
}
