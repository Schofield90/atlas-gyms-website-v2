"use client";

import Script from "next/script";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyAtlasSection } from "@/components/sections/WhyAtlasSection";
import { ProgrammeSection } from "@/components/sections/ProgrammeSection";
import { ClientGallerySection } from "@/components/sections/ClientGallerySection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function YorkPage() {
  return (
    <>
      <Navbar location="york" />
      <main>
        <HeroSection location="york" />
        <WhyAtlasSection location="york" />
        <ClientGallerySection location="york" />
        <ProgrammeSection location="york" />
        <ResultsSection location="york" />
        <ReviewsSection location="york" />
        <HowItWorksSection location="york" />
        <TeamSection />
        <ConsultationSection location="york" />
        <FAQSection location="york" />
        <ContactSection location="york" />
      </main>
      <Footer />
      <StickyCTA label="Join the Brotherhood" />

      {/* Schema.org markup */}
      <Script
        id="schema-york"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HealthClub",
            name: "Atlas Fitness York",
            description:
              "Exclusive fitness coaching for men over 40 in York. Mental health support, brotherhood training, and proven 6-week transformations.",
            url: "https://www.atlas-gyms.co.uk/york",
            telephone: "+44-7490-253471",
            email: "sam@atlas-gyms.co.uk",
            image: [
              "https://www.atlas-gyms.co.uk/images/client-portraits/PXL_20250322_100157025.jpg",
              "https://www.atlas-gyms.co.uk/images/gym-photos/PXL_20250713_095132976.MP.jpg",
            ],
            address: {
              "@type": "PostalAddress",
              streetAddress: "4 Auster Road",
              addressLocality: "York",
              addressRegion: "North Yorkshire",
              postalCode: "YO30 4XD",
              addressCountry: "GB",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 53.9897,
              longitude: -1.0863,
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "06:00",
                closes: "20:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Saturday",
                opens: "07:00",
                closes: "13:00",
              },
            ],
            priceRange: "£££",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "89",
              bestRating: "5",
              worstRating: "1",
            },
            areaServed: {
              "@type": "City",
              name: "York",
            },
          }),
        }}
      />

      {/* LeadDec form embed script */}
      <Script
        src="https://link.leaddec.com/js/form_embed.js"
        strategy="lazyOnload"
      />
    </>
  );
}
