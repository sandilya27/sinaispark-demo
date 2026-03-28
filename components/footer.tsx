"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Twitter, Linkedin, Instagram, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

const FOOTER_LINKS = [
  {
    title: "Services",
    links: [
      { name: "Business Incorporation", href: "#" },
      { name: "Legal & Regulatory", href: "#" },
      { name: "Property Management", href: "#" },
      { name: "Corporate Events", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "#" },
      { name: "Our Team", href: "#" },
      { name: "Our Mission", href: "#" },
      { name: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Blogs", href: "#" },
      { name: "Newsroom", href: "#" },
      { name: "Case Studies", href: "#" },
      { name: "Market Insights", href: "#" },
    ],
  },
];

const SOCIAL_LINKS = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export const Footer = () => {
  return (
    <footer className="relative bg-slate-50 dark:bg-[#050505] pt-24 pb-12 overflow-hidden border-t border-slate-200/60 dark:border-neutral-800/60">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-500/[0.03] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-8">
            <Link href="/" className="inline-block">
              <div className="relative h-12 w-48">
                <Image
                  src="/images/Logo web.png"
                  alt="Sinai Spark Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-slate-500 dark:text-neutral-400 text-lg leading-relaxed max-w-md font-medium">
              Empowering global visionaries to establish a prestigious presence in the Kingdom of Saudi Arabia through bespoke strategic excellence.
            </p>
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex items-center justify-center text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:border-teal-200 dark:hover:border-teal-900 transition-all duration-300 shadow-sm"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {FOOTER_LINKS.map((column) => (
              <div key={column.title} className="space-y-6">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-[0.2em]">
                  {column.title}
                </h4>
                <ul className="space-y-4">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-slate-500 dark:text-neutral-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-300 text-base font-medium flex items-center group/link"
                      >
                        {link.name}
                        <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover/link:opacity-100 transition-all -translate-y-0.5 group-hover/link:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-t border-slate-200/60 dark:border-neutral-800/60">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-900/10 flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-all duration-500">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Riyadh HQ</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Olaya Towers, Kingdom of Saudi Arabia</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-900/10 flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-all duration-500">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Inquiries</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">executive@sinaispark.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-900/10 flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-all duration-500">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Concierge</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">+966 (0) 55  spark 24</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-200/60 dark:border-neutral-800/60 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm font-medium text-slate-400">
            © {new Date().getFullYear()} Sinai Spark. All rights reserved. Providing Excellence in the Heart of KSA.
          </p>
          <div className="flex items-center gap-8">
            <Link href="#" className="text-sm font-medium text-slate-400 hover:text-teal-600 transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm font-medium text-slate-400 hover:text-teal-600 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
