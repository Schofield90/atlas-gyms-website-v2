"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  location?: "harrogate" | "york";
}

export function Navbar({ location }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = location
    ? [
        { href: "#about", label: "About" },
        { href: "#programme", label: "Programme" },
        { href: "#results", label: "Results" },
        { href: "#reviews", label: "Reviews" },
        { href: "#faq", label: "FAQ" },
        { href: "#contact", label: "Contact" },
      ]
    : [];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-atlas-black/95 backdrop-blur-lg shadow-lg shadow-black/20 border-b border-atlas-gold/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logo-01.png"
              alt="Atlas Fitness"
              width={120}
              height={40}
              className="h-8 md:h-10 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          {navLinks.length > 0 && (
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-atlas-gray-light hover:text-atlas-gold transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#consultation"
                className="ml-2 px-6 py-2.5 bg-atlas-gold text-atlas-black font-bold text-sm rounded-full hover:bg-atlas-gold-light transition-all duration-200 hover:scale-105"
              >
                Start Today
              </a>
            </div>
          )}

          {!location && (
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/harrogate"
                className="text-sm font-medium text-atlas-gray-light hover:text-atlas-gold transition-colors"
              >
                Harrogate
              </Link>
              <Link
                href="/york"
                className="text-sm font-medium text-atlas-gray-light hover:text-atlas-gold transition-colors"
              >
                York
              </Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-atlas-white block"
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-6 h-0.5 bg-atlas-white block"
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-atlas-white block"
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-atlas-charcoal/98 backdrop-blur-xl border-t border-atlas-gold/10"
          >
            <div className="px-4 py-6 space-y-4">
              {location ? (
                <>
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-lg font-medium text-atlas-white hover:text-atlas-gold transition-colors py-2"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="#consultation"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-center mt-4 px-6 py-3 bg-atlas-gold text-atlas-black font-bold rounded-full"
                  >
                    Start Today
                  </a>
                </>
              ) : (
                <>
                  <Link
                    href="/harrogate"
                    className="block text-lg font-medium text-atlas-white hover:text-atlas-gold transition-colors py-2"
                  >
                    Harrogate
                  </Link>
                  <Link
                    href="/york"
                    className="block text-lg font-medium text-atlas-white hover:text-atlas-gold transition-colors py-2"
                  >
                    York
                  </Link>
                </>
              )}
              <Link
                href="/"
                className="block text-sm text-atlas-gray hover:text-atlas-gold transition-colors py-2"
              >
                ← All Locations
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
