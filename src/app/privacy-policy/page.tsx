import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Atlas Fitness",
  description: "Atlas Fitness privacy policy. How we collect, use, and protect your personal data.",
  alternates: {
    canonical: "https://www.atlas-gyms.co.uk/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <nav className="bg-atlas-black border-b border-atlas-mid/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/">
            <Image
              src="/images/logo-01.png"
              alt="Atlas Fitness"
              width={120}
              height={40}
              className="h-8 w-auto"
            />
          </Link>
        </div>
      </nav>

      <main className="py-16 md:py-24 bg-atlas-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-8">Privacy Policy</h1>
          <p className="text-atlas-gray mb-8">Last updated: January 2025</p>

          <div className="prose prose-invert prose-lg max-w-none space-y-8 text-atlas-gray-light">
            <section>
              <h2 className="text-xl font-bold text-atlas-white mb-3">1. Who We Are</h2>
              <p>
                Schofield Fitness Ltd (trading as Atlas Fitness, Atlas Gyms) is a company registered in
                England and Wales. We operate fitness studios in Harrogate and York, North Yorkshire.
              </p>
              <p>
                <strong className="text-atlas-white">Contact:</strong> sam@atlas-gyms.co.uk | 07490 253471
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-atlas-white mb-3">2. What Data We Collect</h2>
              <p>When you enquire, sign up, or use our services, we may collect:</p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Name, email address, and phone number</li>
                <li>Health and fitness information you provide</li>
                <li>Payment information (processed securely via third parties)</li>
                <li>Website usage data (cookies, analytics)</li>
                <li>Photos and testimonials (with your consent)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-atlas-white mb-3">3. How We Use Your Data</h2>
              <p>We use your personal data to:</p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Respond to your enquiries and book consultations</li>
                <li>Provide our fitness coaching services</li>
                <li>Send you relevant updates about your programme</li>
                <li>Improve our services and website experience</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-atlas-white mb-3">4. Legal Basis</h2>
              <p>We process your data based on:</p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li><strong className="text-atlas-white">Consent</strong> — when you submit a form or opt in to communications</li>
                <li><strong className="text-atlas-white">Contract</strong> — to deliver services you&apos;ve purchased</li>
                <li><strong className="text-atlas-white">Legitimate interest</strong> — to improve our services and marketing</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-atlas-white mb-3">5. Third-Party Services</h2>
              <p>We use the following third-party services that may process your data:</p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Facebook/Meta (advertising and analytics)</li>
                <li>Google Analytics (website analytics)</li>
                <li>LeadDec (CRM and lead management)</li>
                <li>GoTeamUp (gym management)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-atlas-white mb-3">6. Cookies</h2>
              <p>
                Our website uses cookies to improve your experience, analyse traffic, and support our
                marketing efforts. You can manage cookie preferences in your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-atlas-white mb-3">7. Data Retention</h2>
              <p>
                We retain your personal data only for as long as necessary to fulfil the purposes we
                collected it for, including legal, accounting, or reporting requirements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-atlas-white mb-3">8. Your Rights</h2>
              <p>Under UK GDPR, you have the right to:</p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Access your personal data</li>
                <li>Rectify inaccurate data</li>
                <li>Request erasure of your data</li>
                <li>Object to processing</li>
                <li>Data portability</li>
                <li>Withdraw consent at any time</li>
              </ul>
              <p className="mt-3">
                To exercise any of these rights, please contact us at{" "}
                <a href="mailto:sam@atlas-gyms.co.uk" className="text-atlas-gold hover:underline">
                  sam@atlas-gyms.co.uk
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-atlas-white mb-3">9. Contact Us</h2>
              <p>
                If you have questions about this privacy policy or how we handle your data, contact:
              </p>
              <p className="mt-2">
                Schofield Fitness Ltd<br />
                Email:{" "}
                <a href="mailto:sam@atlas-gyms.co.uk" className="text-atlas-gold hover:underline">
                  sam@atlas-gyms.co.uk
                </a>
                <br />
                Phone: 07490 253471
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
