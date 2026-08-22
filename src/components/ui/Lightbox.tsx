"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  caption?: string;
}

export function Lightbox({ isOpen, onClose, imageSrc, caption }: LightboxProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-8 select-none"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0, rotate: -2 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.88, opacity: 0, rotate: 2 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-[#FFFDF9] border border-[#EAE0D5] rounded-sm p-4 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)] max-h-[92vh] flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#F5F0EB] text-[#4A4036] hover:bg-[#EAE0D5] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Photo Print Container */}
            <div className="relative w-full rounded-xs overflow-hidden bg-[#F5F0EB] border border-[#EBE3D7] flex-1 max-h-[75vh]">
              <img
                src={imageSrc}
                alt={caption || "Memory detail"}
                className="w-full h-full object-contain mx-auto"
              />
            </div>

            {/* Caption */}
            {caption && (
              <div className="mt-4 pt-2 border-t border-[#F3EBE0] text-center">
                <p className="font-handwriting text-2xl sm:text-3xl text-[#4A4036]">
                  {caption}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
