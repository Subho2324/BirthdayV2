"use client";

import React from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, Scissors } from "lucide-react";
import { BubuSticker, DuduSticker, PostageStamp, StickyNote, WashiTape } from "../scrapbook/DecorationElements";
import { ScrapbookDecoration } from "../scrapbook/ScrapbookDecoration";
import { BIRTHDAY_CONFIG } from "@/lib/birthdayConfig";

export function FinalPromise() {
  const triggerCelebration = () => {
    const count = 200;
    const defaults = { origin: { y: 0.7 } };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55, colors: ["#D4A0A0", "#B5C4B1"] });
    fire(0.2, { spread: 60, colors: ["#D4B896", "#C5B4D6"] });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, colors: ["#D4A0A0", "#D4B896"] });
  };

  return (
    <section id="final" className="relative py-16 sm:py-24 px-2 sm:px-4 text-center flex flex-col items-center">
      {/* ── Bubu & Dudu Stickers Entering on Scroll ────────────── */}
      <div className="absolute top-4 right-2 sm:right-8 z-30">
        <ScrapbookDecoration side="top-right" delay={0.2}>
          <BubuSticker size={100} rotation={8} src="/stickers/bubududu2.webp" />
        </ScrapbookDecoration>
      </div>

      <div className="absolute top-12 left-2 sm:left-6 z-30">
        <ScrapbookDecoration side="top-left" delay={0.4}>
          <DuduSticker size={95} rotation={-10} src="/stickers/bubududu4.webp" />
        </ScrapbookDecoration>
      </div>

      <div className="absolute bottom-16 right-4 z-30 hidden sm:block">
        <ScrapbookDecoration side="bottom-right" delay={0.6}>
          <PostageStamp label="LOVE" size={90} rotation={-6} />
        </ScrapbookDecoration>
      </div>

      {/* Grand Finale Notebook Page Card */}
      <div className="relative max-w-3xl w-full bg-[#FFFDF9] border border-[#EAE0D5] p-8 sm:p-14 rounded-sm shadow-[4px_8px_30px_rgba(0,0,0,0.08)] flex flex-col items-center gap-8 my-8">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <WashiTape color="#D4A0A0" width="120px" height="26px" rotation={-2} />
        </div>

        <span className="font-mono text-xs uppercase tracking-widest text-[#D4A0A0] block">
          ✦ The Journal Finale ✦
        </span>

        <h2 className="font-serif-luxury text-4xl sm:text-6xl font-bold text-[#4A4036] tracking-tight leading-tight">
          <span className="pencil-underline">Always Celebrating You</span>
        </h2>

        <p className="font-sans-clean text-base sm:text-xl text-[#736B64] font-light leading-relaxed max-w-xl">
          Here’s to another magnificent year of your life — filled with endless love, happiness, victory, and pure magic.
        </p>

        {/* Celebrate Confetti Trigger Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={triggerCelebration}
          className="px-8 sm:px-12 py-4 rounded-full bg-[#D4A0A0] text-white font-medium text-lg shadow-[0_4px_20px_rgba(212,160,160,0.4)] flex items-center gap-3 cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-white" />
          <span>Celebrate {BIRTHDAY_CONFIG.NAME}! 🎉</span>
        </motion.button>

        {/* Sticky Note Signature */}
        <div className="mt-4">
          <StickyNote
            text="from your biggest fan ♡"
            color="#F0D5C8"
            rotation={-3}
            tapeColor="#B5C4B1"
          />
        </div>

        {/* Keepsake Coupon Tear Line */}
        <div className="w-full pt-8 mt-6 border-t-2 border-dashed border-[#EAE0D5] flex items-center justify-between text-xs text-[#8B7E74] font-mono">
          <div className="flex items-center gap-1.5">
            <Scissors className="w-4 h-4 text-[#D4A0A0]" />
            <span>Tear here to keep this memory forever</span>
          </div>
          <span>{BIRTHDAY_CONFIG.TIMER_DATE_LABEL}</span>
        </div>
      </div>
    </section>
  );
}
