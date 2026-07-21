"use client";

import { useEffect, useRef } from "react";

export default function SectionScrollController() {
  const lockRef = useRef(false);
  const accumulatedDeltaRef = useRef(0);
  const lastWheelAtRef = useRef(0);
  const lastNudgeAtRef = useRef(0);
  const bounceFrameRef = useRef<number | null>(null);
  const lockTimeoutRef = useRef<number | null>(null);
  const snapPausedRef = useRef(false);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".snap-section"),
    );

    if (sections.length === 0) {
      return;
    }

    const NAV_OFFSET = 0;
    const WHEEL_THRESHOLD = 0.3;
    const INPUT_LOCK_MS = 260;
    const INTENT_WINDOW_MS = 260;
    const COMMIT_DELTA = 130;
    const RESISTANCE_RATIO = 0.16;
    const MAX_NUDGE = 56;
    const NUDGE_COOLDOWN_MS = 120;

    const pauseSnap = () => {
      if (snapPausedRef.current) {
        return;
      }

      document.documentElement.style.scrollSnapType = "none";
      snapPausedRef.current = true;
    };

    const resumeSnap = () => {
      if (!snapPausedRef.current) {
        return;
      }

      document.documentElement.style.scrollSnapType = "";
      snapPausedRef.current = false;
    };

    const getCurrentSectionIndex = () => {
      const marker = window.scrollY + window.innerHeight * 0.5;

      let activeIndex = 0;
      for (let index = 0; index < sections.length; index += 1) {
        if (marker >= sections[index].offsetTop) {
          activeIndex = index;
        }
      }

      return activeIndex;
    };

    const animateScroll = (
      from: number,
      to: number,
      durationMs: number,
      onDone?: () => void,
    ) => {
      if (bounceFrameRef.current !== null) {
        window.cancelAnimationFrame(bounceFrameRef.current);
      }

      const start = performance.now();

      const frame = (now: number) => {
        const progress = Math.min((now - start) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        window.scrollTo({
          top: from + (to - from) * eased,
          behavior: "auto",
        });

        if (progress < 1) {
          bounceFrameRef.current = window.requestAnimationFrame(frame);
          return;
        }

        bounceFrameRef.current = null;
        onDone?.();
      };

      bounceFrameRef.current = window.requestAnimationFrame(frame);
    };

    const scrollToSection = (index: number) => {
      const targetTop = Math.max(0, sections[index].offsetTop - NAV_OFFSET);
      window.scrollTo({ top: targetTop, behavior: "auto" });
    };

    const bounceAtCurrentSection = (direction: 1 | -1) => {
      const originTop = window.scrollY;
      const maxScrollTop =
        document.documentElement.scrollHeight - window.innerHeight;

      const nudge = Math.min(
        MAX_NUDGE,
        Math.max(14, Math.abs(accumulatedDeltaRef.current) * RESISTANCE_RATIO),
      );
      const overshootTop = Math.min(
        Math.max(originTop + direction * nudge, 0),
        Math.max(maxScrollTop, 0),
      );

      pauseSnap();

      animateScroll(originTop, overshootTop, 110, () => {
        animateScroll(window.scrollY, originTop, 210, () => {
          resumeSnap();
        });
      });
    };

    const onWheel = (event: WheelEvent) => {
      const delta =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? event.deltaY * 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? event.deltaY * window.innerHeight
            : event.deltaY;

      if (Math.abs(delta) < WHEEL_THRESHOLD) {
        return;
      }

      event.preventDefault();

      if (lockRef.current) {
        return;
      }

      const now = performance.now();
      if (now - lastWheelAtRef.current > INTENT_WINDOW_MS) {
        accumulatedDeltaRef.current = 0;
      }
      lastWheelAtRef.current = now;

      accumulatedDeltaRef.current += delta;

      const direction: 1 | -1 = accumulatedDeltaRef.current > 0 ? 1 : -1;
      const accumulatedMagnitude = Math.abs(accumulatedDeltaRef.current);

      if (accumulatedMagnitude < COMMIT_DELTA) {
        if (now - lastNudgeAtRef.current < NUDGE_COOLDOWN_MS) {
          return;
        }

        lastNudgeAtRef.current = now;
        bounceAtCurrentSection(direction);
        return;
      }

      const currentIndex = getCurrentSectionIndex();
      const nextIndex = Math.min(
        Math.max(currentIndex + direction, 0),
        sections.length - 1,
      );

      accumulatedDeltaRef.current = 0;

      if (nextIndex === currentIndex) {
        bounceAtCurrentSection(direction);
        return;
      }

      if (bounceFrameRef.current !== null) {
        window.cancelAnimationFrame(bounceFrameRef.current);
        bounceFrameRef.current = null;
      }

      resumeSnap();

      scrollToSection(nextIndex);

      lockRef.current = true;
      lockTimeoutRef.current = window.setTimeout(() => {
        lockRef.current = false;
      }, INPUT_LOCK_MS);
    };

    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      if (bounceFrameRef.current !== null) {
        window.cancelAnimationFrame(bounceFrameRef.current);
      }
      if (lockTimeoutRef.current !== null) {
        window.clearTimeout(lockTimeoutRef.current);
      }
      resumeSnap();
    };
  }, []);

  return null;
}
