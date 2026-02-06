import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-atlas-black border-t border-atlas-mid/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Image
              src="/images/logo-01.png"
              alt="Atlas Fitness"
              width={140}
              height={47}
              className="h-10 w-auto mb-4"
            />
            <p className="text-atlas-gray text-sm leading-relaxed">
              Transforming lives through professional fitness coaching and
              supportive community. 2,000+ locals transformed across North
              Yorkshire.
            </p>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-atlas-gold font-bold text-sm uppercase tracking-wider mb-4">
              Locations
            </h4>
            <div className="space-y-3 text-sm text-atlas-gray">
              <div>
                <Link href="/harrogate" className="text-atlas-white hover:text-atlas-gold transition-colors font-medium">
                  Atlas Harrogate
                </Link>
                <p className="mt-0.5">Unit 7 Claro Court Business Centre, HG1 4BA</p>
                <p>Men & Women over 30</p>
              </div>
              <div>
                <Link href="/york" className="text-atlas-white hover:text-atlas-gold transition-colors font-medium">
                  Atlas York
                </Link>
                <p className="mt-0.5">4 Auster Road, YO30 4XD</p>
                <p>Men over 40</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-atlas-gold font-bold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <div className="space-y-2 text-sm text-atlas-gray">
              <a
                href="tel:+447490253471"
                className="block hover:text-atlas-gold transition-colors"
              >
                07490 253471
              </a>
              <a
                href="mailto:sam@atlas-gyms.co.uk"
                className="block hover:text-atlas-gold transition-colors"
              >
                sam@atlas-gyms.co.uk
              </a>
            </div>
            <div className="mt-4">
              <Link
                href="/privacy-policy"
                className="text-sm text-atlas-gray hover:text-atlas-gold transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-atlas-mid/50 text-center text-xs text-atlas-gray">
          <p>
            © {new Date().getFullYear()} Schofield Fitness Ltd trading as Atlas
            Fitness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
