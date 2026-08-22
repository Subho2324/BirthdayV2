"use client";

import React, { useState } from "react";
import { useLenis } from "@/hooks/useLenis";
import { RibbonOpening } from "@/components/scrapbook/RibbonOpening";
import { NotebookContainer } from "@/components/scrapbook/NotebookContainer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ConstellationTimeline } from "@/components/sections/ConstellationTimeline";
import { MemoryGallery } from "@/components/sections/MemoryGallery";
import { ThingsILove } from "@/components/sections/ThingsILove";
import { PersonalitySection } from "@/components/sections/PersonalitySection";
import { EnvelopeSection } from "@/components/sections/EnvelopeSection";
import { BirthdayCake } from "@/components/sections/BirthdayCake";
import { WishWall } from "@/components/sections/WishWall";
import { FinalPromise } from "@/components/sections/FinalPromise";
import { MusicSection } from "@/components/sections/MusicSection";
import { BirthdayGatekeeper } from "@/components/sections/BirthdayGatekeeper";

export default function Home() {
  const [hasRibbonOpened, setHasRibbonOpened] = useState(false);
  useLenis();

  return (
    <BirthdayGatekeeper>
      <main className="relative min-h-screen bg-[#070714] text-[#4A4036] overflow-hidden selection:bg-[#D4A0A0] selection:text-[#FDF8F0]">
        {/* Ribbon Untie Opening Experience */}
        {!hasRibbonOpened && (
          <RibbonOpening onOpenComplete={() => setHasRibbonOpened(true)} />
        )}

        {/* Floating Audio Player */}
        {hasRibbonOpened && <MusicSection />}

        {/* Living Scrapbook Notebook Pages */}
        {hasRibbonOpened && (
          <NotebookContainer>
            <HeroSection />
            <ConstellationTimeline />
            <MemoryGallery />
            <ThingsILove />
            <PersonalitySection />
            <EnvelopeSection />
            <BirthdayCake />
            <WishWall />
            <FinalPromise />
          </NotebookContainer>
        )}
      </main>
    </BirthdayGatekeeper>
  );
}
