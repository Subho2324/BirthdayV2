"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { BIRTHDAY_CONFIG } from "@/lib/birthdayConfig";
import { Clock, Sparkles, Heart } from "lucide-react";

interface CountdownLockScreenProps {
  onComplete: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownLockScreen({ onComplete }: CountdownLockScreenProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isReady, setIsReady] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let simulatedStartTime: number | null = null;

    const getTargetTime = () => BIRTHDAY_CONFIG.BIRTHDAY_DATE.getTime();

    const getCurrentTime = () => {
      if (!BIRTHDAY_CONFIG.TIMER_ENABLED) {
        // Debug mode: simulate time starting DEBUG_SECONDS_BEFORE seconds before midnight
        if (simulatedStartTime === null) {
          simulatedStartTime = Date.now();
        }
        const elapsed = Date.now() - simulatedStartTime;
        const simulatedNow =
          getTargetTime() -
          BIRTHDAY_CONFIG.DEBUG_SECONDS_BEFORE * 1000 +
          elapsed;
        return simulatedNow;
      }
      return Date.now();
    };

    const updateTimer = () => {
      const now = getCurrentTime();
      const target = getTargetTime();
      const distance = target - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        // Small delay for visual effect of reaching 00:00:00:00
        setTimeout(() => {
          onComplete();
        }, 600);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateTimer();
    setIsReady(true);
    intervalRef.current = setInterval(updateTimer, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [onComplete]);

  const timerUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <div className="fixed inset-0 bg-[#070714] flex flex-col items-center justify-center text-center p-4 sm:p-6 overflow-hidden">
      {/* Ambient Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.06] pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] sm:w-[700px] sm:h-[700px] rounded-full bg-radial from-[#F4ACB7]/15 via-[#F3E5AB]/8 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[200px] h-[200px] rounded-full bg-[#E2C6FF]/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[15%] left-[15%] w-[250px] h-[250px] rounded-full bg-[#F3E5AB]/6 blur-3xl pointer-events-none" />

      {/* Decorative Hearts */}
      {isReady && (
        <>
          <motion.div
            animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[12%] left-[8%] text-[#F4ACB7]/20 sm:text-[#F4ACB7]/25"
          >
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 fill-current" />
          </motion.div>
          <motion.div
            animate={{ y: [10, -10, 10], rotate: [0, -5, 5, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute top-[20%] right-[12%] text-[#E2C6FF]/20 sm:text-[#E2C6FF]/25"
          >
            <Heart className="w-5 h-5 sm:w-7 sm:h-7 fill-current" />
          </motion.div>
          <motion.div
            animate={{ y: [-8, 8, -8], rotate: [0, 8, -8, 0] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute bottom-[18%] right-[18%] text-[#F3E5AB]/20"
          >
            <Heart className="w-7 h-7 sm:w-9 sm:h-9 fill-current" />
          </motion.div>
        </>
      )}

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl w-full"
      >
        {/* Sparkle Icon */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-14 h-14 sm:w-18 sm:h-18 mx-auto mb-6 rounded-full bg-gradient-to-tr from-[#F4ACB7]/25 via-[#F3E5AB]/25 to-[#E2C6FF]/25 border border-white/20 flex items-center justify-center shadow-[0_0_40px_rgba(244,172,183,0.2)]"
        >
          <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-[#F3E5AB]" />
        </motion.div>

        {/* Heading */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gold-shimmer tracking-tight mb-3">
          {BIRTHDAY_CONFIG.TIMER_HEADING}
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#FFF8F0]/60 font-light mb-10 sm:mb-14 px-4">
          {BIRTHDAY_CONFIG.TIMER_SUBTEXT}
        </p>

        {/* Date Label */}
        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-[#F4ACB7] mb-5 font-mono tracking-widest uppercase">
          <Clock className="w-4 h-4" />
          <span>Counting Down To {BIRTHDAY_CONFIG.TIMER_DATE_LABEL}</span>
        </div>

        {/* Timer Grid */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-lg mx-auto">
          {timerUnits.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.15 * index,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-card-luxury p-3 sm:p-5 rounded-2xl flex flex-col items-center justify-center border-white/15 shadow-[0_15px_35px_rgba(7,7,20,0.5)] group hover:border-[#F3E5AB]/40 transition-all duration-300"
            >
              <span className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold text-gold-shimmer tracking-tight block tabular-nums">
                {String(item.value).padStart(2, "0")}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#F4ACB7] mt-1.5 font-mono font-medium">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom Decorative Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-10 sm:mt-14 font-cursive text-lg sm:text-xl text-[#F4ACB7]/60"
        >
          crafted with love, for {BIRTHDAY_CONFIG.NAME}
        </motion.p>
      </motion.div>
    </div>
  );
}
