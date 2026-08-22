"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lightbox } from "../ui/Lightbox";

import { ScrapbookDecoration } from "../scrapbook/ScrapbookDecoration";
import {
  WashiTape,
  PaperClip,
  StickyNote,
  PressedFlower,
  BubuSticker,
  DuduSticker,
  PencilArrowDoodle,
} from "../scrapbook/DecorationElements";

interface PhotoMemory {
  id: number;
  url: string;
  label: string;
  title: string;
  description: string;
  note: string;
  rotation: string;
  tapeColor: string;
  tapePosition?: "top-center" | "top-left" | "top-right";
  isCouplePhoto?: boolean;
  bubuSticker?: boolean;
  duduSticker?: boolean;
  paperClip?: boolean;
  pressedFlower?: boolean;
  arrowDoodle?: boolean;
}

/* ✏️ CUSTOMIZE: Replace these with your own photos and captions */
const photoMemories: PhotoMemory[] = [
  {
    id: 1,
    url: "/photo01.jpg",
    label: "A SPECIAL MOMENT",
    title: "Treasured Memory",
    description: "Replace this with a caption for your first photo.",
    note: "add your note here ♡",
    rotation: "-rotate-2 sm:-rotate-3",
    tapeColor: "#D4A0A0",
    tapePosition: "top-center",
    bubuSticker: true,
  },
  {
    id: 2,
    url: "/photo02.jpg",
    label: "A LITTLE MOMENT",
    title: "Captured Joy",
    description: "Add your own description for this photo.",
    note: "your handwritten note.",
    rotation: "rotate-3 sm:rotate-4",
    tapeColor: "#B5C4B1",
    tapePosition: "top-right",
    arrowDoodle: true,
  },
  {
    id: 3,
    url: "/photo03.webp",
    label: "SIMPLY BEAUTIFUL",
    title: "A Quiet Moment",
    description: "Your caption goes here.",
    note: "a sweet little note ♡",
    rotation: "-rotate-1 sm:-rotate-2",
    tapeColor: "#D4B896",
    tapePosition: "top-left",
    pressedFlower: true,
  },
  {
    id: 4,
    url: "/photo04.jpg",
    label: "RANDOM MEMORY",
    title: "That Easy Smile",
    description: "Describe what makes this photo special.",
    note: "definitely keeping this one.",
    rotation: "rotate-2 sm:rotate-3",
    tapeColor: "#D4A0A0",
    paperClip: true,
    duduSticker: true,
  },
  {
    id: 5,
    url: "/photo05.jpg",
    label: "SOFT MOMENTS",
    title: "A Gentle Memory",
    description: "Write your own caption.",
    note: "a quiet moment.",
    rotation: "-rotate-2 sm:-rotate-3",
    tapeColor: "#B5C4B1",
    tapePosition: "top-center",
    pressedFlower: true,
  },
  {
    id: 6,
    url: "/photo06.jpeg",
    label: "FAVOURITE PHOTO",
    title: "Together",
    description: "A photo that means the most.",
    note: "this one is special ♡",
    rotation: "rotate-1 sm:rotate-2",
    tapeColor: "#D4A0A0",
    tapePosition: "top-center",
    isCouplePhoto: true,
    pressedFlower: true,
  },
];

export function MemoryGallery() {
  const [selectedImage, setSelectedImage] = useState<PhotoMemory | null>(null);

  return (
    <section id="gallery" className="relative py-16 sm:py-28 px-3 sm:px-6 overflow-hidden">
      {/* Background Scrapbook Margin Accents */}
      <div className="absolute top-10 right-4 z-10 hidden lg:block">
        <ScrapbookDecoration side="right" delay={0.3}>
          <StickyNote text="my favorites ♡" color="#F0D5C8" rotation={7} />
        </ScrapbookDecoration>
      </div>

      <div className="absolute top-1/3 -left-3 z-10 hidden sm:block">
        <ScrapbookDecoration side="left" delay={0.5}>
          <PaperClip color="#C5B358" size={54} rotation={-15} />
        </ScrapbookDecoration>
      </div>

      {/* Header */}
      <div className="max-w-4xl mx-auto text-left mb-14 sm:mb-20">
        <span className="font-mono text-xs uppercase tracking-widest text-[#D4A0A0] block mb-1">
          📷 Photo Album
        </span>
        <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#4A4036] tracking-tight">
          <span className="pencil-underline">Polaroid Memories</span>
        </h2>
        <p className="font-handwriting text-xl sm:text-2xl text-[#736B64] mt-3 max-w-xl leading-relaxed">
          Every moment captured and taped into our journal...
        </p>
      </div>

      {/* Organic Scrapbook Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12 lg:gap-14 items-start">
        {photoMemories.map((photo, index) => {
          const isCouple = photo.isCouplePhoto;

          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 45, rotate: index % 2 === 0 ? -4 : 4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
                type: "spring",
                damping: 22,
                stiffness: 120,
              }}
              onClick={() => setSelectedImage(photo)}
              className={`group relative cursor-pointer select-none transition-transform duration-300 hover:z-30 hover:scale-[1.03] ${
                isCouple ? "md:col-span-2 lg:col-span-1 lg:scale-105" : ""
              }`}
            >
              {/* Main Photo Polaroid Card */}
              <div
                className={`relative bg-[#FFFDF9] border border-[#EAE0D5] p-4 sm:p-5 rounded-sm shadow-[4px_8px_20px_rgba(0,0,0,0.07)] transition-all duration-300 group-hover:shadow-[8px_16px_30px_rgba(0,0,0,0.12)] ${photo.rotation}`}
              >
                {/* Washi Tape Accent */}
                <div
                  className={`absolute -top-4 z-20 pointer-events-none ${
                    photo.tapePosition === "top-left"
                      ? "left-4"
                      : photo.tapePosition === "top-right"
                      ? "right-4"
                      : "left-1/2 -translate-x-1/2"
                  }`}
                >
                  <WashiTape
                    color={photo.tapeColor}
                    width={isCouple ? "95px" : "80px"}
                    height="22px"
                    rotation={index % 2 === 0 ? -5 : 5}
                  />
                </div>

                {/* Paper Clip Decoration */}
                {photo.paperClip && (
                  <div className="absolute -top-5 left-4 z-20 pointer-events-none">
                    <PaperClip color="#C5B358" size={50} rotation={-12} />
                  </div>
                )}

                {/* Arrow Doodle Accent */}
                {photo.arrowDoodle && (
                  <div className="absolute -bottom-6 -right-6 z-20 hidden sm:block pointer-events-none" style={{ transform: 'rotate(-15deg)' }}>
                    <PencilArrowDoodle />
                  </div>
                )}

                {/* Pressed Flower Accent */}
                {photo.pressedFlower && (
                  <div className="absolute -top-6 -right-5 z-20 pointer-events-none opacity-85">
                    <PressedFlower size={75} rotation={12} />
                  </div>
                )}

                {/* Bubu / Dudu Character Stickers */}
                {photo.bubuSticker && (
                  <div className="absolute -bottom-5 -left-5 z-20 pointer-events-none">
                    <BubuSticker size={85} rotation={-8} src="/stickers/bubududu1.webp" />
                  </div>
                )}
                {photo.duduSticker && (
                  <div className="absolute -bottom-6 -right-5 z-20 pointer-events-none">
                    <DuduSticker size={80} rotation={10} src="/stickers/bubududu3.webp" />
                  </div>
                )}

                {/* Photo Image Frame */}
                <div
                  className={`relative w-full overflow-hidden bg-[#F5F0EB] rounded-xs mb-4 border border-[#EBE3D7] ${
                    isCouple ? "aspect-[4/3]" : "aspect-[4/5]"
                  }`}
                >
                  <Image
                    src={photo.url}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 350px"
                    quality={85}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Polaroid Printed Captions & Handwritten Notes */}
                <div className="pt-1 px-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#D4A0A0] font-semibold">
                      {photo.label}
                    </span>
                    {isCouple && (
                      <span className="inline-block bg-[#FFE4EC] text-[#D4A0A0] font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold">
                        Special ♥
                      </span>
                    )}
                  </div>

                  <h3 className="font-handwriting text-2xl sm:text-3xl text-[#4A4036] font-semibold mt-1">
                    {photo.title}
                  </h3>

                  <p className="font-sans-clean text-xs sm:text-sm text-[#736B64] mt-1.5 leading-relaxed">
                    {photo.description}
                  </p>

                  {/* Tiny Handwritten Annotation */}
                  <div className="mt-3 pt-2 border-t border-[#F3EBE0]/80 flex items-center justify-between">
                    <span className="font-handwriting text-base sm:text-lg text-[#8B7E74] italic">
                      "{photo.note}"
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Preview Modal */}
      <Lightbox
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageSrc={selectedImage?.url || ""}
        caption={
          selectedImage
            ? `${selectedImage.title} — "${selectedImage.note}"`
            : undefined
        }
      />
    </section>
  );
}
