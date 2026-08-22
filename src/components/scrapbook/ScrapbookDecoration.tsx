"use client";

import React from "react";
import { motion } from "framer-motion";

interface ScrapbookDecorationProps {
  children: React.ReactNode;
  side?: "left" | "right" | "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
  delay?: number;
}

export function ScrapbookDecoration({
  children,
  side = "top-right",
  className = "",
  delay = 0.1,
}: ScrapbookDecorationProps) {
  // Determine slide-in origin depending on side
  const getInitialPosition = () => {
    switch (side) {
      case "left":
      case "top-left":
      case "bottom-left":
        return { x: -120, y: -40, rotate: -25, opacity: 0, scale: 0.8 };
      case "right":
      case "top-right":
      case "bottom-right":
      default:
        return { x: 120, y: -40, rotate: 25, opacity: 0, scale: 0.8 };
    }
  };

  const initial = getInitialPosition();

  return (
    <motion.div
      initial={initial}
      whileInView={{
        x: 0,
        y: 0,
        rotate: 0,
        opacity: 1,
        scale: 1,
      }}
      exit={initial}
      viewport={{ amount: 0.15, once: false }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.34, 1.56, 0.64, 1], // Spring bounce easing on land
      }}
      className={`pointer-events-none select-none ${className}`}
    >
      {children}
    </motion.div>
  );
}
