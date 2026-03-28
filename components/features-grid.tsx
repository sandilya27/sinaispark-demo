"use client";

import React from "react";
import { motion } from "motion/react";
import { Globe, Handshake, Users, BarChart3, Lightbulb, Trophy, Key, Layers, Clock } from "lucide-react";
import BlurText from "@/components/ui/blur-text";

const FEATURES = [
  {
    title: "Regional Insight",
    description: "Deep understanding of Saudi Arabia’s business environment with solutions designed for local growth and success.",
    icon: Globe,
  },
  {
    title: "End-to-End Partnership",
    description: "Guidance at every stage—from planning and execution to sustainable business transformation.",
    icon: Handshake,
  },
  {
    title: "Client-Focused Strategies",
    description: "Your goals shape our strategies, ensuring measurable and lasting impact.",
    icon: Users,
  },
  {
    title: "Proven Excellence",
    description: "Strong history of delivering successful outcomes across diverse industries.",
    icon: BarChart3,
  },
  {
    title: "Future-Ready Solutions",
    description: "Innovative tools and approaches to help you stay ahead in a competitive market.",
    icon: Lightbulb,
  },
  {
    title: "Quality Without Compromise",
    description: "Every recommendation and solution is driven by precision and high standards.",
    icon: Trophy,
  },
  {
    title: "Trust & Transparency",
    description: "Relationships built on honesty, accountability, and long-term collaboration.",
    icon: Key,
  },
  {
    title: "Adaptive & Responsive",
    description: "Always available, ready to support your evolving needs.",
    icon: Layers,
  },
  {
    title: "Always-On Support",
    description: "Round-the-clock assistance to ensure uninterrupted business progress.",
    icon: Clock,
  },
];

export const FeaturesGrid = () => {
  return (
    <section className="bg-slate-950 py-32 relative overflow-hidden border-t border-white/5">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-teal-500/[0.03] blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <BlurText 
            text="Why Choose Sinai Spark?" 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 justify-center" 
          />
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed"
          >
            At Sinai Spark, we simplify the business setup process in Saudi Arabia with expert guidance and end-to-end support. Our team ensures compliance with local regulations, offering reliable and efficient solutions tailored to your needs.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-16">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group flex flex-col items-center text-center"
            >
              <div className="mb-6 relative">
                <div className="absolute inset-0 bg-teal-500/20 blur-2xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
                <div className="relative w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                  <feature.icon className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-teal-400 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-[280px]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
