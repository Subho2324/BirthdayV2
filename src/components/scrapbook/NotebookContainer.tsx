"use client";

import React from "react";

interface NotebookContainerProps {
  children: React.ReactNode;
}

export function NotebookContainer({ children }: NotebookContainerProps) {
  return (
    <div className="relative min-h-screen bg-[#070714] py-8 sm:py-16 px-2 sm:px-6 md:px-12 overflow-hidden flex flex-col items-center">
      {/* Outer shadow backdrop for physical notebook feel */}
      <div className="relative w-full max-w-5xl bg-scrapbook-paper min-h-[90vh] shadow-[0_20px_60px_rgba(0,0,0,0.4)] rounded-md overflow-hidden border border-[#EAE0D5]">
        {/* Ruled Lines Overlay */}
        <div className="absolute inset-0 bg-ruled-lines mt-20 opacity-60 pointer-events-none" />

        {/* Red Notebook Margin Lines */}
        <div className="absolute top-0 bottom-0 left-8 sm:left-16 md:left-24 w-0.5 bg-[#FFB3B3] opacity-60 pointer-events-none" />
        <div className="absolute top-0 bottom-0 left-[36px] sm:left-[68px] md:left-[100px] w-0.5 bg-[#FFB3B3] opacity-30 pointer-events-none" />

        {/* Notebook Binding Spiral Holes along left margin */}
        <div className="absolute top-0 bottom-0 left-2 sm:left-4 flex flex-col justify-around py-8 pointer-events-none z-20">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#070714] shadow-inner opacity-80 border border-[#D4B896]/40"
            />
          ))}
        </div>

        {/* Folded Corner Bottom Right */}
        <div className="folded-corner" />

        {/* Notebook Main Content Stream */}
        <div className="relative z-10 pl-14 sm:pl-24 md:pl-32 pr-4 sm:pr-12 md:pr-16 py-12 sm:py-16">
          {children}
        </div>
      </div>
    </div>
  );
}
