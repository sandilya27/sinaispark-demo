"use client";
import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";



const transition = {
  type: "spring" as const,
  mass: 0.5,
  damping: 16,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

import { ChevronDown, ChevronRight } from "lucide-react";

export const MenuItem = ({
  setActive,
  active,
  item,
  children,
  href,
}: {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
  href?: string;
}) => {
  const trigger = (
    <motion.div
      transition={{ duration: 0.3 }}
      className="cursor-pointer text-black dark:text-white flex items-center gap-1 font-medium text-base"
    >
      <span>{item}</span>
      {children && <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", active === item && "rotate-180")} />}
    </motion.div>
  );

  return (
    <div
      onMouseEnter={() => setActive(item)}
      className="relative px-3 py-1.5 rounded-full transition-colors"
    >
      {active === item && (
        <motion.div
          layoutId="hover-pill"
          className="absolute inset-0 bg-teal-500/5 dark:bg-teal-500/10 rounded-full -z-10"
          transition={{
            type: "spring",
            bounce: 0.3,
            duration: 0.6,
          }}
        />
      )}
      {href ? (
        <Link href={href}>{trigger}</Link>
      ) : (
        trigger
      )}
      <AnimatePresence>
        {active !== null && children && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={transition}
          >
            {active === item && (
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 pt-[1.2rem]">
                <motion.div
                  transition={transition}
                  layoutId="active" // layoutId ensures smooth animation
                  className="bg-white dark:bg-black rounded-3xl border border-black/[0.1] dark:border-white/[0.1] shadow-2xl overflow-visible"
                >
                  <motion.div
                    className="w-max h-full p-4"
                  >
                    {children}
                  </motion.div>
                </motion.div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const SubMenuItem = ({
  trigger,
  children,
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
}) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="cursor-pointer">
        {trigger}
      </div>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            transition={transition}
            className="absolute left-full top-0 pl-4 z-[60]"
          >
            <div className="p-4 bg-white dark:bg-black rounded-2xl border border-black/[0.1] dark:border-white/[0.1] shadow-2xl min-w-[280px]">
              <div className="flex flex-col space-y-3">
                {children}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Menu = ({
  setActive,
  children,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
}) => {
  return (
    <nav
      onMouseLeave={() => setActive(null)} // resets the state
      className="relative rounded-full border border-transparent dark:bg-black dark:border-white/[0.2] bg-white shadow-input flex justify-center space-x-4 px-8 py-6 "
    >
      {children}
    </nav>
  );
};

export const ProductItem = ({
  title,
  description,
  href,
  src,
}: {
  title: string;
  description: string;
  href: string;
  src: string;
}) => {
  return (
    <a href={href} className="flex space-x-2">
      <img
        src={src}
        width={140}
        height={70}
        alt={title}
        className="shrink-0 rounded-md shadow-2xl"
      />
      <div>
        <h4 className="text-xl font-bold mb-1 text-black dark:text-white">
          {title}
        </h4>
        <p className="text-neutral-700 text-sm max-w-[10rem] dark:text-neutral-300">
          {description}
        </p>
      </div>
    </a>
  );
};

export const HoveredLink = ({ children, className, ...rest }: any) => {
  return (
    <Link
      {...rest}
      className={cn("text-neutral-700 dark:text-neutral-200 hover:text-black transition-colors", className)}
    >
      {children}
    </Link>
  );
};
