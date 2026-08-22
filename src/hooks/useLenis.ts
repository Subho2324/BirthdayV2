"use client";

import { useEffect } from "react";

export function useLenis() {
  useEffect(() => {
    let lenisInstance: any;
    let animFrameId: number;

    const initLenis = async () => {
      // Preserve native hardware-accelerated touch momentum scrolling on mobile touch devices
      const isTouchDevice =
        typeof window !== "undefined" &&
        (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768);
      if (isTouchDevice) return;

      try {
        const LenisModule = await import("@studio-freight/lenis");
        const Lenis = LenisModule.default || LenisModule;
        lenisInstance = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        function raf(time: number) {
          if (lenisInstance) {
            lenisInstance.raf(time);
            animFrameId = requestAnimationFrame(raf);
          }
        }

        animFrameId = requestAnimationFrame(raf);
      } catch (err) {
        console.warn("Lenis failed to initialize, falling back to default scroll:", err);
      }
    };

    initLenis();

    return () => {
      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
      }
      if (lenisInstance) {
        lenisInstance.destroy();
        lenisInstance = null;
      }
    };
  }, []);
}

