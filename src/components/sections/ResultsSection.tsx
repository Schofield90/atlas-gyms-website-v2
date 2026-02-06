"use client";

import Image from "next/image";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

interface ResultsSectionProps {
  location: "harrogate" | "york";
}

const results = [
  "/images/results/result-1.png",
  "/images/results/result-2.png",
  "/images/results/result-3.png",
  "/images/results/result-4.png",
  "/images/results/result-5.png",
  "/images/results/result-6.png",
  "/images/results/result-7.png",
  "/images/results/result-8.png",
  "/images/results/result-9.png",
];

export function ResultsSection({ location }: ResultsSectionProps) {
  return (
    <section id="results" className="py-20 md:py-28 bg-atlas-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-atlas-gold font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            Real People, Real Results
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            {location === "harrogate"
              ? "Transformations That Speak for Themselves"
              : "Brothers Who Transformed Their Lives"}
          </h2>
          <p className="text-atlas-gray text-lg max-w-2xl mx-auto">
            These aren&apos;t models. These are real{" "}
            {location === "harrogate" ? "people from Harrogate" : "men from York"}{" "}
            who followed our programme and got incredible results.
          </p>
        </ScrollReveal>

        {/* Results grid */}
        <StaggerContainer
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
          staggerDelay={0.1}
        >
          {results.map((src, i) => (
            <StaggerItem key={i}>
              <div className="group relative rounded-xl overflow-hidden bg-atlas-charcoal aspect-[3/4]">
                <Image
                  src={src}
                  alt={`Atlas Fitness transformation result ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Guarantee */}
        <ScrollReveal className="mt-12">
          <div className="flex items-center justify-center gap-4 p-6 bg-atlas-charcoal rounded-2xl border border-atlas-gold/20 max-w-2xl mx-auto">
            <div className="flex-shrink-0 w-14 h-14 rounded-full bg-atlas-gold/10 flex items-center justify-center">
              <svg
                className="w-7 h-7 text-atlas-gold"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-lg">Results Guaranteed</h4>
              <p className="text-atlas-gray text-sm">
                Follow our programme and see results in 6 weeks, or get your
                money back.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
