"use client";

import React from "react";
import CountUp from "@/components/ui/count-up";
import { motion } from "motion/react";

const stats = [
  {
    value: 1500,
    label: "HAPPY CLIENTS",
    suffix: "+",
  },
  {
    value: 8,
    label: "INTERNATIONAL PRESENCE",
    suffix: "+",
  },
  {
    value: 35,
    label: "SKILLED PROFESSIONALS",
    suffix: "+",
  },
  {
    value: 7,
    label: "YEARS OF EXPERIENCE",
    suffix: "+",
  },
];

export const StatsSection = () => {
  return (
    <section className="relative z-20 mt-[-40px] pt-14 pb-20 bg-slate-950 rounded-t-[2.5rem] md:rounded-t-[3.5rem] overflow-hidden">
      {/* Seamless transition glow */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-teal-500/10 to-transparent pointer-events-none" />
      
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="flex items-center mb-3">
                <CountUp
                  to={stat.value}
                  duration={2.5}
                  className="text-5xl md:text-7xl font-bold bg-gradient-to-b from-[#2a9d8f] via-[#21867a] to-[#1a645c] bg-clip-text text-transparent"
                />
                <span className="text-4xl md:text-6xl font-bold bg-gradient-to-b from-[#2a9d8f] via-[#21867a] to-[#1a645c] bg-clip-text text-transparent ml-1 select-none -translate-y-[0.05em]">
                  {stat.suffix}
                </span>
              </div>
              <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-slate-400 uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
