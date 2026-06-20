"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Rendered from app/template.tsx, which Next.js re-mounts on every navigation —
 * giving each page a smooth enter transition without manual AnimatePresence.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
