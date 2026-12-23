"use client";

import { useEffect, useRef } from "react";
import { Confetti, type ConfettiRef } from "@/components/ui/confetti";

/** One short burst. Loaded only after a signup, to keep it out of the first bundle. */
export default function ConfettiBurst() {
  const confetti = useRef<ConfettiRef>(null);

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    confetti.current?.fire({
      colors: ["--color-foreground", "--color-gold"].map((name) =>
        styles.getPropertyValue(name).trim(),
      ),
      particleCount: 90,
      spread: 75,
      ticks: 140,
      origin: { y: 0.75 },
      disableForReducedMotion: true,
    });
  }, []);

  return (
    <Confetti
      ref={confetti}
      manualstart
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 size-full"
    />
  );
}
