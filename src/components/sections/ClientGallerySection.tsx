"use client";

import Image from "next/image";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

interface ClientGallerySectionProps {
  location: "harrogate" | "york";
}

const galleryImages = {
  harrogate: [
    { src: "/images/harrogate-client-portraits/PXL_20241106_130538944.MP.jpg", caption: "6-Week Transformation" },
    { src: "/images/harrogate-client-portraits/PXL_20241106_131056566.PORTRAIT.jpg", caption: "Lost 2 Stone" },
    { src: "/images/harrogate-client-portraits/PXL_20241106_131702076.PORTRAIT.jpg", caption: "Confidence Gained" },
    { src: "/images/harrogate-client-portraits/PXL_20241106_132055772.PORTRAIT.jpg", caption: "Stronger at 40" },
    { src: "/images/harrogate-client-portraits/PXL_20241116_071709521.PORTRAIT.jpg", caption: "New Beginning" },
    { src: "/images/harrogate-client-portraits/PXL_20241211_131229248.jpg", caption: "Health Restored" },
    { src: "/images/harrogate-client-portraits/PXL_20250326_131633648.PORTRAIT.jpg", caption: "Consistency Wins" },
    { src: "/images/harrogate-client-portraits/PXL_20250713_095955385.PORTRAIT.jpg", caption: "Stronger Together" },
  ],
  york: [
    { src: "/images/client-portraits/PXL_20250322_090556688.PORTRAIT.jpg", caption: "Brotherhood" },
    { src: "/images/client-portraits/PXL_20250322_090707756.PORTRAIT.jpg", caption: "Stronger at 45" },
    { src: "/images/client-portraits/PXL_20250322_090819099.PORTRAIT.jpg", caption: "Mind & Body" },
    { src: "/images/client-portraits/PXL_20250322_091228618.PORTRAIT.jpg", caption: "New Confidence" },
    { src: "/images/client-portraits/PXL_20250322_091429622.PORTRAIT.jpg", caption: "The Team" },
    { src: "/images/client-portraits/PXL_20250322_092423238.PORTRAIT.jpg", caption: "Real Results" },
    { src: "/images/client-portraits/PXL_20250322_093637644.PORTRAIT.jpg", caption: "Life Changed" },
    { src: "/images/client-portraits/PXL_20250322_100735625.PORTRAIT.jpg", caption: "Brotherhood" },
  ],
};

export function ClientGallerySection({ location }: ClientGallerySectionProps) {
  const images = galleryImages[location];

  return (
    <section className="py-20 md:py-28 bg-atlas-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-atlas-gold font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            Our Community
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            {location === "harrogate"
              ? "Real Atlas Harrogate Members"
              : "The York Brotherhood"}
          </h2>
          <p className="text-atlas-gray text-lg max-w-2xl mx-auto">
            {location === "harrogate"
              ? "Meet some of the 300+ members who've transformed their lives with us."
              : "150+ men who train together, support each other, and get stronger every day."}
          </p>
        </ScrollReveal>

        <StaggerContainer
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
          staggerDelay={0.08}
        >
          {images.map((img, i) => (
            <StaggerItem key={i}>
              <div className="group relative rounded-xl overflow-hidden aspect-[3/4] bg-atlas-charcoal">
                <Image
                  src={img.src}
                  alt={`Atlas ${location} member - ${img.caption}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4">
                    <span className="text-sm font-semibold text-atlas-gold">
                      {img.caption}
                    </span>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal className="text-center mt-10">
          <p className="text-atlas-gray mb-4">
            Every face tells a story of transformation and renewed confidence.
          </p>
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 text-atlas-gold font-semibold hover:text-atlas-gold-light transition-colors"
          >
            Start Your Story
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
