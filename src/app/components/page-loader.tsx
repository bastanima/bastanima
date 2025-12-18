"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0f]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative">
            {/* Animated logo/name */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                className="text-7xl tracking-tight"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 800,
                  background: "linear-gradient(135deg, #4fd1c5, #34d399)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                NB
              </h1>
            </motion.div>

            {/* Animated rings */}
            <motion.div
              className="absolute inset-0 -m-8"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
            </motion.div>

            <motion.div
              className="absolute inset-0 -m-12"
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <div className="absolute inset-0 rounded-full border border-secondary/20" />
            </motion.div>

            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 -m-16 rounded-full blur-3xl opacity-30"
              style={{
                background: "radial-gradient(circle, #4fd1c5, transparent 70%)",
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          {/* Loading text */}
          <motion.p
            className="absolute bottom-20 text-sm tracking-widest uppercase text-[#9ca3af]"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Loading Experience
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
