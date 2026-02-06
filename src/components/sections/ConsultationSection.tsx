"use client";

import { ScrollReveal } from "@/components/ScrollReveal";

interface ConsultationSectionProps {
  location: "harrogate" | "york";
}

const formData = {
  harrogate: {
    formId: "KkYE0opNxr591fvjB2TZ",
    title: "Ready to Start Your Transformation?",
    subtitle: "Book your free consultation today. No pressure, no commitment — just an honest conversation about your goals.",
    benefits: [
      "Free fitness & nutrition assessment",
      "Personalised programme recommendation",
      "Tour our facility & meet the team",
    ],
  },
  york: {
    formId: "pOstBoRnEy5EkPjKVbqG",
    title: "Ready to Join the Brotherhood?",
    subtitle: "Take the first step towards better physical and mental health. Book a free consultation to meet the team.",
    benefits: [
      "Meet other men in the programme",
      "Discuss your physical & mental health goals",
      "Experience our supportive team culture",
    ],
  },
};

export function ConsultationSection({ location }: ConsultationSectionProps) {
  const data = formData[location];

  return (
    <section id="consultation" className="py-20 md:py-28 bg-atlas-charcoal relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-atlas-gold/5 via-transparent to-atlas-gold/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Content */}
          <ScrollReveal>
            <div className="lg:sticky lg:top-28">
              <p className="text-atlas-gold font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                Limited Spots Available
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
                {data.title}
              </h2>
              <p className="text-atlas-gray text-lg mb-8 leading-relaxed">
                {data.subtitle}
              </p>

              <div className="space-y-4 mb-8">
                {data.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-atlas-gold/20 flex items-center justify-center">
                      <svg className="w-3.5 h-3.5 text-atlas-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-atlas-gray-light">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Social proof */}
              <div className="flex items-center gap-4 p-4 bg-atlas-dark rounded-xl border border-atlas-mid/50">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className="w-10 h-10 rounded-full bg-atlas-gold/20 border-2 border-atlas-charcoal flex items-center justify-center text-atlas-gold text-xs font-bold"
                    >
                      {String.fromCharCode(64 + n)}
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <p className="font-semibold">Next intake starting soon</p>
                  <p className="text-atlas-gray">
                    {location === "harrogate" ? "300+" : "150+"} members already
                    training
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right - Form */}
          <ScrollReveal direction="right">
            <div className="bg-atlas-dark rounded-2xl border border-atlas-mid/50 overflow-hidden">
              <div className="p-6 border-b border-atlas-mid/50">
                <h3 className="font-bold text-lg">
                  Book Your Free Consultation —{" "}
                  {location === "harrogate" ? "Harrogate" : "York"}
                </h3>
                <p className="text-sm text-atlas-gray mt-1">
                  Fill in your details and we&apos;ll be in touch within 24 hours.
                </p>
              </div>

              <div className="leaddec-form p-2">
                <iframe
                  src={`https://link.leaddec.com/widget/form/${data.formId}`}
                  style={{ width: "100%", height: "450px", border: "none", borderRadius: "8px" }}
                  id={`inline-${data.formId}`}
                  data-layout='{"id":"INLINE"}'
                  data-trigger-type="alwaysShow"
                  data-activation-type="alwaysActivated"
                  data-deactivation-type="neverDeactivate"
                  data-form-name={`${location} lead form`}
                  data-height="450"
                  data-layout-iframe-id={`inline-${data.formId}`}
                  data-form-id={data.formId}
                  title={`${location} lead form`}
                  sandbox="allow-forms allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                />
              </div>

              <div className="p-4 border-t border-atlas-mid/50">
                <p className="text-xs text-atlas-gray text-center">
                  By submitting this form, you agree to our{" "}
                  <a href="/privacy-policy" className="text-atlas-gold hover:underline">
                    Privacy Policy
                  </a>
                  . We respect your privacy and will only contact you about your
                  consultation. No spam, ever.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
