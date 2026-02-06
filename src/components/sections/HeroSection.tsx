"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface HeroSectionProps {
  location: "harrogate" | "york";
}

const locationData = {
  harrogate: {
    headline: "Harrogate's Premier Fitness Studio",
    highlight: "Men & Women Over 30",
    subtitle:
      "You've tried the big gyms. You've done the YouTube workouts. You're here because you want something that actually works.",
    stats: [
      { number: "2,000+", label: "Transformations" },
      { number: "4.9★", label: "Google Rating" },
      { number: "127", label: "5-Star Reviews" },
    ],
    heroImage: "/images/harrogate-client-portraits/PXL_20250713_095104433.jpg",
  },
  york: {
    headline: "It's Not Just a Gym",
    highlight: "It's a Brotherhood",
    subtitle:
      "Build strength, brotherhood & better mental health. For men over 40 who want more than a membership — they want a team.",
    stats: [
      { number: "150+", label: "York Brothers" },
      { number: "4.9★", label: "Google Rating" },
      { number: "89", label: "5-Star Reviews" },
    ],
    heroImage: "/images/gym-photos/PXL_20250713_095132976.MP.jpg",
  },
};

export function HeroSection({ location }: HeroSectionProps) {
  const data = locationData[location];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={data.heroImage}
          alt={`Atlas Fitness ${location}`}
          fill
          className="object-cover"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-atlas-black" />
      </div>

      {/* Video placeholder overlay */}
      <div className="absolute inset-0 bg-black/10" id="hero-video-container" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-atlas-gold font-semibold text-sm md:text-base uppercase tracking-[0.2em] mb-4">
            North Yorkshire&apos;s #1 Rated
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-6"
        >
          {data.headline}
          <br />
          <span className="text-gradient-gold">{data.highlight}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-atlas-gray-light max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {data.subtitle}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex justify-center gap-8 md:gap-16 mb-10"
        >
          {data.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-extrabold text-atlas-gold">
                {stat.number}
              </div>
              <div className="text-xs md:text-sm text-atlas-gray mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col items-center gap-3"
        >
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 px-8 py-4 bg-atlas-gold text-atlas-black font-bold text-lg rounded-full hover:bg-atlas-gold-light transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-atlas-gold/20 animate-pulse-gold"
          >
            Start Your Transformation
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <p className="text-sm text-atlas-gray">
            Free consultation · No commitment required
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-atlas-gray/60"
          >
            <span className="text-xs uppercase tracking-wider">Scroll</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
