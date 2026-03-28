"use client";

import React from "react";
import { motion } from "motion/react";
import { Search, Lightbulb, Rocket, ShieldCheck } from "lucide-react";

const STEPS = [
  {
    icon: Search,
    title: "Discovery",
    description: "In-depth market analysis and regulatory research to identify your ideal entry pathway.",
    detail: "Phase 01"
  },
  {
    icon: Lightbulb,
    title: "Strategy",
    description: "Custom-tailored business models and compliance frameworks built for local success.",
    detail: "Phase 02"
  },
  {
    icon: Rocket,
    title: "Implementation",
    description: "Seamless entity establishment, licensing, and operational setup by our expert team.",
    detail: "Phase 03"
  },
  {
    icon: ShieldCheck,
    title: "Excellence",
    description: "Ongoing operational oversight and strategic scaling to maintain market leadership.",
    detail: "Phase 04"
  }
];

export const StrategicProcess = () => {
  return (
    <section className="bg-white dark:bg-black py-24 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-neutral-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 text-[10px] font-bold tracking-widest uppercase mb-6 border border-teal-100 dark:border-teal-900/30"
          >
            The Sinai Standard
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
            Our Strategic <span className="bg-gradient-to-b from-[#2a9d8f] via-[#21867a] to-[#1a645c] bg-clip-text text-transparent pb-2 mt-2">Methodology</span>
          </h2>
          <p className="text-slate-500 dark:text-neutral-400 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            A proven 4-phase framework designed to navigate the complexities of international expansion with absolute precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[32px] left-0 w-full h-[2px] pointer-events-none">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-teal-100 dark:via-teal-900/30 to-transparent border-t-2 border-dashed border-teal-500/20" />
          </div>
          
          {STEPS.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="relative group"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-neutral-800 flex items-center justify-center text-teal-600 dark:text-teal-400 transition-all duration-500 group-hover:scale-110 group-hover:border-teal-500 group-hover:shadow-[0_0_30px_rgba(42,157,143,0.15)] mb-8 relative z-10 shadow-sm">
                  <step.icon className="w-7 h-7" />
                  <span className="absolute -top-3 -right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-500 text-white shadow-lg">
                    {step.detail}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-neutral-400 font-medium leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
