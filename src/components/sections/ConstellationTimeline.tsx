"use client";

import React from "react";
import { motion } from "framer-motion";
import { ScrapbookDecoration } from "../scrapbook/ScrapbookDecoration";
import { WashiTape, PaperClip, PencilStarDoodle } from "../scrapbook/DecorationElements";

interface Milestone {
  chapter: string;
  title: string;
  subtitle: string;
  description: string;
  rotation: number;
}

const milestones: Milestone[] = [
  {
    chapter: "Chapter I",
    title: "The First Spark",
    subtitle: "The Day Our Paths Crossed",
    description: "The quiet, beautiful moment the universe aligned and brought your light into my life. Everything became brighter from that exact instant.",
    rotation: -2,
  },
  {
    chapter: "Chapter II",
    title: "Moonlit Serenade",
    subtitle: "Endless Conversations",
    description: "Late night talks under starry skies, sharing whispered secrets, wild dreams, and uncontrollable laughter that bonded our hearts forever.",
    rotation: 3,
  },
  {
    chapter: "Chapter III",
    title: "Treasured Moments",
    subtitle: "Adventures & Warmth",
    description: "Every smile shared, every gentle look, every adventure taken — small ordinary moments that instantly felt like magic because of you.",
    rotation: -1.5,
  },
  {
    chapter: "Chapter IV",
    title: "Today & Forever",
    subtitle: "Celebrating Your Brilliance",
    description: "Honoring another magnificent year of your existence. Surrounding you with all the love, pride, and infinite joy you so deeply deserve.",
    rotation: 2,
  },
];

export function ConstellationTimeline() {
  return (
    <section id="timeline" className="relative py-16 sm:py-24 px-2 sm:px-4">
      {/* Margin Decorations */}
      <div className="absolute top-10 left-2 z-20">
        <ScrapbookDecoration side="left" delay={0.2}>
          <WashiTape color="#B5C4B1" width="110px" height="28px" rotation={-15} />
        </ScrapbookDecoration>
      </div>

      <div className="absolute top-1/3 -right-2 z-20">
        <ScrapbookDecoration side="right" delay={0.4}>
          <PaperClip color="#C5B358" size={46} rotation={-10} />
        </ScrapbookDecoration>
      </div>

      {/* Heading */}
      <div className="text-left mb-12 sm:mb-16">
        <span className="font-mono text-xs uppercase tracking-widest text-[#D4A0A0] block mb-1">
          ✦ Journal Entries ✦
        </span>
        <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#4A4036] tracking-tight">
          <span className="pencil-underline">Chapters of Our Journey</span>
        </h2>
        <p className="font-handwriting text-xl text-[#736B64] mt-2">
          Handwritten memories recorded in the margin...
        </p>
      </div>

      {/* Timeline Stream */}
      <div className="relative space-y-10 sm:space-y-14">
        {/* Margin Line Thread */}
        <div className="absolute left-4 sm:left-6 top-4 bottom-4 w-0.5 bg-dashed border-l-2 border-dashed border-[#D4A0A0]/50" />

        {milestones.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            className="relative pl-10 sm:pl-14"
          >
            {/* Margin Stamp Point */}
            <div className="absolute left-2 sm:left-4 top-4 -translate-x-1/2 w-5 h-5 rounded-full bg-[#FFFDF9] border-2 border-[#D4A0A0] flex items-center justify-center shadow-xs">
              <div className="w-2 h-2 rounded-full bg-[#D4A0A0]" />
            </div>

            {/* Paper Note Card */}
            <div
              className="relative bg-[#FFFDF9] border border-[#EAE0D5] p-5 sm:p-7 rounded-sm shadow-[2px_4px_12px_rgba(0,0,0,0.06)] max-w-2xl transition-transform hover:scale-[1.01]"
              style={{ transform: `rotate(${item.rotation}deg)` }}
            >
              {/* Tape fastening card */}
              <div className="absolute -top-3 right-6">
                <WashiTape
                  color={index % 2 === 0 ? "#D4A0A0" : "#D4B896"}
                  width="75px"
                  height="22px"
                  rotation={index % 2 === 0 ? 5 : -4}
                />
              </div>

              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-[#D4A0A0] uppercase tracking-wider">
                  {item.chapter}
                </span>
                <span className="font-handwriting text-base text-[#8B7E74]">
                  {item.subtitle}
                </span>
              </div>

              <h3 className="font-serif-luxury text-xl sm:text-2xl text-[#4A4036] font-semibold mb-2">
                {item.title}
              </h3>

              <p className="font-sans-clean text-sm text-[#736B64] leading-relaxed font-light">
                {item.description}
              </p>

              <div className="mt-3 flex justify-end">
                <PencilStarDoodle />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
