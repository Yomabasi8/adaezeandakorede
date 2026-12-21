"use client";

import { useEffect, useRef } from "react";

// Silent video for the opening card. It waits on its first frame behind the
// envelope, plays once when the envelope opens, and rests on the hands touching.
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const root = document.documentElement;
    const play = () => {
      video.currentTime = 0;
      video.play().catch(() => {
        // Autoplay blocked (e.g. low-power mode): the poster frame stays visible.
      });
    };
    if (root.classList.contains("is-open")) {
      play();
      return;
    }
    const observer = new MutationObserver(() => {
      if (root.classList.contains("is-open")) {
        observer.disconnect();
        play();
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="hero-video"
      src="/video/hands-sunset.mp4"
      poster="/video/hands-sunset-poster.jpg"
      muted
      playsInline
      preload="auto"
      aria-label="Two hands reaching for each other at sunset and touching, an engagement ring on her finger"
    />
  );
}
