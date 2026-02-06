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

export function HarrogatePage() {
  return (
    <>
      <Navbar location="harrogate" />
      <main>
        <HeroSection location="harrogate" />
        <WhyAtlasSection location="harrogate" />
        <ClientGallerySection location="harrogate" />
        <ProgrammeSection location="harrogate" />
        <ResultsSection location="harrogate" />
        <ReviewsSection location="harrogate" />
        <HowItWorksSection location="harrogate" />
        <TeamSection />
        <ConsultationSection location="harrogate" />
        <FAQSection location="harrogate" />
        <ContactSection location="harrogate" />
      </main>
      <Footer />
      <StickyCTA />

      {/* Schema.org markup */}
      <Script
        id="schema-harrogate"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HealthClub",
            name: "Atlas Fitness Harrogate",
            description:
              "Professional fitness coaching for men and women over 30 in Harrogate. Small group training, supportive community, and proven 6-week transformations.",
            url: "https://www.atlas-gyms.co.uk/harrogate",
            telephone: "+44-7490-253471",
            email: "sam@atlas-gyms.co.uk",
            image: [
              "https://www.atlas-gyms.co.uk/images/harrogate-client-portraits/PXL_20250713_095104433.jpg",
              "https://www.atlas-gyms.co.uk/images/PXL_20250713_095132976.MP.jpg",
            ],
            address: {
              "@type": "PostalAddress",
              streetAddress: "Unit 7 Claro Court Business Centre",
              addressLocality: "Harrogate",
              addressRegion: "North Yorkshire",
              postalCode: "HG1 4BA",
              addressCountry: "GB",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 53.9906,
              longitude: -1.5418,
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
              reviewCount: "127",
              bestRating: "5",
              worstRating: "1",
            },
            areaServed: {
              "@type": "City",
              name: "Harrogate",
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
