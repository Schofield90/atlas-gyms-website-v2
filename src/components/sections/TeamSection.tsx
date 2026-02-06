"use client";

import Image from "next/image";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

const staffImages = [
  "/images/staff/staff-1.jpg",
  "/images/staff/staff-2.jpg",
  "/images/staff/staff-3.jpg",
  "/images/staff/staff-4.jpg",
  "/images/staff/staff-5.jpg",
  "/images/staff/staff-6.jpg",
  "/images/staff/staff-7.jpg",
];

export function TeamSection() {
  return (
    <section className="py-20 md:py-28 bg-atlas-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-atlas-gold font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            Your Coaches
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            Meet the Atlas Team
          </h2>
          <p className="text-atlas-gray text-lg max-w-2xl mx-auto">
            Our experienced coaches are here to guide you every step of the way. They&apos;ve helped thousands transform — you&apos;re next.
          </p>
        </ScrollReveal>

        <StaggerContainer
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto"
          staggerDelay={0.1}
        >
          {staffImages.map((src, i) => (
            <StaggerItem key={i}>
              <div className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-atlas-charcoal">
                <Image
                  src={src}
                  alt={`Atlas Fitness Coach ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
