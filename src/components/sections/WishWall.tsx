"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Heart } from "lucide-react";
import { WashiTape } from "../scrapbook/DecorationElements";
import { BIRTHDAY_CONFIG } from "@/lib/birthdayConfig";

interface Wish {
  id: number;
  author: string;
  message: string;
  time: string;
  rotation: number;
}

const initialWishes: Wish[] = [
  {
    id: 1,
    author: "With Endless Love",
    message: `Wishing you a magnificent year filled with boundless laughter, thrilling breakthroughs, and unforgettable warmth! Happy Birthday ${BIRTHDAY_CONFIG.NAME}! ✨`,
    time: "Just now",
    rotation: -1.5,
  },
  {
    id: 2,
    author: "Forever Admirer",
    message: "May your light continue to illuminate every room you walk into. You deserve all the joy in the universe!",
    time: "Today",
    rotation: 2,
  },
  {
    id: 3,
    author: "Secret Wish",
    message: "Keep smiling and radiating brilliance wherever you go! Cheers to your extraordinary journey ahead 🥂",
    time: "Today",
    rotation: -1,
  },
];

export function WishWall() {
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newWish: Wish = {
      id: Date.now(),
      author: name.trim() || "Anonymous Wish",
      message: message.trim(),
      time: "Just now",
      rotation: (Math.random() - 0.5) * 4,
    };

    setWishes([newWish, ...wishes]);
    setName("");
    setMessage("");
  };

  return (
    <section id="wishes" className="relative py-16 sm:py-24 px-2 sm:px-4">
      {/* Heading */}
      <div className="text-left mb-12 sm:mb-16">
        <span className="font-mono text-xs uppercase tracking-widest text-[#D4A0A0] block mb-1">
          ✍️ Handwritten Registry
        </span>
        <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#4A4036] tracking-tight">
          <span className="pencil-underline">Wish Registry Notes</span>
        </h2>
        <p className="font-handwriting text-xl text-[#736B64] mt-2">
          Pin your sweet birthday note into {BIRTHDAY_CONFIG.NAME}{"'"}s journal...
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Form Card */}
        <div className="lg:col-span-1 h-fit bg-[#FFFDF9] border border-[#EAE0D5] p-6 sm:p-8 rounded-sm shadow-[3px_5px_15px_rgba(0,0,0,0.06)] relative">
          <div className="absolute -top-3 left-6">
            <WashiTape color="#D4A0A0" width="70px" height="20px" rotation={-3} />
          </div>

          <h3 className="font-serif-luxury text-xl text-[#4A4036] mb-4 flex items-center gap-2 font-semibold">
            <Heart className="w-5 h-5 text-[#D4A0A0]" />
            Write a Note
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8B7E74] mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Someone Special"
                className="w-full px-3.5 py-2.5 rounded-sm bg-[#FDF8F0] border border-[#EAE0D5] text-sm text-[#4A4036] placeholder-[#8B7E74]/50 focus:outline-none focus:border-[#D4A0A0] font-handwriting text-lg"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8B7E74] mb-1.5">
                Birthday Note
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Write your sweet birthday message..."
                className="w-full px-3.5 py-2.5 rounded-sm bg-[#FDF8F0] border border-[#EAE0D5] text-sm text-[#4A4036] placeholder-[#8B7E74]/50 focus:outline-none focus:border-[#D4A0A0] resize-none font-handwriting text-lg leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-sm bg-[#D4A0A0] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-xs hover:bg-[#C99292] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Tape Note to Journal</span>
            </button>
          </form>
        </div>

        {/* Wishes List */}
        <div className="lg:col-span-2 space-y-5">
          {wishes.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative bg-[#FFFDF9] border border-[#EAE0D5] p-6 rounded-sm shadow-[2px_4px_10px_rgba(0,0,0,0.05)]"
              style={{ transform: `rotate(${item.rotation}deg)` }}
            >
              <div className="absolute -top-2.5 right-6">
                <WashiTape color="#B5C4B1" width="60px" height="18px" rotation={3} />
              </div>

              <div className="flex justify-between items-center mb-2">
                <span className="font-handwriting text-2xl text-[#D4A0A0]">
                  {item.author}
                </span>
                <span className="text-[10px] font-mono text-[#8B7E74]">{item.time}</span>
              </div>
              <p className="font-sans-clean text-sm text-[#736B64] leading-relaxed font-light">
                {item.message}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
