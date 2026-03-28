"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Globe2, Building2, Landmark, Compass, ChevronRight, CheckCircle2 } from "lucide-react";
import BlurText from "@/components/ui/blur-text";
import Image from "next/image";

const FlagKSA = () => (
  <svg viewBox="0 0 3 2" className="w-10 h-6 rounded-sm shadow-sm border border-slate-200/50">
    <rect width="3" height="2" fill="#006C35" />
    <path d="M0.8 1.4 L2.2 1.4" stroke="white" strokeWidth="0.1" />
  </svg>
);

const FlagUAE = () => (
  <svg viewBox="0 0 600 300" className="w-10 h-6 rounded-sm shadow-sm border border-slate-200/50">
    <rect width="600" height="300" fill="white" />
    <rect width="150" height="300" fill="#FF0000" />
    <rect x="150" width="450" height="100" fill="#00732F" />
    <rect x="150" y="200" width="450" height="100" fill="black" />
  </svg>
);

const FlagIndia = () => (
  <svg viewBox="0 0 900 600" className="w-10 h-6 rounded-sm shadow-sm border border-slate-200/50">
    <rect width="900" height="200" fill="#FF9933"/>
    <rect y="200" width="900" height="200" fill="#FFFFFF"/>
    <rect y="400" width="900" height="200" fill="#138808"/>
    <circle cx="450" cy="300" r="40" fill="none" stroke="#000080" strokeWidth="10"/>
  </svg>
);

const FlagUK = () => (
  <svg viewBox="0 0 60 30" className="w-10 h-6 rounded-sm shadow-sm border border-slate-200/50">
    <rect width="60" height="30" fill="#012169"/>
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="white" strokeWidth="6"/>
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="3"/>
    <path d="M30,0 L30,30 M0,15 L60,15" stroke="white" strokeWidth="10"/>
    <path d="M30,0 L30,30 M0,15 L60,15" stroke="#C8102E" strokeWidth="6"/>
  </svg>
);

const FlagBahrain = () => (
  <svg viewBox="0 0 5 3" className="w-10 h-6 rounded-sm shadow-sm border border-slate-200/50">
    <rect width="5" height="3" fill="#CE1126"/>
    <rect width="1.25" height="3" fill="white"/>
    <path d="M1.25,0 L1.6,0.25 L1.25,0.5 L1.6,0.75 L1.25,1 L1.6,1.25 L1.25,1.5 L1.6,1.75 L1.25,2 L1.6,2.25 L1.25,2.5 L1.6,2.75 L1.25,3" fill="white"/>
  </svg>
);

const LOCATIONS = [
  { 
    country: "Saudi Arabia", 
    city: "Riyadh & Jeddah", 
    flag: FlagKSA,
    description: "Our strategic gateway for KSA's Vision 2030 initiatives, delivering cutting-edge tech solutions to government and enterprise sectors.",
    process: ["Local Market Analysis", "Regulatory Compliance", "Strategic Partnership", "Go-to-Market Execution"],
    image: "/images/locations/saudi.png"
  },
  { 
    country: "United Arab Emirates", 
    city: "Dubai & Abu Dhabi", 
    flag: FlagUAE,
    description: "The innovation hub for our Middle East expansion, specializing in smart city technologies and high-end digital services.",
    process: ["Business Incorporation", "Talent Acquisition", "Prototype Validation", "Scalable Growth"],
    image: "/images/locations/uae.png"
  },
  { 
    country: "India", 
    city: "Mumbai & Bangalore", 
    flag: FlagIndia,
    description: "Our core engineering and R&D engine, leveraging a vast talent pool to drive global product development and technical excellence.",
    process: ["R&D Initialization", "Agile Development", "Quality Assurance", "Global Deployment"],
    image: "/images/locations/india.png"
  },
  { 
    country: "United Kingdom", 
    city: "London", 
    flag: FlagUK,
    description: "Our European headquarters, focusing on financial technology integration and Western market expansion strategies.",
    process: ["Market Penetration", "Financial Compliance", "Brand Localization", "Operational Excellence"],
    image: "/images/locations/uk.png"
  },
  { 
    country: "Bahrain", 
    city: "Manama", 
    flag: FlagBahrain,
    description: "A pivotal node for regional trade and cloud infrastructure, supporting our specialized logistics and fintech services.",
    process: ["Infrastructure Setup", "Logistics Integration", "Service Optimization", "Regional Support"],
    image: "/images/locations/bahrain.png"
  },
];

const CountryCard = ({ loc }: { loc: typeof LOCATIONS[0] }) => (
  <div className="w-[350px] h-full flex flex-col bg-white border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.04)] rounded-3xl overflow-hidden group/card hover:shadow-2xl hover:border-teal-200 transition-all duration-500">
    <div className="relative h-44 w-full overflow-hidden">
      <Image 
        src={loc.image} 
        alt={loc.country}
        fill
        className="object-cover group-hover/card:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
      <div className="absolute bottom-4 left-6 flex items-center gap-3">
        <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100 group-hover/card:scale-110 transition-transform">
          <loc.flag />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">{loc.country}</h3>
          <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">{loc.city}</p>
        </div>
      </div>
    </div>

    <div className="p-6 space-y-6 flex-1 flex flex-col justify-between">
      <div className="space-y-6">
        <p className="text-sm text-slate-600 leading-relaxed font-medium whitespace-normal">
          {loc.description}
        </p>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px flex-1 bg-slate-100" />
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">Our Process</span>
            <div className="h-px flex-1 bg-slate-100" />
          </div>
          
          <div className="grid grid-cols-1 gap-2.5">
            {loc.process.map((step, i) => (
              <div key={i} className="flex items-center gap-2.5 group/step">
                <div className="flex-shrink-0 w-4 h-4 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center group-hover/card:bg-teal-500 group-hover/card:border-teal-500 transition-colors">
                  <CheckCircle2 className="w-2.5 h-2.5 text-teal-600 group-hover/card:text-white transition-colors" />
                </div>
                <span className="text-xs font-bold text-slate-700 whitespace-normal">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const GlobalPresence = () => {
  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-[10px] font-bold tracking-widest uppercase mb-6 border border-teal-100"
          >
            Regional Excellence
          </motion.div>
          <BlurText 
            text="Our Global Network" 
            className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4 justify-center" 
          />
        </div>

        {/* Marquee Section */}
        <div className="relative mt-8 group/marquee">
          <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-slate-50 to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-slate-50 to-transparent z-20 pointer-events-none" />
          
          <div className="overflow-hidden flex gap-8 py-10">
            <div
              className="flex gap-12 whitespace-nowrap min-w-max items-stretch animate-marquee group-hover/marquee:[animation-play-state:paused]"
            >
              {[...LOCATIONS, ...LOCATIONS, ...LOCATIONS].map((loc, idx) => (
                <CountryCard key={idx} loc={loc} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
