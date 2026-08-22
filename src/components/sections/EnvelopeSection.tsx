"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { MailOpen } from "lucide-react";
import { WashiTape, PostageStamp } from "../scrapbook/DecorationElements";
import { ScrapbookDecoration } from "../scrapbook/ScrapbookDecoration";
import { BIRTHDAY_CONFIG } from "@/lib/birthdayConfig";

/* ── Letter paragraphs, each revealed one at a time ─────────────── */
/* ✏️ CUSTOMIZE: Replace these placeholder paragraphs with your own heartfelt letter */
const letterParagraphs = [
  {
    type: "text" as const,
    content:
      "Write your heartfelt birthday message here. This is the first paragraph your reader will see.",
  },
  {
    type: "text" as const,
    content:
      "Add more paragraphs to tell them how much they mean to you. Each paragraph will animate in one at a time.",
  },
  {
    type: "list" as const,
    content: [
      "List the things you love about them.",
      "Their smile.",
      "Their laugh.",
      "Their kindness.",
      "The little things they do.",
    ],
  },
  {
    type: "emphasis" as const,
    content:
      "Use **bold** text with double asterisks for emphasis — it will render as styled strong text.",
  },
  {
    type: "text" as const,
    content:
      "Continue with more of your personal message. Make it as long or short as you like.",
  },
  {
    type: "bold-line" as const,
    content: "Happy Birthday! 🎂🌸",
  },
  {
    type: "bold-line" as const,
    content: "You are loved.",
  },
];

/* ── Framer Motion variants ─────────────────────────────────────── */
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.6,
      delayChildren: 0.4,
    },
  },
};

const paragraphVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const listItemVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
};

const signOffVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, delay: 0.3 },
  },
};

/* ── Helper: render bold fragments wrapped in **..** ────────────── */
function renderWithBold(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#4A4036]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    // Render "you" in italic when standalone word context
    return <span key={i}>{part}</span>;
  });
}

/* ── Component ──────────────────────────────────────────────────── */
export function EnvelopeSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="relative py-16 sm:py-24 px-2 sm:px-4">
      {/* Margin Stamp */}
      <div className="absolute top-8 right-2 z-20">
        <ScrapbookDecoration side="right" delay={0.2}>
          <PostageStamp label="LOVE" rotation={8} />
        </ScrapbookDecoration>
      </div>

      {/* Heading */}
      <div className="text-left mb-12 sm:mb-16">
        <span className="font-mono text-xs uppercase tracking-widest text-[#D4A0A0] block mb-1">
          💌 Tucked Letter
        </span>
        <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#4A4036] tracking-tight">
          <span className="pencil-underline">A Private Note</span>
        </h2>
        <p className="font-handwriting text-xl text-[#736B64] mt-2">
          Sealed with love, meant only for your eyes...
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* ── Sealed Envelope ──────────────────────────────────── */
          <motion.div
            key="sealed-envelope"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setIsOpen(true)}
            className="relative max-w-lg mx-auto cursor-pointer bg-[#FFFDF9] border border-[#EAE0D5] p-8 sm:p-12 rounded-sm shadow-[3px_6px_20px_rgba(0,0,0,0.08)] flex flex-col items-center gap-6 group select-none"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <WashiTape color="#D4A0A0" width="100px" height="24px" rotation={-2} />
            </div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D4A0A0] text-white flex items-center justify-center shadow-[0_4px_15px_rgba(212,160,160,0.4)] group-hover:scale-110 transition-transform duration-300">
              <MailOpen className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>

            <div className="space-y-1 text-center">
              <span className="font-mono text-xs uppercase tracking-widest text-[#D4A0A0] block">
                Wax Sealed Paper Letter
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#4A4036] font-semibold">
                To {BIRTHDAY_CONFIG.NAME}
              </h3>
              <p className="font-handwriting text-lg text-[#736B64] pt-1">
                Tap wax seal to unseal letter
              </p>
            </div>
          </motion.div>
        ) : (
          /* ── Unfolded Letter ─────────────────────────────────── */
          <motion.div
            key="unfolded-letter"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mx-auto bg-[#FFFDF9] border border-[#EAE0D5] p-8 sm:p-12 rounded-sm shadow-[4px_8px_25px_rgba(0,0,0,0.08)] relative"
          >
            <div className="absolute -top-3 left-8">
              <WashiTape color="#B5C4B1" width="80px" height="22px" rotation={-5} />
            </div>

            {/* Salutation */}
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-handwriting text-4xl sm:text-5xl text-[#D4A0A0] mb-8 font-normal"
            >
              Dear {BIRTHDAY_CONFIG.NAME}, ♡
            </motion.h3>

            {/* Letter Body — paragraph-by-paragraph reveal */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-5 sm:space-y-6 font-sans-clean text-sm sm:text-[15px] text-[#5A5149] leading-relaxed font-light"
            >
              {letterParagraphs.map((para, i) => {
                if (para.type === "list") {
                  return (
                    <motion.div
                      key={i}
                      variants={paragraphVariants}
                      className="pl-1 space-y-1.5 py-2"
                    >
                      {(para.content as string[]).map((item, j) => (
                        <motion.p
                          key={j}
                          variants={listItemVariants}
                          className="font-handwriting text-base sm:text-lg text-[#6B5E56] italic"
                        >
                          {item}
                        </motion.p>
                      ))}
                    </motion.div>
                  );
                }

                if (para.type === "bold-line") {
                  return (
                    <motion.p
                      key={i}
                      variants={paragraphVariants}
                      className="font-semibold text-base sm:text-lg text-[#4A4036] py-1"
                    >
                      {para.content as string}
                    </motion.p>
                  );
                }

                if (para.type === "emphasis") {
                  return (
                    <motion.p key={i} variants={paragraphVariants}>
                      {renderWithBold(para.content as string)}
                    </motion.p>
                  );
                }

                /* default: plain text */
                return (
                  <motion.p key={i} variants={paragraphVariants}>
                    {para.content as string}
                  </motion.p>
                );
              })}
            </motion.div>

            {/* Sign-off */}
            <motion.div
              variants={signOffVariants}
              initial="hidden"
              animate="visible"
              className="mt-10 pt-6 border-t border-[#EAE0D5] flex flex-col items-end"
            >
              <p className="font-handwriting text-2xl sm:text-3xl text-[#8B7E74] italic">
                With all my love,
              </p>
              <p className="font-handwriting text-2xl sm:text-3xl text-[#D4A0A0] font-semibold mt-1">
                — Your Name Here ♡
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
