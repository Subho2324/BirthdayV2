"use client";

import React from "react";
import { motion } from "framer-motion";

/** ── Washi Tape Element ────────────────────────────────────────── */
interface WashiTapeProps {
  color?: string;
  width?: string;
  height?: string;
  rotation?: number;
  className?: string;
}

export function WashiTape({
  color = "#D4A0A0",
  width = "130px",
  height = "32px",
  rotation = -12,
  className = "",
}: WashiTapeProps) {
  return (
    <div
      className={`relative inline-block pointer-events-none select-none ${className}`}
      style={{
        width,
        height,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <svg
        viewBox="0 0 130 32"
        className="w-full h-full filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
        preserveAspectRatio="none"
      >
        <rect
          width="130"
          height="32"
          fill={color}
          fillOpacity="0.55"
          rx="2"
        />
        {/* Subtle tape texture lines */}
        <path
          d="M0 4 Q 32.5 1, 65 4 T 130 4 M0 28 Q 32.5 25, 65 28 T 130 28"
          stroke="#000000"
          strokeOpacity="0.06"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M 5 0 L 0 8 L 4 16 L 1 24 L 6 32 M 125 0 L 130 8 L 126 16 L 129 24 L 124 32"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    </div>
  );
}

/** ── Paper Clip Element ────────────────────────────────────────── */
interface PaperClipProps {
  color?: string;
  size?: number;
  rotation?: number;
  className?: string;
}

export function PaperClip({
  color = "#C5B358",
  size = 48,
  rotation = 15,
  className = "",
}: PaperClipProps) {
  return (
    <div
      className={`inline-block pointer-events-none select-none ${className}`}
      style={{
        width: size / 2,
        height: size,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <svg
        viewBox="0 0 24 60"
        className="w-full h-full filter drop-shadow-[1px_2px_4px_rgba(0,0,0,0.18)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 5 L12 55 M12 5 Q18 5 18 15 L18 45 Q18 55 12 55 M12 10 Q6 10 6 20 L6 40 Q6 50 12 50"
          stroke={color}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/** ── Pressed Flower Element ────────────────────────────────────── */
interface PressedFlowerProps {
  size?: number;
  rotation?: number;
  className?: string;
}

export function PressedFlower({
  size = 120,
  rotation = 8,
  className = "",
}: PressedFlowerProps) {
  return (
    <motion.div
      className={`inline-block pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: size,
        transform: `rotate(${rotation}deg)`,
      }}
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 0.9 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full filter drop-shadow-[2px_4px_8px_rgba(0,0,0,0.1)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Stem */}
        <path
          d="M 50 95 Q 48 70, 50 45 Q 52 30, 50 15"
          stroke="#7A8B7B"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Leaf 1 */}
        <path
          d="M 50 65 Q 35 60, 30 50 Q 42 52, 50 65"
          fill="#B5C4B1"
          stroke="#7A8B7B"
          strokeWidth="1"
          opacity="0.85"
        />
        {/* Leaf 2 */}
        <path
          d="M 50 55 Q 65 48, 70 38 Q 58 42, 50 55"
          fill="#9EB09B"
          stroke="#7A8B7B"
          strokeWidth="1"
          opacity="0.85"
        />
        {/* Petals */}
        <circle cx="50" cy="22" r="14" fill="#D4A0A0" opacity="0.75" />
        <circle cx="38" cy="28" r="13" fill="#E2B4B4" opacity="0.75" />
        <circle cx="62" cy="28" r="13" fill="#D4A0A0" opacity="0.75" />
        <circle cx="43" cy="38" r="12" fill="#E2B4B4" opacity="0.75" />
        <circle cx="57" cy="38" r="12" fill="#C99292" opacity="0.75" />
        {/* Flower Center */}
        <circle cx="50" cy="30" r="7" fill="#D4B896" />
        <circle cx="50" cy="30" r="4" fill="#8B7E74" opacity="0.6" />
      </svg>
    </motion.div>
  );
}

/** ── Sticky Note Element ────────────────────────────────────────── */
interface StickyNoteProps {
  text: string;
  color?: string;
  rotation?: number;
  tapeColor?: string;
  className?: string;
}

export function StickyNote({
  text,
  color = "#F0D5C8",
  rotation = -4,
  tapeColor = "#D4A0A0",
  className = "",
}: StickyNoteProps) {
  return (
    <div
      className={`relative p-5 rounded-sm shadow-[3px_5px_15px_rgba(0,0,0,0.08)] pointer-events-none select-none max-w-[200px] ${className}`}
      style={{
        backgroundColor: color,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {/* Tape on top */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
        <WashiTape color={tapeColor} width="70px" height="20px" rotation={0} />
      </div>
      <p className="font-handwriting text-xl text-[#4A4036] leading-relaxed pt-2">
        {text}
      </p>
    </div>
  );
}

/** ── Bubu Bear Sticker Element ───────────────────────────────────── */
export function BubuSticker({
  rotation = 6,
  size = 90,
  src = "/stickers/bubududu1.webp",
  className = "",
}: {
  rotation?: number;
  size?: number;
  src?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-block pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: size,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <div className="absolute -top-2 left-2 z-10">
        <WashiTape width="50px" height="16px" rotation={-5} />
      </div>
      <img
        src={src}
        alt="Bubu & Dudu sticker"
        className="w-full h-full object-contain filter drop-shadow-[2px_4px_8px_rgba(0,0,0,0.12)]"
      />
    </div>
  );
}

/** ── Dudu Character Sticker Element ───────────────────────────── */
export function DuduSticker({
  rotation = -8,
  size = 85,
  src = "/stickers/bubududu2.webp",
  className = "",
}: {
  rotation?: number;
  size?: number;
  src?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-block pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: size,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <div className="absolute -top-2 right-1 z-10">
        <WashiTape color="#B5C4B1" width="45px" height="15px" rotation={6} />
      </div>
      <img
        src={src}
        alt="Bubu & Dudu sticker"
        className="w-full h-full object-contain filter drop-shadow-[2px_4px_8px_rgba(0,0,0,0.12)]"
      />
    </div>
  );
}

/** ── Vintage Postage Stamp ─────────────────────────────────────── */
export function PostageStamp({
  label = "LOVE",
  rotation = 5,
  size = 80,
  className = "",
}: {
  label?: string;
  rotation?: number;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`inline-block pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: size * 1.15,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <div className="w-full h-full bg-[#FFFDF9] p-2 border-2 border-dashed border-[#D4A0A0] shadow-[2px_3px_8px_rgba(0,0,0,0.1)] rounded-xs flex flex-col items-center justify-center text-center">
        <div className="w-full flex-1 border border-[#D4A0A0]/40 bg-[#FDF8F0] p-1 flex flex-col items-center justify-center">
          <span className="text-xs text-[#D4A0A0]">★</span>
          <span className="font-serif-luxury text-sm font-bold tracking-widest text-[#8B7E74]">
            {label}
          </span>
          <span className="text-[9px] font-mono text-[#D4A0A0] mt-0.5">♡</span>
        </div>
      </div>
    </div>
  );
}

/** ── Coffee Stain Watermark ────────────────────────────────────── */
export function CoffeeStain({ className = "" }: { className?: string }) {
  return (
    <div
      className={`coffee-stain pointer-events-none select-none ${className}`}
    />
  );
}

/** ── Pencil Doodle SVGs (Arrow, Heart, Underline, Stars) ──────── */
export function PencilArrowDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 40"
      className={`w-16 h-8 pointer-events-none select-none opacity-60 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 5 25 Q 35 10, 65 20 M 55 12 L 68 21 L 58 29"
        stroke="#8B7E74"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        strokeDasharray="4 2"
      />
    </svg>
  );
}

export function PencilHeartDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={`w-8 h-8 pointer-events-none select-none opacity-70 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 20 32 C 10 24, 4 16, 8 10 C 12 5, 18 8, 20 12 C 22 8, 28 5, 32 10 C 36 16, 30 24, 20 32 Z"
        stroke="#D4A0A0"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function PencilStarDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 30 30"
      className={`w-6 h-6 pointer-events-none select-none opacity-60 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 15 2 L 18 11 L 27 12 L 20 18 L 22 27 L 15 22 L 8 27 L 10 18 L 3 12 L 12 11 Z"
        stroke="#D4B896"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
