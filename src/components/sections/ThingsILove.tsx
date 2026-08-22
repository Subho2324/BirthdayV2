"use client";

import React from "react";
import { motion } from "framer-motion";
import { WashiTape, PencilHeartDoodle } from "../scrapbook/DecorationElements";
import { ScrapbookDecoration } from "../scrapbook/ScrapbookDecoration";

interface Trait {
  title: string;
  subtitle: string;
  description: string;
  color: string;
  tapeColor: string;
  rotation: number;
}

const traits: Trait[] = [
  {
    title: "Your Radiance",
    subtitle: "Lighting Up Every Room",
    description: "The effortless way your energy warms up any atmosphere, turning heavy days into pure sunshine.",
    color: "#FDF8F0",
    tapeColor: "#D4A0A0",
    rotation: -3,
  },
  {
    title: "Your Kind Heart",
    subtitle: "Selfless Compassion",
    description: "Your deep capacity for love, empathy, and the soothing comfort you extend to everyone around you.",
    color: "#F0D5C8",
    tapeColor: "#B5C4B1",
    rotation: 2.5,
  },
  {
    title: "Your Brilliance",
    subtitle: "Sharp Mind & Creativity",
    description: "Your sharp intellect, articulate thoughts, and the creative passion with which you pursue what you love.",
    color: "#FDF8F0",
    tapeColor: "#D4B896",
    rotation: -2,
  },
  {
    title: "Your Laughter",
    subtitle: "Pure Magic",
    description: "The sound of your genuine, uncontrollable laugh — easily the most soothing soundtrack in the world.",
    color: "#F5F0EB",
    tapeColor: "#D4A0A0",
    rotation: 3,
  },
  {
    title: "Your Soul",
    subtitle: "Calm & Deep Resonance",
    description: "Your playful yet grounded spirit that brings comfort, stillness, and immense peace.",
    color: "#F0D5C8",
    tapeColor: "#B5C4B1",
    rotation: -2.5,
  },
  {
    title: "Your Authenticity",
    subtitle: "Unapologetically You",
    description: "The inspiring way you stay true to your values — confident, elegant, and beautifully original.",
    color: "#FDF8F0",
    tapeColor: "#D4B896",
    rotation: 2,
  },
];

export function ThingsILove() {
  return (
    <section id="reasons" className="relative py-16 sm:py-24 px-2 sm:px-4">
      {/* Margin Sticky Note */}
      <div className="absolute top-6 left-2 z-20">
        <ScrapbookDecoration side="left" delay={0.2}>
          <WashiTape color="#D4A0A0" width="100px" height="26px" rotation={-10} />
        </ScrapbookDecoration>
      </div>

      {/* Heading */}
      <div className="text-left mb-12 sm:mb-16">
        <span className="font-mono text-xs uppercase tracking-widest text-[#D4A0A0] block mb-1">
          📌 Sticky Notes
        </span>
        <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#4A4036] tracking-tight">
          <span className="pencil-underline">Why You Are Extraordinary</span>
        </h2>
        <p className="font-handwriting text-xl text-[#736B64] mt-2">
          Notes pinned across our journal pages...
        </p>
      </div>

      {/* Tilted Sticky Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {traits.map((trait, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            className="relative p-6 sm:p-7 rounded-sm shadow-[3px_5px_15px_rgba(0,0,0,0.06)] border border-[#EAE0D5] transition-transform duration-300 hover:scale-[1.02]"
            style={{
              backgroundColor: trait.color,
              transform: `rotate(${trait.rotation}deg)`,
            }}
          >
            {/* Washi Tape Fastener */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <WashiTape color={trait.tapeColor} width="70px" height="20px" rotation={index % 2 === 0 ? 4 : -4} />
            </div>

            <span className="font-mono text-[10px] uppercase tracking-widest text-[#D4A0A0] block mb-1">
              {trait.subtitle}
            </span>

            <h3 className="font-serif-luxury text-xl sm:text-2xl text-[#4A4036] font-semibold mb-2">
              {trait.title}
            </h3>

            <p className="font-sans-clean text-xs sm:text-sm text-[#736B64] leading-relaxed font-light">
              {trait.description}
            </p>

            <div className="mt-3 flex justify-end">
              <PencilHeartDoodle />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
