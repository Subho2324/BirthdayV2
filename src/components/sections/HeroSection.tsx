"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Clock } from "lucide-react";
import { ScrapbookDecoration } from "../scrapbook/ScrapbookDecoration";
import {
  PressedFlower,
  WashiTape,
  PaperClip,
  CoffeeStain,
  PencilArrowDoodle,
} from "../scrapbook/DecorationElements";
import { BIRTHDAY_CONFIG } from "@/lib/birthdayConfig";

export function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = BIRTHDAY_CONFIG.BIRTHDAY_DATE;

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-[85vh] flex flex-col justify-between py-8 sm:py-16 px-4">
      {/* ── Scroll-Decorated Margin Elements ─────────────────────── */}
      <div className="absolute top-4 right-4 sm:right-12 z-20">
        <ScrapbookDecoration side="top-right" delay={0.2}>
          <PressedFlower size={140} rotation={12} />
        </ScrapbookDecoration>
      </div>

      <div className="absolute top-12 left-2 sm:left-6 z-20">
        <ScrapbookDecoration side="top-left" delay={0.4}>
          <WashiTape color="#D4A0A0" width="140px" height="36px" rotation={-14} />
        </ScrapbookDecoration>
      </div>

      <div className="absolute top-1/2 -right-3 z-20">
        <ScrapbookDecoration side="right" delay={0.6}>
          <PaperClip color="#C5B358" size={54} rotation={20} />
        </ScrapbookDecoration>
      </div>

      <CoffeeStain className="bottom-8 right-12 opacity-80" />

      {/* ── Main Content Area ────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto w-full pt-8 sm:pt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Text & Countdown Area */}
        <div className="md:col-span-7 text-left space-y-6">
          {/* Subtitle Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#FFFDF9] border border-[#E0D5C8] text-[#8B7E74] text-xs font-mono uppercase tracking-widest shadow-sm"
          >
            <span>📖 Chapter I • The Journal Begins</span>
          </motion.div>

          {/* Main Title with Pencil Underline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif-luxury text-4xl sm:text-6xl font-bold text-[#4A4036] tracking-tight leading-tight"
          >
            <span className="pencil-underline">Happy Birthday,</span>
            <br />
            <span className="font-handwriting text-5xl sm:text-7xl md:text-8xl text-[#D4A0A0] block mt-2">
              {BIRTHDAY_CONFIG.NAME}!
            </span>
          </motion.h1>

          {/* Heartfelt Journal Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans-clean text-base sm:text-lg text-[#736B64] font-light leading-relaxed max-w-xl"
          >
            May your day shine as brightly as your heart, filled with endless warmth, timeless beauty, and pure magic.
          </motion.p>
        </div>

        {/* Polaroid Profile Photo Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 3 }}
          transition={{ duration: 0.9, delay: 0.5, type: "spring" }}
          className="md:col-span-5 flex justify-center md:justify-end"
        >
          <div className="relative bg-[#FFFDF9] border border-[#EAE0D5] p-4 rounded-sm shadow-[4px_8px_25px_rgba(0,0,0,0.08)] max-w-[220px] sm:max-w-[250px] rotate-3 hover:rotate-0 transition-transform duration-300">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
              <WashiTape color="#D4A0A0" width="80px" height="22px" rotation={-4} />
            </div>

            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-xs bg-[#F5F0EB] border border-[#EBE3D7] mb-3">
              <Image
                src={BIRTHDAY_CONFIG.PHOTO}
                alt={BIRTHDAY_CONFIG.NAME}
                fill
                priority
                sizes="(max-width: 640px) 220px, 250px"
                quality={90}
                className="object-cover"
              />
            </div>

            <div className="text-center pt-1">
              <span className="font-handwriting text-2xl text-[#4A4036] block">
                The Birthday Girl 🌸
              </span>
              <span className="font-mono text-[10px] text-[#D4A0A0] uppercase tracking-widest block mt-0.5">
                {BIRTHDAY_CONFIG.NAME} ♡
              </span>
            </div>
          </div>
        </motion.div>

        {/* Paper Countdown Stamp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="md:col-span-12 pt-4"
        >
          <div className="flex items-center gap-2 text-xs text-[#D4A0A0] font-mono tracking-widest uppercase mb-3">
            <Clock className="w-4 h-4" />
            <span>Counting Down To {BIRTHDAY_CONFIG.TIMER_DATE_LABEL}</span>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Mins", value: timeLeft.minutes },
              { label: "Secs", value: timeLeft.seconds },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#FFFDF9] border border-[#EAE0D5] p-2.5 sm:p-4 rounded-md shadow-xs text-center"
              >
                <span className="font-serif-luxury text-xl sm:text-3xl font-bold text-[#4A4036] block tabular-nums">
                  {String(item.value).padStart(2, "0")}
                </span>
                <span className="text-[10px] uppercase font-mono text-[#8B7E74] tracking-wider mt-1 block">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Scroll Crafting Indicator ────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="pt-12 sm:pt-20 flex items-center gap-3 text-xs font-handwriting text-2xl text-[#8B7E74]/80"
      >
        <span>Scroll to decorate our journal together</span>
        <PencilArrowDoodle />
      </motion.div>
    </section>
  );
}
