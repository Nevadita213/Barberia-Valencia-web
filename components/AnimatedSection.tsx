"use client";

import { motion, useReducedMotion } from "framer-motion";

type AnimatedSectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function AnimatedSection({ id, className = "", children }: AnimatedSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={prefersReducedMotion ? false : { y: 34 }}
      whileInView={prefersReducedMotion ? undefined : { y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.62, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}
