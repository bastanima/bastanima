"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

export function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false);
  
  const cursorX = useSpring(0, { damping: 30, stiffness: 200 });
  const cursorY = useSpring(0, { damping: 30, stiffness: 200 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const hideCursor = () => setIsVisible(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseleave", hideCursor);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed pointer-events-none z-50 mix-blend-screen"
      style={{
        left: cursorX,
        top: cursorY,
        x: "-50%",
        y: "-50%",
      }}
      animate={{
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Outer glow */}
      <div
        className="w-64 h-64 rounded-full blur-3xl opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(79, 209, 197, 0.3), transparent 70%)",
        }}
      />
      
      {/* Inner glow */}
      <div
        className="absolute inset-0 w-32 h-32 m-auto rounded-full blur-2xl opacity-40"
        style={{
          background: "radial-gradient(circle, rgba(52, 211, 153, 0.4), transparent 70%)",
        }}
      />
    </motion.div>
  );
}
