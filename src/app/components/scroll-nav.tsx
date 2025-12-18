"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUp } from "lucide-react";

export function ScrollNav() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1, 1], [0, 1, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.div
      style={{ opacity }}
      className="fixed bottom-8 right-8 z-50"
    >
      <motion.button
        onClick={scrollToTop}
        className="p-4 rounded-full bg-card/80 backdrop-blur-xl border border-primary/30 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
        whileHover={{
          scale: 1.1,
          y: -5,
        }}
        whileTap={{ scale: 0.95 }}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-6 h-6 text-primary" />
      </motion.button>

      {/* Progress ring */}
      <svg
        className="absolute inset-0 -rotate-90 pointer-events-none"
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="rgba(79, 209, 197, 0.2)"
          strokeWidth="2"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#4fd1c5"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            pathLength: scrollYProgress,
            strokeDasharray: "0 1",
          }}
        />
      </svg>
    </motion.div>
  );
}
