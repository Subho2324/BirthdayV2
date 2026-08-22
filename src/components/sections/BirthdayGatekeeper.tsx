"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BIRTHDAY_CONFIG } from "@/lib/birthdayConfig";
import { CountdownLockScreen } from "./CountdownLockScreen";
import { IntroAnimationSequence } from "../intro/IntroAnimationSequence";

type Phase = "TIMER" | "INTRO_ANIMATION" | "MAIN_SITE";

interface BirthdayGatekeeperProps {
  children: React.ReactNode;
}

export function BirthdayGatekeeper({ children }: BirthdayGatekeeperProps) {
  const [phase, setPhase] = useState<Phase | null>(null);

  useEffect(() => {
    if (!BIRTHDAY_CONFIG.TIMER_ENABLED) {
      // Debug mode: start with a short simulated timer
      setPhase("TIMER");
    } else {
      const now = new Date().getTime();
      const target = BIRTHDAY_CONFIG.BIRTHDAY_DATE.getTime();
      if (now >= target) {
        // Birthday has already passed, go straight to intro
        setPhase("INTRO_ANIMATION");
      } else {
        setPhase("TIMER");
      }
    }
  }, []);

  const handleTimerComplete = useCallback(() => {
    setPhase("INTRO_ANIMATION");
  }, []);

  const handleIntroComplete = useCallback(() => {
    setPhase("MAIN_SITE");
  }, []);

  // Don't render anything until phase is determined (avoids hydration mismatch)
  if (phase === null) {
    return (
      <div className="fixed inset-0 bg-[#070714] z-[9999]" />
    );
  }

  return (
    <>
      {/* Phase 1: Timer Lock Screen */}
      <AnimatePresence>
        {phase === "TIMER" && (
          <motion.div
            key="timer"
            exit={{ opacity: 0, filter: "blur(20px)" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9999]"
          >
            <CountdownLockScreen onComplete={handleTimerComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 2: Intro Animation Sequence */}
      <AnimatePresence>
        {phase === "INTRO_ANIMATION" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(12px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9998]"
          >
            <IntroAnimationSequence onComplete={handleIntroComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 3: Main Birthday Site */}
      <AnimatePresence>
        {phase === "MAIN_SITE" && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
