"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    question: "What makes Sinai Spark's approach unique?",
    answer: "Our 'Boutique Executive' model prioritizes quality over quantity, offering bespoke strategies tailored to high-tier market entry in KSA and beyond. We combine clinical precision with prestigious strategic partnerships to ensure unparalleled success."
  },
  {
    question: "How do you ensure regulatory compliance in Saudi Arabia?",
    answer: "We leverage deep local expertise and strategic government relations to navigate the evolving KSA legal landscape with 100% precision. Our team stays ahead of regulatory changes to keep your business fully compliant and secure."
  },
  {
    question: "Which regions does Sinai Spark specialize in?",
    answer: "While our core focus is the Kingdom of Saudi Arabia, our global network spans the UAE, India, UK, and Bahrain. This allows us to provide seamless cross-border solutions for businesses looking to expand across multiple high-growth markets."
  },
  {
    question: "Can you assist with business scaling post-incorporation?",
    answer: "Yes, we provide end-to-end operational oversight. Our relationship with clients begins at the incorporation stage and continues through large-scale market expansion, talent acquisition, and long-term strategic growth."
  },
  {
    question: "What industries do you typically serve?",
    answer: "We serve a wide range of sectors including Fintech, Smart City technologies, Infrastructure, and Enterprise Services. Our adaptable framework is designed for any industry that requires high-end, strategic market entry support."
  }
];

const FAQItem = ({ faq, isOpen, toggle }: { faq: typeof FAQS[0]; isOpen: boolean; toggle: () => void }) => {
  return (
    <div className="border-b border-slate-200 dark:border-neutral-800 last:border-0">
      <button
        onClick={toggle}
        className="w-full py-6 flex items-center justify-between text-left group hover:text-teal-600 transition-colors duration-300"
      >
        <span className="text-lg md:text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-600 transition-colors">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex-shrink-0 ml-4"
        >
          <ChevronDown className={`w-6 h-6 ${isOpen ? 'text-teal-600' : 'text-slate-400 opacity-50 group-hover:opacity-100'}`} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-slate-500 dark:text-neutral-400 text-base md:text-lg leading-relaxed font-medium">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative bg-white dark:bg-black py-24 overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-neutral-800 to-transparent" />
      <div className="absolute -top-24 -left-24 w-[600px] h-[600px] bg-teal-500/[0.03] blur-[150px] rounded-full" />
      <div className="absolute -bottom-24 -right-24 w-[600px] h-[600px] bg-blue-500/[0.03] blur-[150px] rounded-full" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 text-[10px] font-bold tracking-widest uppercase mb-6 border border-teal-100 dark:border-teal-900/30"
          >
            <HelpCircle className="w-3" />
            Support & Clarity
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
            Frequently Asked <span className="bg-gradient-to-b from-[#2a9d8f] via-[#21867a] to-[#1a645c] bg-clip-text text-transparent pb-2 mt-2">Questions</span>
          </h2>
          <p className="text-slate-500 dark:text-neutral-400 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our elite strategic consulting and market entry services.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white/50 dark:bg-neutral-900/50 backdrop-blur-xl rounded-[40px] border border-slate-200/60 dark:border-neutral-800/60 shadow-[0_8px_32px_rgb(0,0,0,0.02)] p-8 md:p-12"
        >
          <div className="space-y-2">
            {FAQS.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                toggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
