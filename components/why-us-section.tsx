"use client";

import React from "react";
import { motion } from "motion/react";
import { MoveRight, Target, Eye, BarChart3, TrendingUp } from "lucide-react";
import BlurText from "@/components/ui/blur-text";
import { Button } from "@/components/ui/button";
import { LampContainer } from "@/components/ui/lamp";

export const WhyUsSection = () => {
  return (
    <section className="relative bg-slate-950 overflow-hidden -mt-1">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-500/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <LampContainer className="pt-32 pb-0 min-h-[500px]">
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-0 relative z-50">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950 border border-teal-500/50 text-teal-400 text-[10px] font-bold tracking-widest uppercase mb-12 shadow-[0_0_20px_rgba(42,157,143,0.2)] backdrop-blur-md"
          >
            <TrendingUp className="w-3 h-3" />
            Strategic Partner
          </motion.div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.05] drop-shadow-[0_0_15px_rgba(42,157,143,0.3)]">
            Your Strategic Gateway to <br className="hidden md:block" /> Business Success in <span className="bg-gradient-to-r from-[#2a9d8f] via-[#5eead4] to-[#1a645c] bg-clip-text text-transparent filter drop-shadow-sm">Saudi Arabia and Beyond</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-400 font-medium max-w-2xl mx-auto">
            Empowering Your Business for Lasting Success
          </p>
        </div>
      </LampContainer>

      <div className="max-w-7xl mx-auto px-6 relative z-10 pb-24">

        {/* Narrative & Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Who We Are Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="relative pl-8 border-l-2 border-teal-500/30">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-px bg-teal-500" />
                Who We Are
              </h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                Sinaispark is a premier business consulting and administrative solutions firm dedicated to helping entrepreneurs, investors, and corporations successfully establish and expand their operations in the Kingdom of Saudi Arabia.
              </p>
              <p className="text-slate-400 leading-relaxed mt-4">
                Leveraging deep expertise in regulatory frameworks, legal compliance, and administrative processes, we provide a seamless pathway to business setup and operational excellence. Our team of seasoned professionals works closely with clients to translate ideas into sustainable ventures—delivering not just services, but strategic partnerships grounded in trust, precision, and efficiency.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-6">
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">60%+</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Growth Achieved</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">90%+</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Growth Business</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Vision Column */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-white/[0.08] to-transparent border border-white/10 backdrop-blur-md relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 blur-3xl group-hover:bg-teal-500/20 transition-colors" />
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400 mb-6 font-bold">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                To empower businesses with fast, compliant, and end-to-end solutions for market entry and growth in Saudi Arabia— through expert guidance, operational support, and unwavering commitment to client success.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-white/[0.08] to-transparent border border-white/10 backdrop-blur-md relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 blur-3xl group-hover:bg-teal-500/20 transition-colors" />
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400 mb-6 font-bold">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                To be the most trusted partner for business setup and expansion in Saudi Arabia—championing innovation, efficiency, and sustainable success for enterprises across the globe.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
