"use client";

import Image from "next/image";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

interface WhyAtlasSectionProps {
  location: "harrogate" | "york";
}

const locationData = {
  harrogate: {
    title: "Why Atlas Is Different",
    subtitle:
      "We understand that traditional gyms can be intimidating. That's why we created a better way.",
    description:
      "If you've ever felt lost, intimidated, or overwhelmed in a traditional gym, you're not alone. At Atlas, we've created a welcoming environment where beginners thrive and everyone feels supported.",
    features: [
      {
        icon: (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        ),
        title: "Small Group Training",
        desc: "Personal attention in every session. You'll never feel like just a number.",
      },
      {
        icon: (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        ),
        title: "Beginner-Friendly",
        desc: "Every workout scales to your level. You won't be the unfittest person there — promise.",
      },
      {
        icon: (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        ),
        title: "Supportive Community",
        desc: "Train alongside like-minded people who lift you up — literally and figuratively.",
      },
      {
        icon: (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        ),
        title: "Results in 6 Weeks",
        desc: "Our proven programme delivers visible results. Not in months — in weeks.",
      },
    ],
    image: "/images/PXL_20250713_095132976.MP.jpg",
    imageBadge: "5-Star Rated Experience",
  },
  york: {
    title: "More Than a Gym — A Brotherhood",
    subtitle:
      "Where men over 40 come together to build strength, confidence, and lasting friendships.",
    description:
      "We know it's tough for men to talk about their struggles. That's why we've created a space where you can focus on your physical and mental wellbeing alongside other men who understand. No judgment, just support.",
    features: [
      {
        icon: (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        ),
        title: "Team-Based Training",
        desc: "12 men per session. Everyone knows your name. Everyone has your back.",
      },
      {
        icon: (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        ),
        title: "Mental Health Focus",
        desc: "Exercise proven to reduce stress and anxiety. Your mental health matters here.",
      },
      {
        icon: (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        ),
        title: "Built-In Support Network",
        desc: "24/7 WhatsApp brotherhood. You're never alone in this journey.",
      },
      {
        icon: (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        ),
        title: "No Egos, No Mirrors",
        desc: "Just real blokes getting stronger together. The way it should be.",
      },
    ],
    image: "/images/client-portraits/PXL_20250322_100157025.jpg",
    imageBadge: "Men's Only Facility",
  },
};

export function WhyAtlasSection({ location }: WhyAtlasSectionProps) {
  const data = locationData[location];

  return (
    <section id="about" className="py-20 md:py-28 bg-atlas-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            {data.title}
          </h2>
          <p className="text-atlas-gray text-lg max-w-2xl mx-auto">
            {data.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <ScrollReveal>
              <p className="text-atlas-gray-light text-lg leading-relaxed mb-8">
                {data.description}
              </p>
            </ScrollReveal>

            <StaggerContainer className="space-y-6" staggerDelay={0.15}>
              {data.features.map((feature, i) => (
                <StaggerItem key={i}>
                  <div className="flex gap-4 items-start group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-atlas-gold/10 text-atlas-gold flex items-center justify-center group-hover:bg-atlas-gold group-hover:text-atlas-black transition-all duration-300">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-atlas-white mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-atlas-gray text-sm leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Image */}
          <ScrollReveal direction="right" className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <Image
                src={data.image}
                alt={`Atlas Fitness ${location} training`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-atlas-gold/90 backdrop-blur-sm rounded-full text-atlas-black font-semibold text-sm">
                  <span className="star-rating">★★★★★</span>
                  {data.imageBadge}
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 -top-4 -right-4 w-full h-full rounded-2xl border-2 border-atlas-gold/20" />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
