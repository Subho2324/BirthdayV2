"use client";

import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";
import { WashiTape } from "../scrapbook/DecorationElements";

// ── Inline Flame SVG (reused for all 5 candles) ─────────────────────────
// Source: burn-fire-flame-hot-svgrepo-com.svg — two-tone orange/yellow flame
function CandleFlame({
  index,
  isExtinguishing,
}: {
  index: number;
  isExtinguishing: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`candle-flame candle-flame-${index}${
        isExtinguishing ? " candle-flame-extinguish" : ""
      }`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer flame — orange */}
      <path
        fill="#F6AF62"
        d="M21.04,20.63c0,0-1.79,8.99-0.96,11.47c0,0,1.1-13.6,11.67-24.1c0,0-0.34,8.79,5.15,13.25s6.73,11.4,6.73,11.4   s0.62-4.74-1.24-12.33c0,0,11.67,12.12,6.32,25.65c0,0-6.45,14.9-24.92,8.38S17.74,22.97,21.04,20.63z"
      />
      {/* Inner flame — yellow */}
      <path
        fill="#FBD872"
        d="M40.75,32.12c0.17,3.81-1.55,4.81-2.94,5.01c-0.89,0.13-1.79-0.1-2.57-0.53c-7.65-4.15-3.72-14.29-3.72-14.29   c-5.01,4.79-2.4,14.74-2.4,14.74s1.55,5.64-1.62,6.13c-1.59,0.25-2.33-0.39-2.67-1.08c-0.31-0.64-0.31-1.39-0.04-2.05   c2.15-5.34,0.31-8.36,0.31-8.36c-1.03,3.06-2.12,5.08-2.91,6.29c-1.12,1.72-1.83,3.68-1.93,5.73C19.9,51.35,26.3,54.4,26.3,54.4   c10.51,5.36,15.23-4.44,15.23-4.44C46.96,39.52,40.75,32.12,40.75,32.12z"
      />
    </svg>
  );
}

// ── Candle-tip positions (% derived directly from public/cake.png 2168×2896) ──
// Candle 1: X=729, Y=1078 -> 33.63%, 37.22%
// Candle 2: X=878, Y=1017 -> 40.50%, 35.12%
// Candle 3: X=1086, Y=1149 -> 50.09%, 39.68%
// Candle 4: X=1263, Y=1013 -> 58.26%, 34.98%
// Candle 5: X=1435, Y=1091 -> 66.19%, 37.67%
const FLAME_POSITIONS = [
  { left: "33.63%", top: "37.22%" },
  { left: "40.50%", top: "35.12%" },
  { left: "50.09%", top: "39.68%" },
  { left: "58.26%", top: "34.98%" },
  { left: "66.19%", top: "37.67%" },
];

export function BirthdayCake() {
  // 'lit' → 'extinguishing' → 'out'
  const [flameState, setFlameState] = useState<"lit" | "extinguishing" | "out">(
    "lit"
  );

  const fireConfetti = useCallback(() => {
    const defaults = {
      origin: { y: 0.55 },
      colors: ["#D4A0A0", "#B5C4B1", "#D4B896", "#C5B4D6", "#F6AF62"],
    };
    confetti({
      ...defaults,
      particleCount: 40,
      spread: 30,
      startVelocity: 55,
    });
    confetti({ ...defaults, particleCount: 30, spread: 60 });
    confetti({
      ...defaults,
      particleCount: 50,
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    confetti({
      ...defaults,
      particleCount: 15,
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
    });
  }, []);

  const handleBlowCandles = useCallback(() => {
    if (flameState !== "lit") return;

    // Phase 1: flames lean & shrink (CSS transition, ~400ms)
    setFlameState("extinguishing");

    // Phase 2: flames fully gone → fire confetti + show wish
    setTimeout(() => {
      setFlameState("out");
      fireConfetti();
    }, 500);
  }, [flameState, fireConfetti]);

  return (
    <section
      id="cake"
      className="relative py-16 sm:py-24 px-2 sm:px-4 text-center flex flex-col items-center"
    >
      {/* Heading */}
      <div className="text-left w-full mb-12 sm:mb-16">
        <span className="font-mono text-xs uppercase tracking-widest text-[#D4A0A0] block mb-1">
          🎂 Birthday Ritual
        </span>
        <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#4A4036] tracking-tight">
          <span className="pencil-underline">Make a Birthday Wish</span>
        </h2>
        <p className="font-handwriting text-xl text-[#736B64] mt-2">
          Hold a secret wish in your heart and blow the candles...
        </p>
      </div>

      {/* Paper Card */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative max-w-md w-full bg-[#FFFDF9] border border-[#EAE0D5] p-8 sm:p-12 rounded-sm shadow-[3px_6px_20px_rgba(0,0,0,0.06)] flex flex-col items-center gap-8"
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <WashiTape color="#D4A0A0" width="90px" height="22px" rotation={-3} />
        </div>

        {/* ── Cake Container with Flame Overlays ── */}
        <div
          className="relative w-[260px] sm:w-[320px]"
          style={{ aspectRatio: "2168 / 2896" }}
        >
          {/* Cake Artwork */}
          <Image
            src="/cake.png"
            alt="Birthday cake with strawberries and candles"
            fill
            priority
            className="object-contain"
            sizes="(max-width: 640px) 260px, 320px"
            quality={85}
          />

          {/* Flame Overlays — 5 instances of the same SVG */}
          {flameState !== "out" &&
            FLAME_POSITIONS.map((pos, i) => (
              <div
                key={i}
                className="absolute"
                style={{
                  left: pos.left,
                  top: pos.top,
                  width: "8.5%",
                  transform: "translate(-50%, -96%)",
                }}
              >
                <CandleFlame
                  index={i + 1}
                  isExtinguishing={flameState === "extinguishing"}
                />
              </div>
            ))}
        </div>

        {/* Blow Button / Wish Message */}
        {flameState !== "out" ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBlowCandles}
            disabled={flameState === "extinguishing"}
            className="px-8 py-3 rounded-full bg-[#D4A0A0] text-white font-medium text-base shadow-[0_4px_15px_rgba(212,160,160,0.4)] cursor-pointer flex items-center gap-2 disabled:opacity-60 disabled:cursor-default"
          >
            <Sparkles className="w-5 h-5 text-white" />
            <span>Blow Out Candles</span>
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-1"
          >
            <h4 className="font-serif-luxury text-2xl text-[#4A4036] font-semibold">
              ✨ Wish Sent to the Stars! ✨
            </h4>
            <p className="font-handwriting text-xl text-[#736B64]">
              May all your deepest desires blossom into reality this year.
            </p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
