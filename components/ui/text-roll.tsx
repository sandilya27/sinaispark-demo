"use client";

import { motion } from "motion/react";
import React from "react";
import { cn } from "@/lib/utils";

const STAGGER = 0.035;

interface TextRollProps {
  children: string;
  className?: string;
  center?: boolean;
}

const TextRoll: React.FC<TextRollProps> = ({ children, className, center = false }) => {
  const characters = children.split("");

  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      className={cn("relative inline-flex items-baseline", className)}
    >
      {characters.map((char, i) => {
        const delay = center
          ? STAGGER * Math.abs(i - (characters.length - 1) / 2)
          : STAGGER * i;

        return (
          <span 
            key={i} 
            className="relative overflow-hidden inline-flex flex-col h-[1.12em]"
            style={{ width: char === " " ? "0.25em" : "auto" }}
          >
            <motion.span
              variants={{
                initial: { y: 0 },
                hovered: { y: "-100%" },
              }}
              transition={{
                ease: [0.16, 1, 0.3, 1], // Sophisticated executive ease
                delay,
                duration: 0.6
              }}
              className="inline-block whitespace-pre"
            >
              {char}
            </motion.span>
            <motion.span
              variants={{
                initial: { y: "100%" },
                hovered: { y: 0 },
              }}
              transition={{
                ease: [0.16, 1, 0.3, 1],
                delay,
                duration: 0.6
              }}
              className="absolute inset-0 inline-block whitespace-pre"
            >
              {char}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
};

export { TextRoll };
