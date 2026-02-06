import type { Metadata } from "next";
import { HarrogatePage } from "./HarrogatePage";

export const metadata: Metadata = {
  title: "Atlas Fitness Harrogate | Small Group Training for Men & Women Over 30",
  description:
    "Harrogate's #1 rated fitness studio for men & women over 30. Small group personal training, supportive community, proven 6-week transformations. 127 five-star Google reviews. Free consultation.",
  keywords: [
    "gym harrogate",
    "personal trainer harrogate",
    "small group training harrogate",
    "fitness over 30",
    "atlas fitness harrogate",
    "weight loss harrogate",
    "fitness classes harrogate",
    "personal training HG1",
  ],
  openGraph: {
    title: "Atlas Fitness Harrogate | Men & Women Over 30",
    description:
      "Join 300+ Harrogate members. Small group training, expert coaching, real results in 6 weeks. Book your free consultation.",
    url: "https://www.atlas-gyms.co.uk/harrogate",
    images: [
      {
        url: "/images/harrogate-client-portraits/PXL_20250713_095104433.jpg",
        width: 1200,
        height: 630,
        alt: "Atlas Fitness Harrogate - Group Training",
      },
    ],
  },
  alternates: {
    canonical: "https://www.atlas-gyms.co.uk/harrogate",
  },
};

export default function Page() {
  return <HarrogatePage />;
}
