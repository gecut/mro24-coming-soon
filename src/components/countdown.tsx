"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { ORing } from "@/components/o-ring";
import { RollingNumber } from "@/components/rolling-digit";
import { Headline, RingStage } from "@/components/stage";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getCountdown } from "@/lib/countdown";
import { getRingLabel } from "@/lib/ring-label";

const REFRESH_EVERY = 60_000;

/** The server time of this page load, compared with the clock of this device. */
function clockOffset(serverNow: number, isFirstSync: boolean) {
  const [navigation] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];
  // On first load, the page arrived well before this code ran. Only the time
  // elapsed since then comes from `performance`: its `timeOrigin` can lag
  // behind the wall clock on a device that has slept.
  const age =
    isFirstSync && navigation
      ? performance.now() - navigation.responseStart
      : 0;
  return serverNow - (Date.now() - age);
}

export function Countdown({
  serverNow,
  start,
  target,
  description,
  timeUp,
}: {
  serverNow: number;
  start: number;
  target: number;
  description: ReactNode;
  timeUp: ReactNode;
}) {
  const router = useRouter();
  const still = useReducedMotion();
  const [now, setNow] = useState(serverNow);
  const sync = useRef<{ serverNow: number; offset: number }>(null);
  const openedAfterLaunch = useRef(serverNow >= target);
  const countdown = getCountdown(now, start, target);
  const { isOver, segments } = countdown;
  const centre = getRingLabel(countdown);

  useEffect(() => {
    if (sync.current?.serverNow !== serverNow) {
      const offset = clockOffset(serverNow, sync.current === null);
      sync.current = { serverNow, offset };
    }
    const { offset } = sync.current;
    let timer = 0;

    // Read the clock every time, so a sleeping tab cannot drift.
    const tick = () => {
      window.clearTimeout(timer);
      const left = target - (Date.now() + offset);
      setNow(target - Math.ceil(left / 1000) * 1000);
      if (left > 0) timer = window.setTimeout(tick, left % 1000 || 1000);
    };

    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [serverNow, target]);

  // Once time is up, keep asking the server whether the site is live.
  useEffect(() => {
    if (!isOver) return;
    if (!openedAfterLaunch.current) router.refresh();

    const refresh = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const timer = window.setInterval(refresh, REFRESH_EVERY);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [isOver, router]);

  return (
    <>
      <RingStage>
        <ORing segments={isOver ? undefined : segments} />
        {!isOver && (
          // The date line below says the same to screen readers, without ticking.
          <div
            aria-hidden="true"
            className="enter-1 absolute inset-0 flex flex-col items-center justify-center pb-[2cqw]"
          >
            <span className="font-extrabold text-[36cqw] leading-none">
              <RollingNumber value={centre.value} still={still} />
            </span>
            <span className="font-bold text-[max(8cqw,1rem)] leading-none">
              {centre.label}
            </span>
          </div>
        )}
      </RingStage>

      <div className="w-full wide:[grid-area:copy]">
        {/* The no-break space keeps the name on one line. */}
        <Headline>به‌زودی از مستر&nbsp;اُ آنلاین خرید کن</Headline>
        {/* The date is not shown; `description` carries it to screen readers. */}
        {isOver ? timeUp : description}
      </div>
    </>
  );
}
