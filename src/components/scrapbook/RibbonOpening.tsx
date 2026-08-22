"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BIRTHDAY_CONFIG } from "@/lib/birthdayConfig";
import { Sparkles, Heart } from "lucide-react";

interface RibbonOpeningProps {
  onOpenComplete: () => void;
}

export function RibbonOpening({ onOpenComplete }: RibbonOpeningProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleUntieRibbon = () => {
    if (isOpen) return;
    setIsOpen(true);

    // After untie animation, notify parent to reveal notebook pages
    setTimeout(() => {
      setIsDone(true);
      onOpenComplete();
    }, 1400);
  };

  if (isDone) return null;

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070714] text-center p-4 sm:p-6 overflow-hidden"
      >
        {/* Soft Ambient Moonlight Warmth */}
        <div className="absolute w-[400px] h-[400px] sm:w-[650px] sm:h-[650px] rounded-full bg-radial from-[#D4A0A0]/20 via-[#D4B896]/10 to-transparent blur-3xl pointer-events-none" />

        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-lg w-full"
        >
          {/* Handcrafted Notebook Cover Package */}
          <div
            onClick={handleUntieRibbon}
            className="relative bg-[#FDF8F0] p-8 sm:p-12 rounded-2xl flex flex-col items-center gap-6 border border-[#EAE0D5] shadow-[0_25px_60px_rgba(0,0,0,0.4)] cursor-pointer group select-none transition-transform duration-500 hover:scale-[1.02]"
          >
            {/* Satin Ribbon Tied Container */}
            <div className="relative w-full h-56 sm:h-64 rounded-xl bg-[#F5F0EB] border border-[#E0D5C8] flex flex-col items-center justify-center overflow-hidden shadow-inner">
              {/* Vertical Ribbon */}
              <motion.div
                animate={isOpen ? { scaleY: 0, opacity: 0 } : { scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-y-0 w-12 bg-[#D4A0A0] shadow-[0_0_10px_rgba(212,160,160,0.4)]"
              />

              {/* Horizontal Ribbon */}
              <motion.div
                animate={isOpen ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-x-0 h-12 bg-[#D4A0A0] shadow-[0_0_10px_rgba(212,160,160,0.4)]"
              />

              {/* Satin Ribbon Bow in Center */}
              <motion.div
                animate={
                  isOpen
                    ? { scale: 1.5, rotate: 180, opacity: 0 }
                    : { scale: [1, 1.06, 1] }
                }
                transition={{ duration: 2, repeat: isOpen ? 0 : Infinity, ease: "easeInOut" }}
                className="relative z-10 w-20 h-20 rounded-full bg-[#D4A0A0] border-2 border-white/60 flex items-center justify-center text-white shadow-[0_4px_20px_rgba(212,160,160,0.5)]"
              >
                <Heart className="w-10 h-10 fill-current text-white" />
              </motion.div>

              {/* Warm light spilling when untied */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1.5 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 bg-gradient-radial from-[#FFF3D6] via-[#FDF8F0] to-transparent pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Title & Prompt */}
            <div className="space-y-2 text-center">
              <span className="font-sans-clean text-xs uppercase tracking-[0.25em] text-[#D4A0A0] font-semibold">
                A Handcrafted Birthday Gift
              </span>
              <h1 className="font-serif-luxury text-3xl sm:text-4xl text-[#4A4036] font-bold tracking-tight">
                For {BIRTHDAY_CONFIG.NAME}
              </h1>
              <p className="font-handwriting text-xl text-[#736B64] pt-1">
                A living notebook crafted with love...
              </p>
            </div>

            {/* Untie Button / Tap Prompt */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-2 px-8 py-3.5 rounded-full bg-[#D4A0A0] text-white font-medium text-base shadow-[0_4px_20px_rgba(212,160,160,0.4)] flex items-center gap-2.5 transition-all duration-300"
            >
              <Sparkles className="w-5 h-5" />
              <span>{isOpen ? "Untying Gift..." : "Tap to Untie Ribbon & Open"}</span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
