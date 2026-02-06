"use client";

import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

interface HowItWorksSectionProps {
  location: "harrogate" | "york";
}

const steps = [
  {
    number: "01",
    title: "Book Your Free Intro",
    description:
      "Fill in the form below or give us a call. We'll have an honest conversation about your goals — no pressure, no hard sell.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Start Training",
    description:
      "Join our 6-week programme. Small group sessions, nutrition guidance, and daily accountability from coaches who genuinely care.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "See Real Results",
    description:
      "Feel stronger, look better, and discover a community that keeps you coming back. This is where the transformation happens.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
];

export function HowItWorksSection({ location }: HowItWorksSectionProps) {
  return (
    <section className="py-20 md:py-28 bg-atlas-black relative overflow-hidden">
      {/* Background decorative element */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-atlas-gold" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-atlas-gold" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <p className="text-atlas-gold font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            Simple 3-Step Process
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            How It Works
          </h2>
          <p className="text-atlas-gray text-lg max-w-2xl mx-auto">
            {location === "harrogate"
              ? "Getting started is easier than you think. Here's your path to transformation."
              : "Your journey to a stronger body and mind starts with one simple step."}
          </p>
        </ScrollReveal>

        <StaggerContainer
          className="grid md:grid-cols-3 gap-8 md:gap-12"
          staggerDelay={0.2}
        >
          {steps.map((step, i) => (
            <StaggerItem key={i}>
              <div className="relative text-center group">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-atlas-gold/30 to-transparent" />
                )}

                {/* Icon */}
                <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-atlas-charcoal border-2 border-atlas-gold/20 text-atlas-gold mb-6 group-hover:border-atlas-gold/60 group-hover:bg-atlas-gold/10 transition-all duration-300">
                  {step.icon}
                  <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-atlas-gold text-atlas-black text-sm font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-atlas-gray leading-relaxed">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
