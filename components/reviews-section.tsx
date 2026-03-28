"use client";

import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

export function ReviewsSection() {
  const testimonials = [
    {
      quote:
        "The attention to detail and professional approach to our digital strategy was beyond anything we've experienced previously. Truly a premium experience.",
      name: "James Wilson",
      designation: "CEO at Global Nexus",
      src: "/images/testimonials/ceo.png",
    },
    {
      quote:
        "Their ability to translate complex concepts into stunning visual narratives is unparalleled. They didn't just meet our expectations; they redefined them.",
      name: "Sarah Jenkins",
      designation: "Creative Director at Studio Spark",
      src: "/images/testimonials/designer.png",
    },
    {
      quote:
        "Seamless integration, robust performance, and an aesthetic that perfectly captures our brand's forward-thinking nature. Highly recommended.",
      name: "Michael Chen",
      designation: "Technical Founder at Innovate Systems",
      src: "/images/testimonials/expert.png",
    },
  ];

  return (
    <section className="relative bg-white dark:bg-black py-24 overflow-hidden">
      {/* Theme Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-200 dark:via-neutral-800 to-transparent" />
      <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-teal-500/[0.03] blur-[120px] rounded-full" />
      <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-blue-500/[0.03] blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="mb-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-black dark:text-white mb-6 tracking-tight">
            Trusted by Industry <span className="bg-gradient-to-b from-[#2a9d8f] via-[#21867a] to-[#1a645c] bg-clip-text text-transparent">Leaders</span>
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
            Hear from the partners and visionaries who have experienced our approach firsthand.
          </p>
        </div>
        <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
      </div>
    </section>
  );
}
