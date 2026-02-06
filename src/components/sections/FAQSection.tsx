"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

interface FAQSectionProps {
  location: "harrogate" | "york";
}

const faqData = {
  harrogate: [
    {
      q: "What if I'm a complete beginner?",
      a: "Perfect! Our programme is specifically designed for beginners. Every exercise can be modified to your current fitness level, and our coaches will ensure you learn proper form from day one. You won't be the unfittest person there — we promise.",
    },
    {
      q: "How many people are in each session?",
      a: "We keep our sessions small to ensure you get plenty of personal attention while still enjoying the motivation of training with others. It's the perfect balance between group energy and individual coaching.",
    },
    {
      q: "What's included in the 6-week programme?",
      a: "Your programme includes 18 small group training sessions (3 per week), personalised nutrition guidance, weekly progress check-ins, WhatsApp support group access, and ongoing accountability coaching. Everything you need to succeed.",
    },
    {
      q: "Do I need to follow a strict diet?",
      a: "Absolutely not! We focus on sustainable nutrition habits that fit your lifestyle. You'll learn how to make better choices without giving up the foods you love. No meal prep stress, no food guilt.",
    },
    {
      q: "I'm nervous about joining. Is that normal?",
      a: "Completely normal — almost every member says the same thing! But here's the truth: every single person in there felt exactly the same way on their first day. Within minutes you'll realise everyone's friendly, supportive, and just focused on getting better.",
    },
    {
      q: "What if I can't make every session?",
      a: "Life happens! We offer flexible session times throughout the week so you can find slots that work for your schedule. Our coaches will help you stay on track even when you can't make it to every single session.",
    },
  ],
  york: [
    {
      q: "Is this really a safe space to talk about mental health?",
      a: "Absolutely. Many of our members initially came to improve their mental wellbeing. We've created an environment where men support each other without judgment. You're never forced to share, but when you're ready, you'll find understanding brothers who've been there too.",
    },
    {
      q: "How many men are in each session?",
      a: "We train in groups of 12 men per session. This creates the perfect balance — small enough for personal attention and real connections, large enough for that powerful team atmosphere where everyone pushes each other.",
    },
    {
      q: "What's included in the 6-week programme?",
      a: "Your programme includes unlimited group personal training sessions, personalised nutrition guidance, weekly progress check-ins, 24/7 WhatsApp brotherhood support, and ongoing accountability coaching. Train as much as you want.",
    },
    {
      q: "Do I need to follow a strict diet?",
      a: "No restrictive diets required! We focus on sustainable nutrition habits that fit a real bloke's lifestyle. You'll learn how to make better choices without giving up the foods you love.",
    },
    {
      q: "What makes this different from a regular gym?",
      a: "Everything. No mirrors, no egos, no isolation. You train as part of a team, with coaches who know your name and brothers who have your back. We focus on mental health as much as physical fitness. Plus, our WhatsApp group means you're supported 24/7.",
    },
    {
      q: "I haven't exercised in years. Can I still join?",
      a: "That's exactly who we're built for. Many of our strongest members hadn't trained in decades before joining. Our coaches will meet you where you are and build you up progressively. Every exercise is scalable.",
    },
  ],
};

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-atlas-mid/50 rounded-xl overflow-hidden hover:border-atlas-gold/30 transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left"
      >
        <span className="font-semibold text-base md:text-lg pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-atlas-gold/10 text-atlas-gold flex items-center justify-center"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6 text-atlas-gray leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection({ location }: FAQSectionProps) {
  const faqs = faqData[location];

  return (
    <section id="faq" className="py-20 md:py-28 bg-atlas-black">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-atlas-gold font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            Got Questions?
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            Frequently Asked Questions
          </h2>
        </ScrollReveal>

        <StaggerContainer className="space-y-4" staggerDelay={0.1}>
          {faqs.map((faq, i) => (
            <StaggerItem key={i}>
              <FAQItem question={faq.q} answer={faq.a} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
