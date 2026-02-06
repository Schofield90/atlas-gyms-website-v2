import type { Metadata } from "next";
import { ThankYouPage } from "./ThankYouPage";

export const metadata: Metadata = {
  title: "Thank You | Atlas Fitness",
  description: "Thanks for booking your consultation with Atlas Fitness. We'll be in touch shortly.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ThankYouPage />;
}
