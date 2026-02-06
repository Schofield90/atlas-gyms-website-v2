"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Script from "next/script";

export function ThankYouPage() {
  return (
    <>
      <main className="min-h-screen bg-atlas-black flex items-center justify-center px-4">
        <div className="max-w-lg mx-auto text-center py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="inline-block mb-8">
              <Image
                src="/images/logo-01.png"
                alt="Atlas Fitness"
                width={160}
                height={53}
                className="h-12 w-auto mx-auto"
              />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="w-20 h-20 rounded-full bg-atlas-gold/20 flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-atlas-gold"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
              You&apos;re In! 🎉
            </h1>
            <p className="text-atlas-gray-light text-lg mb-6 leading-relaxed">
              Thanks for taking the first step towards your transformation. 
              One of our team will be in touch within 24 hours to book your 
              free consultation.
            </p>

            <div className="bg-atlas-charcoal rounded-xl p-6 border border-atlas-mid/50 mb-8 text-left">
              <h3 className="font-bold mb-3">What happens next?</h3>
              <div className="space-y-3 text-sm text-atlas-gray">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-atlas-gold text-atlas-black text-xs font-bold flex items-center justify-center mt-0.5">
                    1
                  </span>
                  <p>We&apos;ll call or text you to arrange your free consultation</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-atlas-gold text-atlas-black text-xs font-bold flex items-center justify-center mt-0.5">
                    2
                  </span>
                  <p>You&apos;ll visit the gym, meet the team, and discuss your goals</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-atlas-gold text-atlas-black text-xs font-bold flex items-center justify-center mt-0.5">
                    3
                  </span>
                  <p>We&apos;ll create a personalised plan to get you started</p>
                </div>
              </div>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-atlas-gold font-semibold hover:text-atlas-gold-light transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Back to Atlas Fitness
            </Link>
          </motion.div>
        </div>
      </main>

      {/* Track Lead conversion */}
      <Script
        id="fb-lead-conversion"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            if (typeof fbq !== 'undefined') {
              fbq('track', 'Lead');
            }
          `,
        }}
      />
    </>
  );
}
