"use client";

import { MotionConfig, type Variants } from "motion/react";
import type { ReactNode } from "react";

/**
 * Membungkus konten home agar seluruh animasi otomatis menghormati
 * preferensi "Reduced Motion" pengguna (transform dimatikan, fade tetap jalan).
 * @see https://motion.dev/docs/react-accessibility
 */
export function HomeMotionConfig({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Opsi viewport untuk animasi scroll-triggered: cukup sekali saat masuk viewport.
 * @see https://motion.dev/docs/react-scroll-animations
 */
export const viewportOnce = { once: true, amount: 0.2 } as const;

/** Container yang meng-orkestrasi stagger anak-anaknya. */
export const revealContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

/** Item tunggal: fade + naik sedikit saat muncul. */
export const revealItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};
