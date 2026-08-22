/**
 * ✨ BIRTHDAY CONFIGURATION ✨
 *
 * This is the ONLY file you need to edit to customize:
 *  - Timer ON/OFF toggle (for development vs production)
 *  - Birthday target date
 *  - Recipient name
 *  - All animation text content
 *  - Profile photo path
 *
 * TIMER_ENABLED:
 *   true  → Real countdown timer until BIRTHDAY_DATE. User sees only timer.
 *   false → Simulates 3 seconds before midnight for easy testing/debugging.
 */

export const BIRTHDAY_CONFIG = {
  // ── Timer Gatekeeper ──────────────────────────────────────────────
  /** Set to false to skip the real timer and test animations quickly */
  TIMER_ENABLED: false,

  /** Target birthday date/time (e.g., Jan 1, 2026, 00:00:00 local time) */
  /** NOTE: Month is 0-indexed (Jan=0, Feb=1, ... Dec=11) */
  BIRTHDAY_DATE: new Date(2026, 0, 1, 0, 0, 0, 0),

  /** When TIMER_ENABLED is false, simulate this many seconds before midnight */
  DEBUG_SECONDS_BEFORE: 3,

  // ── Recipient ─────────────────────────────────────────────────────
  NAME: "Your Name Here",

  // ── Profile Photo ─────────────────────────────────────────────────
  /** Place photo in /public/ folder and reference here */
  PHOTO: "/profile.jpg",

  // ── Animation Content ─────────────────────────────────────────────

  GREETING: {
    title: "Happy Birthday",
    subtitle: "The most special day of the year is here!",
  },

  COUNTDOWN_ANIM: {
    from: 3,
    goText: "🎉",
  },

  ANNOUNCEMENT: {
    text: "It's your birthday!! 🎂",
  },

  CHATBOX: {
    message:
      "Happy birthday to you! Wishing you a wonderful year ahead filled with joy, love, and endless happiness!",
    buttonText: "Send ❤️",
  },

  IDEAS: {
    lines: [
      "I wanted to just send a simple wish...",
      "But then I thought...",
      "You deserve something <strong>extraordinary</strong>.",
      "Because,",
      'You are truly Special <span>✨</span>',
    ],
    bigLetters: "SO",
  },

  QUOTE: {
    text: "The more you praise and celebrate your life, the more there is in life to celebrate.",
    author: "Oprah Winfrey",
  },

  PROFILE: {
    wishTitle: "Happy Birthday! 🎂",
    wishText: "✨ Today is all about YOU! ✨",
    emojiRow: "🎉💖🌟🎁🦋",
  },

  // ── Timer Lock Screen ─────────────────────────────────────────────
  TIMER_HEADING: "Something magical is coming...",
  TIMER_SUBTEXT: "A celebration crafted with love awaits you",
  TIMER_DATE_LABEL: "January 1, 2026",
} as const;
