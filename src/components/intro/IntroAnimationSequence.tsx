"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { BIRTHDAY_CONFIG } from "@/lib/birthdayConfig";

interface IntroAnimationSequenceProps {
  onComplete: () => void;
}

// ── Heart SVG path for confetti ──────────────────────────────────────────
const HEART_PATH =
  "M20 36C20 36 3 25 3 14C3 8 7 3 12 3C15.5 3 18.5 5.5 20 8.5C21.5 5.5 24.5 3 28 3C33 3 37 8 37 14C37 25 20 36 20 36Z";

// ── Confetti heart presets ───────────────────────────────────────────────
const HEART_PRESETS = [
  { fill: "#F4ACB7", left: "8vw", top: "10vh" },
  { fill: "#E2C6FF", left: "30vw", top: "20vh" },
  { fill: "#F3E5AB", left: "55vw", top: "15vh" },
  { fill: "#FF8FAB", left: "75vw", top: "30vh" },
  { fill: "#FB6F92", left: "15vw", top: "50vh" },
  { fill: "#D4A5FF", left: "60vw", top: "55vh" },
  { fill: "#FFD700", left: "85vw", top: "45vh" },
  { fill: "#FFD6E0", left: "40vw", top: "70vh" },
  { fill: "#67E8F9", left: "20vw", top: "80vh" },
];

// ── Firework colors ─────────────────────────────────────────────────────
const FIREWORK_COLORS = [
  "#F4ACB7",
  "#F3E5AB",
  "#E2C6FF",
  "#FF8FAB",
  "#FB6F92",
  "#FFD700",
  "#67E8F9",
];

// ── Balloon SVGs ─────────────────────────────────────────────────────────
const BALLOON_COLORS = [
  "#F4ACB7",
  "#E2C6FF",
  "#F3E5AB",
  "#FF8FAB",
  "#FFD6E0",
];

export function IntroAnimationSequence({
  onComplete,
}: IntroAnimationSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Build all DOM elements
    buildDOM(container);

    // Create master timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 200);
      },
    });
    tlRef.current = tl;

    // Make main container visible
    tl.to(container, { duration: 0.3, visibility: "visible" });

    // ── Phase 1: Greeting ───────────────────────────────────────────
    animateGreeting(tl, container);

    // ── Phase 2: Countdown Animation (3-2-1) ────────────────────────
    animateCountdown(tl, container);

    // ── Phase 3: Announcement ───────────────────────────────────────
    animateAnnouncement(tl, container);

    // ── Phase 4: Chatbox ────────────────────────────────────────────
    animateChatbox(tl, container);

    // ── Phase 5: Ideas ──────────────────────────────────────────────
    animateIdeas(tl, container);

    // ── Phase 6: Quote ──────────────────────────────────────────────
    animateQuote(tl, container);

    // ── Phase 7 & 8: Stars & Balloons (Overlay background) ──────────
    animateStarsAndBalloons(tl, container);

    // ── Phase 9: Profile (Photo + Wish) ──────────────────────────────
    animateProfile(tl, container);

    // ── Phase 10: Fireworks (Burst over Profile) ────────────────────
    animateFireworks(tl, container);

    // ── Phase 11: Heart Confetti (Burst over Profile) ───────────────
    animateHeartConfetti(tl, container);

    // ── Phase 12: Fade out entire sequence into Main Site ───────────
    const allActive = container.querySelectorAll(
      ".intro-profile, .intro-stars, .intro-balloons, .intro-heart-confetti"
    );
    tl.to(allActive, { duration: 0.8, opacity: 0, autoAlpha: 0 });
    tl.to(container, { duration: 0.4, opacity: 0 });

    return () => {
      if (tlRef.current) {
        tlRef.current.kill();
      }
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="intro-container"
      style={{ visibility: "hidden" }}
    />
  );
}

// ── Adaptive particle density calculator ─────────────────────────────────
function getAdaptiveParticleCounts() {
  if (typeof window === "undefined") {
    return { starsCount: 45, balloonsCount: 20, fireworksCount: 24 };
  }

  const isSmallViewport = window.innerWidth < 768;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const nav = navigator as any;
  const isLowMemory = nav.deviceMemory && nav.deviceMemory <= 4;
  const isLowCPU = nav.hardwareConcurrency && nav.hardwareConcurrency <= 4;

  if (isSmallViewport || (isCoarsePointer && (isLowMemory || isLowCPU))) {
    // Proportional particle count for smaller viewports & mobile devices
    return { starsCount: 24, balloonsCount: 12, fireworksCount: 14 };
  }

  // Full particle count for desktop / high performance screens
  return { starsCount: 45, balloonsCount: 20, fireworksCount: 24 };
}

// ══════════════════════════════════════════════════════════════════════════
// DOM BUILDER
// ══════════════════════════════════════════════════════════════════════════

function buildDOM(container: HTMLDivElement) {
  const C = BIRTHDAY_CONFIG;
  const { starsCount, balloonsCount, fireworksCount } = getAdaptiveParticleCounts();

  // ── Greeting ──────────────────────────────────────────────────────
  const greeting = el("div", "intro-section intro-greeting");
  greeting.innerHTML = `
    <h1 class="intro-greeting-title">
      ${C.GREETING.title}
      <span class="intro-greeting-name">${C.NAME}</span>
    </h1>
    <p class="intro-greeting-subtitle">${C.GREETING.subtitle}</p>
  `;
  container.appendChild(greeting);

  // ── Countdown (3-2-1) ─────────────────────────────────────────────
  const countdown = el("div", "intro-section intro-countdown-anim");
  const nums: string[] = [];
  for (let i = C.COUNTDOWN_ANIM.from; i >= 1; i--) nums.push(String(i));
  countdown.innerHTML = `
    <div class="intro-countdown-wrapper">
      ${nums.map((n) => `<span class="intro-countdown-num">${n}</span>`).join("")}
      <span class="intro-countdown-go">${C.COUNTDOWN_ANIM.goText}</span>
    </div>
  `;
  container.appendChild(countdown);

  // ── Announcement ──────────────────────────────────────────────────
  const announce = el("div", "intro-section intro-announcement");
  announce.innerHTML = `<p>${C.ANNOUNCEMENT.text}</p>`;
  container.appendChild(announce);

  // ── Chatbox ───────────────────────────────────────────────────────
  const chatbox = el("div", "intro-section intro-chatbox");
  const charSpans = C.CHATBOX.message
    .split("")
    .map((ch) => `<span>${ch}</span>`)
    .join("");
  chatbox.innerHTML = `
    <div class="intro-text-box glass-card-luxury">
      <p class="intro-chatbox-text">${charSpans}</p>
      <p class="intro-fake-btn">${C.CHATBOX.buttonText}</p>
    </div>
  `;
  container.appendChild(chatbox);

  // ── Ideas ─────────────────────────────────────────────────────────
  const ideas = el("div", "intro-section intro-ideas");
  C.IDEAS.lines.forEach((line, i) => {
    const isLast = i === C.IDEAS.lines.length - 1;
    const p = document.createElement("p");
    p.className = isLast ? "intro-idea-line intro-idea-special" : "intro-idea-line";
    p.innerHTML = line;
    ideas.appendChild(p);
  });
  if (C.IDEAS.bigLetters) {
    const p = document.createElement("p");
    p.className = "intro-idea-big-letters";
    p.innerHTML = C.IDEAS.bigLetters
      .split("")
      .map((ch) => `<span>${ch}</span>`)
      .join("");
    ideas.appendChild(p);
  }
  container.appendChild(ideas);

  // ── Quote ─────────────────────────────────────────────────────────
  const quote = el("div", "intro-section intro-quote");
  quote.innerHTML = `
    <div class="intro-quote-card glass-card-luxury">
      <span class="intro-quote-mark">"</span>
      <p class="intro-quote-text">${C.QUOTE.text}</p>
      ${C.QUOTE.author ? `<p class="intro-quote-author">— ${C.QUOTE.author}</p>` : ""}
    </div>
  `;
  container.appendChild(quote);

  // ── Stars (overlay) ───────────────────────────────────────────────
  const stars = el("div", "intro-section intro-stars");
  for (let i = 0; i < starsCount; i++) {
    const star = document.createElement("div");
    star.className = "intro-star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
    const size = (Math.random() * 4 + 2).toFixed(1) + "px";
    star.style.width = size;
    star.style.height = size;
    stars.appendChild(star);
  }
  container.appendChild(stars);

  // ── Balloons (overlay) ────────────────────────────────────────────
  const balloons = el("div", "intro-section intro-balloons");
  for (let i = 0; i < balloonsCount; i++) {
    const balloon = document.createElement("div");
    balloon.className = "intro-balloon";
    const color = BALLOON_COLORS[i % BALLOON_COLORS.length];
    balloon.style.setProperty("--balloon-color", color);
    balloon.style.left = (Math.random() * 90 + 5) + "%";
    balloons.appendChild(balloon);
  }
  container.appendChild(balloons);

  // ── Profile ───────────────────────────────────────────────────────
  const profile = el("div", "intro-section intro-profile");
  const photoSrc = C.PHOTO;
  const photoHTML = photoSrc
    ? `<img src="${photoSrc}" alt="${C.NAME}" class="intro-profile-picture" fetchpriority="high" decoding="async" />`
    : `<div class="intro-profile-placeholder">
        <span class="intro-profile-placeholder-icon">🎂</span>
        <span class="intro-profile-placeholder-text">${C.NAME}</span>
      </div>`;

  // Floating emoji decorations around the frame
  const floatingEmojis = ["✨", "🌸", "💕", "🦋", "🎀", "✨", "🌸", "💕"];
  const floatingEmojiHTML = floatingEmojis
    .map(
      (emoji, i) =>
        `<span class="intro-profile-float-emoji intro-profile-float-emoji-${i}">${emoji}</span>`
    )
    .join("");

  // Emoji row from config
  const emojiRow = (C.PROFILE as Record<string, string>).emojiRow || "🎉💖🌟🎁🦋";
  const emojiRowHTML = Array.from(emojiRow)
    .filter((ch: string) => ch.trim())
    .map((emoji: string) => `<span class="intro-emoji-row-item">${emoji}</span>`)
    .join("");

  profile.innerHTML = `
    <div class="intro-profile-frame-area">
      <div class="intro-profile-shimmer-ring"></div>
      <div class="intro-profile-glow"></div>
      <div class="intro-profile-wrapper">${photoHTML}</div>
      ${floatingEmojiHTML}
    </div>
    <div class="intro-wish">
      <h3 class="intro-wish-hbd"></h3>
      <h5 class="intro-wish-text">${C.PROFILE.wishText}</h5>
      <div class="intro-emoji-row">${emojiRowHTML}</div>
    </div>
  `;
  const hbd = profile.querySelector(".intro-wish-hbd")!;
  hbd.innerHTML = Array.from(C.PROFILE.wishTitle)
    .map((ch) => `<span>${ch === " " ? " " : ch}</span>`)
    .join("");
  container.appendChild(profile);

  // ── Fireworks (overlay) ───────────────────────────────────────────
  const fireworks = el("div", "intro-section intro-fireworks");
  for (let i = 0; i < fireworksCount; i++) {
    const spark = document.createElement("div");
    spark.className = "intro-firework-spark";
    spark.style.left = (Math.random() * 90 + 5) + "%";
    spark.style.top = (Math.random() * 70 + 10) + "%";
    spark.style.backgroundColor =
      FIREWORK_COLORS[i % FIREWORK_COLORS.length];
    const sparkSize = (Math.random() * 6 + 4) + "px";
    spark.style.width = sparkSize;
    spark.style.height = sparkSize;
    fireworks.appendChild(spark);
  }
  container.appendChild(fireworks);


  // ── Heart Confetti (overlay) ──────────────────────────────────────
  const confetti = el("div", "intro-section intro-heart-confetti");
  HEART_PRESETS.forEach((preset) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 40 40");
    svg.classList.add("intro-confetti-heart");
    svg.style.fill = preset.fill;
    svg.style.left = preset.left;
    svg.style.top = preset.top;

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", HEART_PATH);
    svg.appendChild(path);
    confetti.appendChild(svg);
  });
  container.appendChild(confetti);
}

function el(tag: string, className: string): HTMLDivElement {
  const d = document.createElement(tag) as HTMLDivElement;
  d.className = className;
  return d;
}

// ══════════════════════════════════════════════════════════════════════════
// ANIMATION FUNCTIONS (OPTIMIZED SNAPPY TIMINGS)
// ══════════════════════════════════════════════════════════════════════════

function animateGreeting(tl: gsap.core.Timeline, c: HTMLDivElement) {
  const sec = c.querySelector(".intro-greeting")!;
  const title = sec.querySelector(".intro-greeting-title")!;
  const subtitle = sec.querySelector(".intro-greeting-subtitle")!;

  tl.set(sec, { autoAlpha: 1 })
    .from(title, { duration: 0.5, opacity: 0, y: 15 })
    .from(subtitle, { duration: 0.4, opacity: 0, y: 15 }, "-=0.2")
    .to(title, { duration: 0.4, opacity: 0, y: 10 }, "+=1.2")
    .to(subtitle, { duration: 0.4, opacity: 0, y: 10 }, "-=0.3")
    .set(sec, { autoAlpha: 0 });
}

function animateCountdown(tl: gsap.core.Timeline, c: HTMLDivElement) {
  const sec = c.querySelector(".intro-countdown-anim")!;
  const nums = sec.querySelectorAll(".intro-countdown-num");
  const go = sec.querySelector(".intro-countdown-go")!;

  tl.set(sec, { autoAlpha: 1 });
  nums.forEach((num) => {
    tl.fromTo(
      num,
      { scale: 0, opacity: 0, rotation: -180 },
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 0.35,
        ease: "back.out(1.7)",
      }
    ).to(num, { scale: 1.8, opacity: 0, duration: 0.3 }, "+=0.3");
  });

  tl.fromTo(
    go,
    { scale: 0, opacity: 0 },
    { scale: 1.2, opacity: 1, duration: 0.4, ease: "elastic.out(1, 0.5)" }
  )
    .to(go, { scale: 0, opacity: 0, duration: 0.3 }, "+=0.6")
    .set(sec, { autoAlpha: 0 });
}

function animateAnnouncement(tl: gsap.core.Timeline, c: HTMLDivElement) {
  const sec = c.querySelector(".intro-announcement")!;
  const p = sec.querySelector("p")!;

  tl.set(sec, { autoAlpha: 1 })
    .from(p, { duration: 0.5, opacity: 0, y: 15 })
    .to(p, { duration: 0.4, opacity: 0, y: 10 }, "+=1.2")
    .set(sec, { autoAlpha: 0 });
}

function animateChatbox(tl: gsap.core.Timeline, c: HTMLDivElement) {
  const sec = c.querySelector(".intro-chatbox")!;
  const textBox = sec.querySelector(".intro-text-box")!;
  const btn = sec.querySelector(".intro-fake-btn")!;
  const spans = sec.querySelectorAll(".intro-chatbox-text span");

  tl.set(sec, { autoAlpha: 1 })
    .from(textBox, { duration: 0.4, scale: 0.3, opacity: 0 })
    .from(btn, { duration: 0.25, scale: 0.3, opacity: 0 }, "-=0.1")
    .to(spans, { duration: 0.8, visibility: "visible", stagger: 0.02 })
    .to(btn, { duration: 0.1, backgroundColor: "#F4ACB7" }, "+=1.0")
    .to(textBox, { duration: 0.4, scale: 0.2, opacity: 0, y: -120 }, "+=0.3")
    .set(sec, { autoAlpha: 0 });
}

function animateIdeas(tl: gsap.core.Timeline, c: HTMLDivElement) {
  const sec = c.querySelector(".intro-ideas")!;
  const ENTER = { opacity: 0, y: -15, rotationX: 5, skewX: "10deg" };
  const LEAVE = { opacity: 0, y: 15, rotationY: 5, skewX: "-10deg" };

  const regularLines = sec.querySelectorAll(
    ".intro-idea-line:not(.intro-idea-special)"
  );
  const specialLine = sec.querySelector(".intro-idea-special");
  const bigLetters = sec.querySelectorAll(".intro-idea-big-letters span");

  tl.set(sec, { autoAlpha: 1 });

  regularLines.forEach((line) => {
    tl.fromTo(line, { ...ENTER }, {
      opacity: 1,
      y: 0,
      rotationX: 0,
      skewX: "0deg",
      duration: 0.4,
    });

    const strong = line.querySelector("strong");
    if (strong) {
      tl.to(strong, {
        duration: 0.3,
        scale: 1.15,
        x: 6,
        backgroundColor: "#F3E5AB",
        color: "#070714",
      });
    }

    tl.to(line, { duration: 0.4, ...LEAVE }, "+=1.0");
  });

  if (specialLine) {
    tl.fromTo(
      specialLine,
      {
        rotationX: 15,
        rotationZ: -10,
        skewY: "-5deg",
        y: 40,
        z: 10,
        opacity: 0,
      },
      {
        rotationX: 0,
        rotationZ: 0,
        skewY: "0deg",
        y: 0,
        z: 0,
        opacity: 1,
        duration: 0.5,
      },
      "+=0.4"
    );

    const span = specialLine.querySelector("span");
    if (span) {
      tl.to(span, { duration: 0.4, rotation: 90, x: 6 }, "+=0.6");
    }

    tl.to(specialLine, { duration: 0.4, scale: 0.2, opacity: 0 }, "+=0.8");
  }

  if (bigLetters.length) {
    tl.fromTo(
      bigLetters,
      { scale: 2.5, opacity: 0, rotation: 15 },
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 0.5,
        ease: "expo.out",
        stagger: 0.1,
      }
    ).to(
      bigLetters,
      {
        duration: 0.5,
        scale: 2.5,
        opacity: 0,
        rotation: -15,
        ease: "expo.out",
        stagger: 0.1,
      },
      "+=0.8"
    );
  }

  tl.set(sec, { autoAlpha: 0 });
}

function animateQuote(tl: gsap.core.Timeline, c: HTMLDivElement) {
  const sec = c.querySelector(".intro-quote")!;
  const card = sec.querySelector(".intro-quote-card")!;
  const mark = sec.querySelector(".intro-quote-mark")!;
  const text = sec.querySelector(".intro-quote-text")!;
  const author = sec.querySelector(".intro-quote-author");

  tl.set(sec, { autoAlpha: 1 })
    .from(card, { duration: 0.5, opacity: 0, scale: 0.9, y: 20 })
    .from(mark, { duration: 0.3, opacity: 0, scale: 2, rotation: -15 }, "-=0.2")
    .from(text, { duration: 0.4, opacity: 0, y: 10 }, "-=0.1");

  if (author) {
    tl.from(author, { duration: 0.3, opacity: 0, x: -15 });
  }

  tl.to(card, { duration: 0.4, opacity: 0, y: -15 }, "+=1.5").set(sec, {
    autoAlpha: 0,
  });
}

function animateStarsAndBalloons(tl: gsap.core.Timeline, c: HTMLDivElement) {
  const stars = c.querySelector(".intro-stars")!;
  const balloons = c.querySelectorAll(".intro-balloon");
  const balloonsSec = c.querySelector(".intro-balloons")!;

  tl.set(stars, { autoAlpha: 1 }).set(balloonsSec, { autoAlpha: 1 }, "<");
  tl.fromTo(stars, { opacity: 0 }, { opacity: 1, duration: 0.8 });

  const balloonTl = gsap.timeline({
    onComplete: () => {
      gsap.set(balloonsSec, { autoAlpha: 0, display: "none" });
    },
  });

  balloons.forEach((balloon, i) => {
    balloonTl.fromTo(
      balloon,
      { opacity: 0, y: "30vh", autoAlpha: 1 },
      {
        y: "-130vh",
        duration: 2.2,
        ease: "power1.out",
        keyframes: [
          { opacity: 0.9, duration: 0.4 },
          { opacity: 1, duration: 1.2 },
          { opacity: 0, duration: 0.6, ease: "power1.in" },
        ],
        onComplete: () => {
          gsap.set(balloon, { autoAlpha: 0, display: "none" });
        },
      },
      i * 0.1
    );
  });

  tl.add(balloonTl, "<");
}

function animateProfile(tl: gsap.core.Timeline, c: HTMLDivElement) {
  const sec = c.querySelector(".intro-profile")!;
  const frameArea = sec.querySelector(".intro-profile-frame-area")!;
  const shimmerRing = sec.querySelector(".intro-profile-shimmer-ring")!;
  const glow = sec.querySelector(".intro-profile-glow")!;
  const picture =
    sec.querySelector(".intro-profile-picture") ||
    sec.querySelector(".intro-profile-placeholder");
  const floatingEmojis = sec.querySelectorAll(".intro-profile-float-emoji");
  const hbdSpans = sec.querySelectorAll(".intro-wish-hbd span");
  const wishText = sec.querySelector(".intro-wish-text")!;
  const emojiRowItems = sec.querySelectorAll(".intro-emoji-row-item");

  tl.set(sec, { autoAlpha: 1 }, "-=1.0");

  // ── Phase A: Glow and shimmer ring appear first ──────────────
  tl.fromTo(
    glow,
    { scale: 0, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.6, ease: "power2.out" }
  );
  tl.fromTo(
    shimmerRing,
    { scale: 0.5, opacity: 0, rotation: -90 },
    { scale: 1, opacity: 1, rotation: 0, duration: 0.8, ease: "power3.out" },
    "-=0.4"
  );

  // ── Phase B: Photo reveals with elastic bounce ───────────────
  if (picture) {
    tl.fromTo(
      picture,
      { scale: 0, opacity: 0, rotation: -10 },
      {
        duration: 0.8,
        scale: 1,
        opacity: 1,
        rotation: 0,
        ease: "elastic.out(1, 0.6)",
      },
      "-=0.3"
    );
  }

  // ── Phase C: Floating emojis orbit in around the frame ───────
  if (floatingEmojis.length) {
    tl.fromTo(
      floatingEmojis,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: { each: 0.08, from: "random" },
        ease: "back.out(2)",
      },
      "-=0.3"
    );
  }

  // ── Phase D: Birthday title letter-by-letter ─────
  const hbdColors = [
    "#FFD700", "#F4ACB7", "#E2C6FF", "#FFD6E0", "#F3E5AB",
    "#FF8FAB", "#67E8F9", "#FB6F92", "#D4A5FF", "#FFD700",
  ];
  tl.fromTo(
    hbdSpans,
    {
      opacity: 0,
      y: -25,
      scale: 0.5,
      rotation: () => (Math.random() - 0.5) * 30,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 0.35,
      ease: "back.out(2)",
      stagger: 0.04,
    }
  );

  // Color wave through each letter
  tl.to(
    hbdSpans,
    {
      color: (i: number) => hbdColors[i % hbdColors.length],
      duration: 0.25,
      stagger: 0.03,
      ease: "none",
    },
    "-=0.2"
  );

  // ── Phase E: Wish subtitle fades in ──────────────────────────
  tl.from(wishText, { duration: 0.5, opacity: 0, y: 15 }, "-=0.1");

  // ── Phase F: Emoji row bounces in one by one ─────────────────
  if (emojiRowItems.length) {
    tl.fromTo(
      emojiRowItems,
      { scale: 0, opacity: 0, y: 20 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.1,
        ease: "elastic.out(1, 0.5)",
      },
      "-=0.2"
    );
  }
}

function animateFireworks(tl: gsap.core.Timeline, c: HTMLDivElement) {
  const sec = c.querySelector(".intro-fireworks")!;
  const sparks = sec.querySelectorAll(".intro-firework-spark");

  tl.set(sec, { autoAlpha: 1 }, "+=0.3");

  tl.fromTo(
    sparks,
    { scale: 0, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: 0.25,
      stagger: { each: 0.04, from: "random" },
      ease: "back.out(2)",
    }
  )
    .to(
      sparks,
      {
        y: () => (Math.random() - 0.5) * window.innerHeight * 0.4,
        x: () => (Math.random() - 0.5) * window.innerWidth * 0.4,
        opacity: 0,
        scale: 0,
        duration: 0.8,
        stagger: { each: 0.03, from: "random" },
        ease: "power2.out",
      },
      "+=0.3"
    )
    .set(sec, { autoAlpha: 0 });
}

function animateHeartConfetti(tl: gsap.core.Timeline, c: HTMLDivElement) {
  const sec = c.querySelector(".intro-heart-confetti")!;
  const hearts = sec.querySelectorAll(".intro-confetti-heart");

  tl.set(sec, { autoAlpha: 1 });

  tl.fromTo(
    hearts,
    { scale: 0.3, opacity: 0, y: 30 },
    {
      duration: 1.2,
      visibility: "visible",
      opacity: 0.9,
      scale: 2.2,
      y: -60,
      stagger: { each: 0.08, from: "random" },
      ease: "power2.out",
    }
  )
    .to(
      hearts,
      {
        duration: 0.8,
        opacity: 0,
        scale: 2.8,
        y: -100,
        stagger: 0.05,
        ease: "power1.in",
      },
      "-=0.4"
    )
    .set(sec, { autoAlpha: 0 });
}
