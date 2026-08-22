"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX, Play, Pause, Disc } from "lucide-react";

export function MusicSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-40"
    >
      <div className="bg-[#FFFDF9] border border-[#EAE0D5] py-2 px-4 rounded-full flex items-center gap-3 shadow-[2px_4px_15px_rgba(0,0,0,0.1)] select-none">
        {/* Spinning Vinyl Icon */}
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="text-[#D4A0A0]"
          >
            <Disc className="w-6 h-6 sm:w-7 sm:h-7" />
          </motion.div>
        </div>

        {/* Track Title */}
        <div className="flex flex-col text-left pr-1">
          <span className="text-xs font-serif-luxury font-semibold text-[#4A4036]">Birthday Cassette</span>
          <span className="text-[10px] font-handwriting text-[#D4A0A0] hidden sm:inline">Soft Scrapbook Soundtrack</span>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="p-2 rounded-full bg-[#D4A0A0]/15 text-[#D4A0A0] hover:bg-[#D4A0A0]/30 transition-colors cursor-pointer"
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
        </button>

        {/* Mute Button */}
        <button
          onClick={toggleMute}
          className="p-2 text-[#736B64] hover:text-[#4A4036] transition-colors cursor-pointer"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </motion.div>
  );
}
