"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface StickyCTAProps {
  label?: string;
  href?: string;
}

export function StickyCTA({
  label = "Start Your Transformation",
  href = "#consultation",
}: StickyCTAProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
        >
          <div className="bg-atlas-charcoal/95 backdrop-blur-xl border-t border-atlas-gold/20 px-4 py-3">
            <a
              href={href}
              className="block w-full text-center py-3.5 bg-atlas-gold text-atlas-black font-bold text-base rounded-full hover:bg-atlas-gold-light transition-all active:scale-95"
            >
              {label} →
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
