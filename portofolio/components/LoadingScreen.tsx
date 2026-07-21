"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isClosing, setIsClosing] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // Simulate smooth loading progress
    const progressInterval = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 95) {
          clearInterval(progressInterval);
          return 95;
        }
        return prev + Math.random() * 25;
      });
    }, 150);

    // Trigger iris closing effect
    const closeTimer = setTimeout(() => {
      setIsClosing(true);
    }, 1800);

    // Remove from DOM after iris animation completes
    const removeTimer = setTimeout(() => {
      setIsRemoved(true);
    }, 2800);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(closeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (isRemoved) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      suppressHydrationWarning
      style={{
        background: `linear-gradient(135deg, #050608 0%, rgb(${Math.min(
          255,
          Math.floor((loadProgress / 100) * 200)
        )}, 5, 5) 100%)`,
        clipPath: isClosing ? "circle(0% at 50% 50%)" : "circle(150% at 50% 50%)",
        transition: isClosing ? "clip-path 1s cubic-bezier(0.4, 0, 0.2, 1)" : "none",
      }}
    >
      {/* Loading content */}
      <div className="text-center">
        <p className="text-white/70 text-6xl font-bold tracking-widest animate-pulse">
          LOADING
        </p>
      </div>
    </div>
  );
}
