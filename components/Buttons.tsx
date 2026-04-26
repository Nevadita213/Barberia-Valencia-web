"use client";

import { motion, useReducedMotion } from "framer-motion";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function PrimaryButton({ href, children, className = "" }: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-md bg-brass px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-ink transition hover:bg-cream focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink ${className}`}
      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
    >
      {children}
    </motion.a>
  );
}

export function SecondaryButton({ href, children, className = "" }: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-cream transition hover:border-brass hover:text-brass focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink ${className}`}
      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
    >
      {children}
    </motion.a>
  );
}
