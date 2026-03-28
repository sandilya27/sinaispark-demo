"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LampContainer } from "@/components/ui/lamp";

export const CTASection = () => {
  return (
    <section className="relative bg-black overflow-hidden -mt-1 py-0">
      <LampContainer className="py-32">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-[10px] font-bold tracking-widest uppercase mb-8">
            <Sparkles className="w-3" />
            Begin Your Legacy
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-tight">
            Ready to Scale Your Business in <br /> 
            <span className="bg-gradient-to-r from-[#2a9d8f] via-[#5eead4] to-[#1a645c] bg-clip-text text-transparent">the Heart of Arabia?</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
            Join the ranks of elite enterprises establishing a prestigious presence in the KSA. Your journey to market leadership starts here.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Button className="h-14 px-10 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-2xl shadow-[0_10px_30px_rgba(42,157,143,0.3)] transition-all flex items-center gap-2 group">
              Start Your Expansion
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="ghost" className="h-14 px-10 text-white font-bold rounded-2xl hover:bg-white/5 border border-white/10">
              Schedule a Consultation
            </Button>
          </div>
        </motion.div>
      </LampContainer>
    </section>
  );
};
