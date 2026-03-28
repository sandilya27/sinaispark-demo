"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu as LucideMenu, X, Building2, Scale, Home, FileCheck, Users, Target, Briefcase, Lightbulb, Factory, MapPin, BadgeCheck, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { HoveredLink, MenuItem, SubMenuItem } from "@/components/ui/navbar-menu";
import GlareHover from "@/components/ui/glare-hover";

export function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isBtnHovered, setIsBtnHovered] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [expandedSubSection, setExpandedSubSection] = useState<string | null>(null);

  useEffect(() => {
    // Reset sub-sections when switching main sections
    setExpandedSubSection(null);
  }, [expandedSection]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b bg-background",
        isScrolled ? "border-border py-2 shadow-sm" : "border-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-10 w-40 md:h-12 md:w-48">
              <Image
                src="/images/Logo web.png"
                alt="Sinai Spark Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation (Hybrid with Animated Menus) */}
          <div
            onMouseLeave={() => setActive(null)}
            className="hidden md:flex items-center gap-2"
          >
            <MenuItem setActive={setActive} active={active} item="Home" href="/" />

            <MenuItem setActive={setActive} active={active} item="Services">
              <div className="grid grid-cols-2 gap-10 p-4">
                <div className="flex flex-col space-y-4 gap-5">
                  <div className="flex items-start gap-3 group/item cursor-pointer hover:bg-teal-500/5 p-2 -m-2 rounded-xl transition-colors">
                    <div className="p-2 bg-teal-500/10 rounded-lg group-hover/item:bg-teal-500/20 transition-colors">
                      <Building2 className="h-5 w-5 text-[#2a9d8f]" />
                    </div>
                    <div>
                      <HoveredLink href="#" className="font-semibold text-base block">Business Setup</HoveredLink>
                      <p className="text-muted-foreground text-xs mt-1 max-w-[150px]">Complete assistance for KSA company formation.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 group/item cursor-pointer hover:bg-teal-500/5 p-2 -m-2 rounded-xl transition-colors">
                    <div className="p-2 bg-teal-500/10 rounded-lg group-hover/item:bg-teal-500/20 transition-colors">
                      <Scale className="h-5 w-5 text-[#2a9d8f]" />
                    </div>
                    <div>
                      <HoveredLink href="#" className="font-semibold text-base block">Legal Services</HoveredLink>
                      <p className="text-muted-foreground text-xs mt-1 max-w-[150px]">Expert legal advice and corporate compliance.</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col space-y-4 gap-5">
                  <div className="flex items-start gap-3 group/item cursor-pointer hover:bg-teal-500/5 p-2 -m-2 rounded-xl transition-colors">
                    <div className="p-2 bg-teal-500/10 rounded-lg group-hover/item:bg-teal-500/20 transition-colors">
                      <Home className="h-5 w-5 text-[#2a9d8f]" />
                    </div>
                    <div>
                      <HoveredLink href="#" className="font-semibold text-base block">Property Management</HoveredLink>
                      <p className="text-muted-foreground text-xs mt-1 max-w-[150px]">Full-scale real estate and facility solutions.</p>
                    </div>
                  </div>
                  <div className="group/item cursor-pointer">
                    <SubMenuItem
                      trigger={
                        <div className="flex items-start gap-3 hover:bg-teal-500/5 p-2 -m-2 rounded-xl transition-colors">
                          <div className="p-2 bg-teal-500/10 rounded-lg group-hover/item:bg-teal-500/20 transition-colors">
                            <FileCheck className="h-5 w-5 text-[#2a9d8f]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between font-semibold text-base text-neutral-700 dark:text-neutral-200">
                              <span>Licenses</span>
                              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover/item:translate-x-1 transition-transform" />
                            </div>
                            <p className="text-muted-foreground text-xs mt-1 max-w-[150px]">All types of government and operational licenses.</p>
                          </div>
                        </div>
                      }
                    >
                      <div className="flex flex-col space-y-1">
                        <HoveredLink href="#" className="flex items-center gap-2 whitespace-nowrap hover:bg-teal-500/10 p-2 rounded-xl transition-colors w-full group/license">
                          <Briefcase className="h-4 w-4 text-teal-500 group-hover/license:scale-110 transition-transform" /> Commercial license
                        </HoveredLink>
                        <HoveredLink href="#" className="flex items-center gap-2 whitespace-nowrap hover:bg-teal-500/10 p-2 rounded-xl transition-colors w-full group/license">
                          <Lightbulb className="h-4 w-4 text-amber-500 group-hover/license:scale-110 transition-transform" /> Entrepreneurial license
                        </HoveredLink>
                        <HoveredLink href="#" className="flex items-center gap-2 whitespace-nowrap hover:bg-teal-500/10 p-2 rounded-xl transition-colors w-full group/license">
                          <Factory className="h-4 w-4 text-blue-500 group-hover/license:scale-110 transition-transform" /> Industrial license
                        </HoveredLink>
                        <HoveredLink href="#" className="flex items-center gap-2 whitespace-nowrap hover:bg-teal-500/10 p-2 rounded-xl transition-colors w-full group/license">
                          <MapPin className="h-4 w-4 text-red-500 group-hover/license:scale-110 transition-transform" /> Real Estate License
                        </HoveredLink>
                        <HoveredLink href="#" className="flex items-center gap-2 whitespace-nowrap hover:bg-teal-500/10 p-2 rounded-xl transition-colors w-full group/license">
                          <BadgeCheck className="h-4 w-4 text-[#2a9d8f] group-hover/license:scale-110 transition-transform" /> Service License
                        </HoveredLink>
                      </div>
                    </SubMenuItem>
                  </div>
                </div>
              </div>
            </MenuItem>

            <MenuItem setActive={setActive} active={active} item="Blogs" href="#" />

            <MenuItem setActive={setActive} active={active} item="About Us">
              <div className="flex flex-col space-y-4 gap-5 p-2">
                <div className="flex items-start gap-3 group/item cursor-pointer hover:bg-teal-500/5 p-2 -m-2 rounded-xl transition-colors">
                  <div className="p-2 bg-teal-500/10 rounded-lg group-hover/item:bg-teal-500/20 transition-colors">
                    <Users className="h-5 w-5 text-[#2a9d8f]" />
                  </div>
                  <div>
                    <HoveredLink href="#" className="font-semibold text-sm block">Our Team</HoveredLink>
                    <p className="text-muted-foreground text-xs mt-0.5">Meet the experts behind Sinai Spark.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 group/item cursor-pointer hover:bg-teal-500/5 p-2 -m-2 rounded-xl transition-colors">
                  <div className="p-2 bg-teal-500/10 rounded-lg group-hover/item:bg-teal-500/20 transition-colors">
                    <Target className="h-5 w-5 text-[#2a9d8f]" />
                  </div>
                  <div>
                    <HoveredLink href="#" className="font-semibold text-sm block">Our Mission</HoveredLink>
                    <p className="text-muted-foreground text-xs mt-0.5">Our commitment to excellence in KSA.</p>
                  </div>
                </div>
              </div>
            </MenuItem>

            <MenuItem setActive={setActive} active={active} item="Contact" href="#" />
          </div>

          {/* CTA Button & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <GlareHover borderRadius="9999px" glareOpacity={0.3} className="rounded-full overflow-hidden hidden md:block">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onHoverStart={() => setIsBtnHovered(true)}
                onHoverEnd={() => setIsBtnHovered(false)}
                className="relative flex items-center justify-center bg-gradient-to-r from-[#2a9d8f] via-[#21867a] to-[#1a645c] hover:from-[#32b2a4] hover:via-[#2a9d8f] hover:to-[#21867a] text-white font-semibold rounded-full px-8 py-2.5 shadow-[0_10px_20px_rgba(42,157,143,0.2)] hover:shadow-[0_15px_25px_rgba(42,157,143,0.4)] transition-all overflow-hidden"
              >
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={isBtnHovered ? { left: ["-100%", "200%"] } : { left: "-100%" }}
                  transition={{
                    repeat: isBtnHovered ? Infinity : 0,
                    duration: 1.2,
                    ease: "linear",
                    repeatDelay: 0.8,
                  }}
                  className="absolute top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-25deg] pointer-events-none"
                  style={{ opacity: isBtnHovered ? 1 : 0 }}
                />
                <span className="relative z-10 text-sm tracking-wide">GET STARTED</span>
              </motion.button>
            </GlareHover>

            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 text-foreground"
              aria-label="Toggle Menu"
            >
              {isMobileOpen ? <X className="h-6 w-6" /> : <LucideMenu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (Premium Accordion Overhaul) */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 right-0 bg-white dark:bg-black border-b border-border transition-all duration-300 ease-in-out overflow-hidden z-[4000]",
          isMobileOpen ? "max-h-[90vh] py-6 shadow-2xl overflow-y-auto" : "max-h-0 py-0 border-none"
        )}
      >
        <div className="container mx-auto px-6 flex flex-col gap-2">
          {/* Home (Simple Link) */}
          <Link 
            href="/" 
            className="flex items-center justify-between py-4 text-xl font-semibold border-b border-border/50 text-black dark:text-white" 
            onClick={() => setIsMobileOpen(false)}
          >
            Home
          </Link>
          
          {/* Services (Accordion) */}
          <div className="border-b border-border/50">
            <button 
              onClick={() => setExpandedSection(expandedSection === "services" ? null : "services")}
              className="w-full flex items-center justify-between py-4 text-xl font-semibold text-black dark:text-white"
            >
              <span>Services</span>
              <ChevronRight className={cn("h-5 w-5 transition-transform duration-300", expandedSection === "services" && "rotate-90")} />
            </button>
            <motion.div
              initial={false}
              animate={{ height: expandedSection === "services" ? "auto" : 0, opacity: expandedSection === "services" ? 1 : 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-col gap-5 py-4 pl-2">
                <Link href="#" className="flex items-start gap-4" onClick={() => setIsMobileOpen(false)}>
                  <div className="p-2.5 bg-teal-500/10 rounded-xl">
                    <Building2 className="h-5 w-5 text-[#2a9d8f]" />
                  </div>
                  <div>
                    <span className="text-base font-semibold block text-black dark:text-white">Business Setup</span>
                    <p className="text-xs text-muted-foreground">KSA company formation experts.</p>
                  </div>
                </Link>
                <Link href="#" className="flex items-start gap-4" onClick={() => setIsMobileOpen(false)}>
                  <div className="p-2.5 bg-teal-500/10 rounded-xl">
                    <Scale className="h-5 w-5 text-[#2a9d8f]" />
                  </div>
                  <div>
                    <span className="text-base font-semibold block text-black dark:text-white">Legal Services</span>
                    <p className="text-xs text-muted-foreground">Corporate compliance & advice.</p>
                  </div>
                </Link>
                <Link href="#" className="flex items-start gap-4" onClick={() => setIsMobileOpen(false)}>
                  <div className="p-2.5 bg-teal-500/10 rounded-xl">
                    <Home className="h-5 w-5 text-[#2a9d8f]" />
                  </div>
                  <div>
                    <span className="text-base font-semibold block text-black dark:text-white">Property Management</span>
                    <p className="text-xs text-muted-foreground">Real estate solutions.</p>
                  </div>
                </Link>
                
                {/* Nested Licenses Accordion */}
                <div className="flex flex-col pt-2 mt-2 border-t border-border/30">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedSubSection(expandedSubSection === "licenses" ? null : "licenses");
                    }}
                    className="w-full flex items-start gap-4 py-3 pl-2 group"
                  >
                    <div className="p-2.5 bg-teal-500/10 rounded-xl group-active:scale-95 transition-all shrink-0">
                      <FileCheck className="h-5 w-5 text-[#2a9d8f]" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-base font-semibold text-black dark:text-white">Licenses</span>
                        <ChevronRight className={cn("h-4 w-4 text-muted-foreground transition-transform duration-300", expandedSubSection === "licenses" && "rotate-90")} />
                      </div>
                      <p className="text-xs text-muted-foreground">Expert government licensing assistance.</p>
                    </div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: expandedSubSection === "licenses" ? "auto" : 0, opacity: expandedSubSection === "licenses" ? 1 : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-3 pl-14 py-2 border-l-2 border-teal-500/20 ml-6">
                      <Link href="#" className="text-sm text-foreground/70 flex items-center gap-2 py-1" onClick={() => setIsMobileOpen(false)}>
                        <Briefcase className="h-4 w-4 text-teal-500" /> Commercial license
                      </Link>
                      <Link href="#" className="text-sm text-foreground/70 flex items-center gap-2 py-1" onClick={() => setIsMobileOpen(false)}>
                        <Lightbulb className="h-4 w-4 text-amber-500" /> Entrepreneurial license
                      </Link>
                      <Link href="#" className="text-sm text-foreground/70 flex items-center gap-2 py-1" onClick={() => setIsMobileOpen(false)}>
                        <Factory className="h-4 w-4 text-blue-500" /> Industrial license
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Blogs (Simple Link) */}
          <Link 
            href="#" 
            className="flex items-center justify-between py-4 text-xl font-semibold border-b border-border/50 text-black dark:text-white" 
            onClick={() => setIsMobileOpen(false)}
          >
            Blogs
          </Link>
          
          {/* About Us (Accordion) */}
          <div className="border-b border-border/50">
            <button 
              onClick={() => setExpandedSection(expandedSection === "about" ? null : "about")}
              className="w-full flex items-center justify-between py-4 text-xl font-semibold text-black dark:text-white"
            >
              <span>About Us</span>
              <ChevronRight className={cn("h-5 w-5 transition-transform duration-300", expandedSection === "about" && "rotate-90")} />
            </button>
            <motion.div
              initial={false}
              animate={{ height: expandedSection === "about" ? "auto" : 0, opacity: expandedSection === "about" ? 1 : 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-col gap-5 py-4 pl-2">
                <Link href="#" className="flex items-start gap-4" onClick={() => setIsMobileOpen(false)}>
                  <div className="p-2.5 bg-teal-500/10 rounded-xl">
                    <Users className="h-5 w-5 text-[#2a9d8f]" />
                  </div>
                  <div>
                    <span className="text-base font-semibold block text-black dark:text-white">Our Team</span>
                    <p className="text-xs text-muted-foreground">Meet the experts behind Sinai Spark.</p>
                  </div>
                </Link>
                <Link href="#" className="flex items-start gap-4" onClick={() => setIsMobileOpen(false)}>
                  <div className="p-2.5 bg-teal-500/10 rounded-xl">
                    <Target className="h-5 w-5 text-[#2a9d8f]" />
                  </div>
                  <div>
                    <span className="text-base font-semibold block text-black dark:text-white">Our Mission</span>
                    <p className="text-xs text-muted-foreground">Excellence in KSA services.</p>
                  </div>
                </Link>
              </div>
            </motion.div>
          </div>

          <Link 
            href="#" 
            className="flex items-center justify-between py-4 text-xl font-semibold border-b border-border/50 text-black dark:text-white" 
            onClick={() => setIsMobileOpen(false)}
          >
            Contact
          </Link>

          <div className="pt-6">
            <Button className="w-full h-12 bg-gradient-to-r from-[#2a9d8f] via-[#21867a] to-[#1a645c] text-white font-bold rounded-xl shadow-lg active:scale-[0.98] transition-all">
              GET STARTED
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
