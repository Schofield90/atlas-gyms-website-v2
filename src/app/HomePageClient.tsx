"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function HomePageClient() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-atlas-black">
        {/* Hero */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <Image
              src="/images/PXL_20250713_095132976.MP.jpg"
              alt="Atlas Fitness"
              fill
              className="object-cover"
              priority
              quality={85}
            />
            <div className="absolute inset-0 bg-black/75" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center py-28">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <Image
                src="/images/logo-01.png"
                alt="Atlas Fitness"
                width={200}
                height={67}
                className="mx-auto h-16 md:h-20 w-auto"
                priority
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-atlas-gold font-semibold text-sm uppercase tracking-[0.3em] mb-6"
            >
              North Yorkshire&apos;s #1 Rated Fitness Studio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-6"
            >
              Transform Your Life.
              <br />
              <span className="text-gradient-gold">Choose Your Location.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-xl text-atlas-gray-light max-w-2xl mx-auto mb-4"
            >
              2,000+ locals transformed · 100+ five-star reviews
            </motion.p>

            {/* Location Cards */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="grid md:grid-cols-2 gap-6 md:gap-8 mt-16 max-w-4xl mx-auto"
            >
              {/* Harrogate Card */}
              <Link href="/harrogate" className="group block">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[3/4] border-2 border-atlas-mid/50 group-hover:border-atlas-gold/50 transition-all duration-500">
                  <Image
                    src="/images/harrogate-client-portraits/PXL_20250713_095104433.jpg"
                    alt="Atlas Fitness Harrogate"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-atlas-gold text-sm font-semibold uppercase tracking-wider">
                        Harrogate
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-atlas-gold/20 rounded-full text-xs text-atlas-gold">
                        ★ 4.9
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
                      Men & Women
                      <br />
                      <span className="text-atlas-gold">Over 30</span>
                    </h2>
                    <p className="text-atlas-gray text-sm mb-4">
                      Small group training in a supportive, welcoming
                      environment. All fitness levels welcome.
                    </p>
                    <div className="flex items-center gap-2 text-atlas-gold font-semibold group-hover:gap-3 transition-all">
                      Explore Harrogate
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>

              {/* York Card */}
              <Link href="/york" className="group block">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[3/4] border-2 border-atlas-mid/50 group-hover:border-atlas-gold/50 transition-all duration-500">
                  <Image
                    src="/images/client-portraits/PXL_20250322_100157025.jpg"
                    alt="Atlas Fitness York"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-atlas-gold text-sm font-semibold uppercase tracking-wider">
                        York
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-atlas-gold/20 rounded-full text-xs text-atlas-gold">
                        ★ 4.9
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
                      Men Only
                      <br />
                      <span className="text-atlas-gold">Over 40</span>
                    </h2>
                    <p className="text-atlas-gray text-sm mb-4">
                      Brotherhood. Mental health. Strength. A team of men who
                      have your back.
                    </p>
                    <div className="flex items-center gap-2 text-atlas-gold font-semibold group-hover:gap-3 transition-all">
                      Explore York
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-atlas-gray"
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-atlas-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Certified Trainers
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-atlas-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Results in 6 Weeks
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-atlas-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Free Consultation
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
