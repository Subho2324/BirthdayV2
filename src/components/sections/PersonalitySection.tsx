"use client";

import React from "react";
import { motion } from "framer-motion";
import { Coffee, Feather, Moon, Wand2, Flower2, Sparkles } from "lucide-react";
import { ScrapbookDecoration } from "../scrapbook/ScrapbookDecoration";
import { PressedFlower, WashiTape } from "../scrapbook/DecorationElements";

import { BIRTHDAY_CONFIG } from "@/lib/birthdayConfig";

export function PersonalitySection() {
  const facets = [
    { icon: <Coffee className="w-4 h-4 text-[#8B7E74]" />, label: "Coffee & Cozy Aesthetics" },
    { icon: <Wand2 className="w-4 h-4 text-[#D4A0A0]" />, label: "Spreading Gentle Magic" },
    { icon: <Moon className="w-4 h-4 text-[#8B7E74]" />, label: "Late Night Stargazer & Dreamer" },
    { icon: <Flower2 className="w-4 h-4 text-[#B5C4B1]" />, label: "Lover of Soft Aesthetic Moments" },
    { icon: <Feather className="w-4 h-4 text-[#D4B896]" />, label: "Deep Thinker & Kind Soul" },
    { icon: <Sparkles className="w-4 h-4 text-[#D4A0A0]" />, label: "Constantly Inspiring Joy" },
  ];

  return (
    <section id="personality" className="relative py-14 sm:py-20 px-2 sm:px-4">
      {/* Margin Flower */}
      <div className="absolute top-4 right-2 z-20">
        <ScrapbookDecoration side="right" delay={0.2}>
          <PressedFlower size={110} rotation={-12} />
        </ScrapbookDecoration>
      </div>

      <div className="text-left mb-10 sm:mb-14">
        <span className="font-mono text-xs uppercase tracking-widest text-[#D4A0A0] block mb-1">
          🌸 Little Labels
        </span>
        <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#4A4036] tracking-tight">
          <span className="pencil-underline">The Essence of {BIRTHDAY_CONFIG.NAME}</span>
        </h2>
        <p className="font-handwriting text-xl text-[#736B64] mt-2">
          Delightful facets tucked into paper margins...
        </p>
      </div>

      {/* Label Badges */}
      <div className="flex flex-wrap gap-3 sm:gap-4 max-w-3xl">
        {facets.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.04, y: -2 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="relative bg-[#FFFDF9] border border-[#EAE0D5] py-2.5 px-4 sm:py-3 sm:px-6 flex items-center gap-2.5 rounded-sm shadow-[2px_3px_8px_rgba(0,0,0,0.05)] cursor-pointer"
            style={{ transform: `rotate(${(index % 3 - 1) * 2}deg)` }}
          >
            <div className="absolute -top-2 left-3">
              <WashiTape color={index % 2 === 0 ? "#D4A0A0" : "#B5C4B1"} width="40px" height="12px" rotation={-5} />
            </div>
            {item.icon}
            <span className="font-handwriting text-lg text-[#4A4036]">
              {item.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
