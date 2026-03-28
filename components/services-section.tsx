"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { MoveRight, ShieldCheck, Landmark, Building2, CalendarDays } from "lucide-react";
import BlurText from "@/components/ui/blur-text";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const SERVICES = [
  {
    title: "Business Incorporation",
    description: "Seamless entity establishment and scaling in the KSA market with end-to-end regulatory support.",
    image: "/images/services/business_incorporation_premium_1774191239401.png",
    icon: Building2,
    badge: "Strategic Entry"
  },
  {
    title: "Legal & Regulatory",
    description: "Expert navigation through Saudi legal frameworks, ensuring 100% compliance and strategic security.",
    image: "/images/services/legal_advisory_premium_1774191278938.png",
    icon: ShieldCheck,
    badge: "Compliance Elite"
  },
  {
    title: "Property Management",
    description: "Prestigious real estate solutions and operational oversight for high-value commercial assets.",
    image: "/images/services/property_management_premium_1774191304057.png",
    icon: Landmark,
    badge: "Asset Mastery"
  },
  {
    title: "Corporate Events",
    description: "Bespoke executive gatherings and world-class event management tailored for industry leaders.",
    image: "/images/services/corporate_events_premium_1774191333458.png",
    icon: CalendarDays,
    badge: "Bespoke Luxury"
  },
];

const ServiceCard = ({ service, index }: { service: any; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const lastMousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const card = cardRef.current;
    const imageContainer = imageRef.current;
    const imgElement = imageContainer?.querySelector('img');

    if (!card || !imageContainer || !imgElement) return;

    let rect: DOMRect | undefined;
    let centerX: number;
    let centerY: number;

    const updateCardTransform = (mouseX: number, mouseY: number) => {
      if (!rect) {
        rect = card.getBoundingClientRect();
        centerX = rect.left + rect.width / 2;
        centerY = rect.top + rect.height / 2;
      }

      const relativeX = mouseX - (centerX || 0);
      const relativeY = mouseY - (centerY || 0);

      const cardWidth = rect?.width || 300;
      const cardHeight = rect?.height || 500;

      return {
        cardTransform: {
          rotateX: -relativeY * 0.035,
          rotateY: relativeX * 0.035,
          scale: 1.025
        },
        imageTransform: {
          rotateX: -relativeY * 0.02,
          rotateY: relativeX * 0.02,
          scale: 1.15
        }
      };
    };

    const animate = () => {
      const { cardTransform, imageTransform } = updateCardTransform(
        lastMousePosition.current.x,
        lastMousePosition.current.y
      );

      card.style.transform = `perspective(1000px) rotateX(${cardTransform.rotateX}deg) rotateY(${cardTransform.rotateY}deg) scale3d(${cardTransform.scale}, ${cardTransform.scale}, ${cardTransform.scale})`;
      card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';

      imgElement.style.transform = `perspective(1000px) rotateX(${imageTransform.rotateX}deg) rotateY(${imageTransform.rotateY}deg) scale3d(${imageTransform.scale}, ${imageTransform.scale}, ${imageTransform.scale})`;

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseEnter = () => {
      card.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease';
      imgElement.style.transition = 'transform 0.2s ease';
      animate();
    };

    const handleMouseLeave = () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      card.style.boxShadow = 'none';
      card.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';

      imgElement.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      imgElement.style.transition = 'transform 0.5s ease';
      rect = undefined;
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Card
        ref={cardRef}
        className="group relative h-full bg-white/70 backdrop-blur-xl rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-shadow duration-500 p-0"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Image at Top */}
        <div ref={imageRef} className="relative aspect-[16/10] w-full overflow-hidden" style={{ transformStyle: "preserve-3d" }}>
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        <CardHeader className="p-8 pb-4">
          <CardTitle className="text-2xl font-bold text-slate-900 leading-tight group-hover:text-teal-600 transition-colors duration-300">
            {service.title}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="p-8 pt-0">
          <p className="text-slate-500 text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity duration-300">
            {service.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export const ServicesSection = () => {
  return (
    <section className="relative pt-20 pb-32 bg-[#F8FAFC] overflow-hidden">
      {/* Platinum Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-teal-500/[0.04] blur-[150px] rounded-full" />
      <div className="absolute -bottom-24 -left-24 w-[600px] h-[600px] bg-blue-500/[0.04] blur-[150px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Cinematic Header */}
        <div className="text-center mb-24">
          <div className="relative">
            <BlurText
              text="Complete Strategic Solutions for"
              delay={50}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tighter leading-none justify-center"
            />
            <div className="mt-6 flex justify-center">
               <BlurText
                text="Market Leadership"
                delay={200}
                className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-none justify-center"
                spanClassName="bg-gradient-to-b from-[#2a9d8f] via-[#21867a] to-[#1a645c] bg-clip-text text-transparent pb-2"
              />
            </div>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl mx-auto mt-6 leading-relaxed"
          >
            Empowering your expansion into the Kingdom of Saudi Arabia through clinical precision and prestigious strategic partnerships.
          </motion.p>
        </div>

        {/* Platinum Glass Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
