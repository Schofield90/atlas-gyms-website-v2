"use client";

import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

interface ProgrammeSectionProps {
  location: "harrogate" | "york";
}

const programmeData = {
  harrogate: {
    title: "The 6-Week Kickstart Programme",
    subtitle: "Everything you need to transform your health and build lasting habits",
    pillars: [
      {
        icon: "🥗",
        title: "Smart Nutrition",
        description: "No restrictive diets. Learn sustainable eating habits that fit your life.",
        features: [
          "Personalised macro guidance",
          "Flexible meal planning",
          "Weekly nutrition check-ins",
          "Recipe suggestions & tips",
        ],
      },
      {
        icon: "💪",
        title: "Effective Training",
        description: "Small group PT sessions designed to build strength, confidence, and proper form.",
        features: [
          "3 sessions per week (18 total)",
          "Small group classes",
          "Progressive programme design",
          "Form correction & guidance",
        ],
      },
      {
        icon: "📊",
        title: "Daily Accountability",
        description: "Your coach keeps you on track with check-ins, monitoring, and motivation.",
        features: [
          "Weekly progress reviews",
          "WhatsApp support group",
          "Habit tracking system",
          "Mindset coaching",
        ],
      },
    ],
  },
  york: {
    title: "The 6-Week Brotherhood Challenge",
    subtitle: "Transform your body and mind alongside a team of men who have your back",
    pillars: [
      {
        icon: "🥗",
        title: "Smart Nutrition",
        description: "No restrictive diets. Simple, sustainable habits that fit a real bloke's lifestyle.",
        features: [
          "Personalised macro guidance",
          "Flexible meal planning",
          "Weekly nutrition check-ins",
          "Recipe suggestions & tips",
        ],
      },
      {
        icon: "💪",
        title: "Team Training",
        description: "Train together. Push each other. Build strength through brotherhood.",
        features: [
          "Unlimited group PT sessions",
          "Partner & group exercises",
          "12 men per session",
          "Celebrate wins together",
        ],
      },
      {
        icon: "🤝",
        title: "Brotherhood Support",
        description: "Never feel alone. WhatsApp group and team culture that extends beyond the gym.",
        features: [
          "24/7 WhatsApp brotherhood",
          "Mental health check-ins",
          "Team challenges & goals",
          "Social events & meetups",
        ],
      },
    ],
  },
};

export function ProgrammeSection({ location }: ProgrammeSectionProps) {
  const data = programmeData[location];

  return (
    <section id="programme" className="py-20 md:py-28 bg-atlas-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-atlas-gold font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            Our Programme
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            {data.title}
          </h2>
          <p className="text-atlas-gray text-lg max-w-2xl mx-auto">
            {data.subtitle}
          </p>
        </ScrollReveal>

        <StaggerContainer
          className="grid md:grid-cols-3 gap-8"
          staggerDelay={0.15}
        >
          {data.pillars.map((pillar, i) => (
            <StaggerItem key={i}>
              <div className="h-full p-8 bg-atlas-dark rounded-2xl border border-atlas-mid/50 hover:border-atlas-gold/30 transition-all duration-300 group">
                <div className="text-4xl mb-4">{pillar.icon}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-atlas-gold transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-atlas-gray mb-6 text-sm leading-relaxed">
                  {pillar.description}
                </p>
                <ul className="space-y-3">
                  {pillar.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-atlas-gray-light">
                      <svg className="w-4 h-4 text-atlas-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal className="text-center mt-12">
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-atlas-gold text-atlas-gold font-bold rounded-full hover:bg-atlas-gold hover:text-atlas-black transition-all duration-300"
          >
            Learn More & Get Started
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
