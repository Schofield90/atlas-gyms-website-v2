import type { Metadata } from "next";
import { HomePageClient } from "./HomePageClient";

export const metadata: Metadata = {
  title: "Atlas Fitness | Choose Your Location | Harrogate & York",
  description:
    "Atlas Fitness: Premium small group training studios in Harrogate (men & women 30+) and York (men 40+). 2,000+ transformations. 100+ 5-star reviews. Start your journey today.",
  alternates: {
    canonical: "https://www.atlas-gyms.co.uk",
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
