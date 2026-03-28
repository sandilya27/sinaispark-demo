"use client";

import React from "react";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Highlighter } from "@/components/ui/highlighter";
import BlurText from "@/components/ui/blur-text";
import GlareHover from "@/components/ui/glare-hover";

export const HeroSection = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-start overflow-hidden bg-[#fafafc] text-slate-900 px-6 pt-32">
      {/* Ripple Grid Background Layer */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <BackgroundRippleEffect
          rows={40}
          cols={50}
          cellSize={55}
        />
        {/* Soft radial overlay for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#fafafc_100%)]" />
      </div>

      {/* Premium Content Layer */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: 1,
            scale: 1,
            borderColor: ["rgba(20, 184, 166, 0.1)", "rgba(20, 184, 166, 0.3)", "rgba(20, 184, 166, 0.1)"],
            boxShadow: [
              "0 0 0px rgba(20, 184, 166, 0)",
              "0 0 15px rgba(20, 184, 166, 0.15)",
              "0 0 0px rgba(20, 184, 166, 0)"
            ]
          }}
          whileHover={{
            scale: 1.05,
            backgroundColor: "rgba(20, 184, 166, 0.08)",
            transition: { duration: 0.2 }
          }}
          transition={{
            opacity: { duration: 1 },
            scale: { duration: 1 },
            borderColor: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
          className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/5 border border-teal-500/10 text-teal-700 text-[10px] font-bold tracking-widest uppercase mb-6 backdrop-blur-md cursor-default overflow-hidden group"
        >
          {/* Executive Shimmer Effect */}
          <motion.div
            animate={{
              left: ["-100%", "200%"]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 4,
              ease: "easeInOut"
            }}
            className="absolute top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] pointer-events-none"
          />
          <Sparkles className="h-3 w-3 text-teal-500" />
          <span>Sinai Spark • Premier KSA Partner</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[1.05] text-slate-900 flex flex-col items-center">
          <BlurText
            as="span"
            text="Start your business in"
            delay={50}
            animateBy="words"
            direction="bottom"
          />
          <BlurText
            as="span"
            text="Saudi Arabia"
            delay={150}
            animateBy="words"
            direction="bottom"
            className="block mt-2"
            spanClassName="bg-gradient-to-b from-[#2a9d8f] via-[#21867a] to-[#1a645c] bg-clip-text text-transparent pb-2"
          />
          <BlurText
            as="span"
            text="with 100% Compliance"
            delay={50}
            animateBy="words"
            direction="bottom"
          />
        </h1>

        <div className="text-lg md:text-2xl text-slate-600 max-w-4xl mx-auto mb-14 leading-relaxed font-medium flex flex-wrap justify-center gap-x-2">
          <BlurText text="Sinai Spark is your" delay={30} />
          <Highlighter action="highlight" color="#2a9d8f33" padding={1} iterations={1} animationDuration={1200} multiline={true}>
            <BlurText as="span" text="trusted partner" delay={180} />
          </Highlighter>
          <BlurText text="for setting up and managing businesses in" delay={280} />
          <Highlighter action="underline" color="#2a9d8f" padding={3} iterations={1} animationDuration={1200} multiline={true}>
            <BlurText as="span" text="Saudi Arabia" delay={480} />
          </Highlighter>
          <BlurText text=". We handle the complexity, you" delay={580} />
          <Highlighter action="highlight" color="#2a9d8f33" padding={1} iterations={1} animationDuration={1400} multiline={true}>
            <BlurText as="span" text="focus on the vision" delay={750} />
          </Highlighter>
          <BlurText text="." delay={850} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <GlareHover borderRadius="1rem" glareOpacity={0.3} className="rounded-2xl">
            <Button size="lg" className="group h-16 px-12 text-xl bg-gradient-to-r from-[#2a9d8f] via-[#21867a] to-[#1a645c] hover:from-[#32b2a4] hover:via-[#2a9d8f] hover:to-[#21867a] text-white rounded-2xl shadow-[0_20px_40px_rgba(42,157,143,0.2)] transition-all duration-300">
              Consult Our Experts
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </GlareHover>
          <Button size="lg" variant="outline" className="h-16 px-12 text-xl border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-2xl shadow-sm transition-all duration-300">
            Explore Services
          </Button>
        </motion.div>
      </div>
      {/* Spacing buffer for transition */}
      <div className="h-20 w-full" />
    </section>
  );
};
