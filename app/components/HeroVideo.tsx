"use client";

import { useEffect, useRef } from "react";

// Silent video for the opening card. It waits on its first frame behind the
// envelope, plays once when the envelope opens, and rests on the hands touching.
//
// Phones (iOS in Low Power Mode, Android Data Saver) block video that starts on
// its own and skip preloading. So on the seal tap — a real user gesture — we
// start loading and briefly play/pause the video, which unlocks it; it then
// plays for real when the envelope finishes opening.
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const root = document.documentElement;
    let opened = false;

    const play = () => {
      opened = true;
      video.currentTime = 0;
      video.play().then(
        () => video.classList.remove("is-still"),
        // Still blocked: keep the poster but give it a gentle drift.
        () => video.classList.add("is-still"),
      );
    };

    const prime = () => {
      video.preload = "auto";
      video.load();
      video.play().then(
        () => {
          if (!opened) {
            video.pause();
            video.currentTime = 0;
          }
        },
        () => {},
      );
    };

    if (root.classList.contains("is-open")) {
      play();
      return;
    }
    window.addEventListener("invitation:tap", prime, { once: true });
    const observer = new MutationObserver(() => {
      if (root.classList.contains("is-open")) {
        observer.disconnect();
        play();
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => {
      observer.disconnect();
      window.removeEventListener("invitation:tap", prime);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="hero-video"
      src="/video/hands-clasp.mp4"
      poster="/video/hands-clasp-poster.jpg"
      muted
      playsInline
      preload="auto"
      disableRemotePlayback
      aria-label="Two hands coming together and clasping at sunset, an engagement ring on her finger"
    />
  );
}
