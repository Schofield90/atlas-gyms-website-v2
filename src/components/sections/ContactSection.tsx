"use client";

import { ScrollReveal } from "@/components/ScrollReveal";

interface ContactSectionProps {
  location: "harrogate" | "york";
}

const contactData = {
  harrogate: {
    address: "Unit 7 Claro Court Business Centre",
    city: "Harrogate, HG1 4BA",
    detail: "Men & Women over 30",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2350.5!2d-1.5418!3d53.9906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDU5JzI2LjIiTiAxwrAzMicyOS41Ilc!5e0!3m2!1sen!2suk!4v1",
  },
  york: {
    address: "4 Auster Road",
    city: "York, YO30 4XD",
    detail: "Men over 40 only",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2350.5!2d-1.0863!3d53.9897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDU5JzIyLjkiTiAxwrAwNScxMC43Ilc!5e0!3m2!1sen!2suk!4v1",
  },
};

export function ContactSection({ location }: ContactSectionProps) {
  const data = contactData[location];

  return (
    <section id="contact" className="py-20 md:py-28 bg-atlas-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            Get In Touch
          </h2>
          <p className="text-atlas-gray text-lg max-w-2xl mx-auto">
            Ready to start? Have questions? We&apos;d love to hear from you.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact details */}
          <ScrollReveal>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-atlas-gold/10 text-atlas-gold flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">
                    {location === "harrogate" ? "Harrogate" : "York"} Location
                  </h4>
                  <p className="text-atlas-gray">{data.address}</p>
                  <p className="text-atlas-gray">{data.city}</p>
                  <p className="text-atlas-gold font-semibold text-sm mt-1">
                    {data.detail}
                  </p>
                  <p className="text-atlas-gray text-sm mt-1">
                    Easy parking available
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-atlas-gold/10 text-atlas-gold flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone</h4>
                  <a
                    href="tel:+447490253471"
                    className="text-atlas-gray hover:text-atlas-gold transition-colors"
                  >
                    07490 253471
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-atlas-gold/10 text-atlas-gold flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  <a
                    href="mailto:sam@atlas-gyms.co.uk"
                    className="text-atlas-gray hover:text-atlas-gold transition-colors"
                  >
                    sam@atlas-gyms.co.uk
                  </a>
                </div>
              </div>

              {/* Opening hours */}
              <div className="p-6 bg-atlas-charcoal rounded-xl border border-atlas-mid/50 mt-8">
                <h4 className="font-bold mb-3">Opening Hours</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-atlas-gray">Monday - Friday</span>
                    <span>06:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-atlas-gray">Saturday</span>
                    <span>07:00 - 13:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-atlas-gray">Sunday</span>
                    <span className="text-atlas-gray">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Map */}
          <ScrollReveal direction="right">
            <div className="rounded-2xl overflow-hidden h-[400px] lg:h-full min-h-[400px] border border-atlas-mid/50">
              <iframe
                src={data.mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Atlas Fitness ${location} map`}
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
