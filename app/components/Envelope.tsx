"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Stage = "closed" | "spinning" | "opening" | "gone";

// How long the seal spins before the envelope opens, and how long the panels take to part.
const SPIN_MS = 2600;
const OPEN_MS = 1500;

export function Envelope({ hashtag }: { hashtag: string }) {
  const [stage, setStage] = useState<Stage>("closed");

  // Keep the page from scrolling behind the envelope until it has opened.
  useEffect(() => {
    const root = document.documentElement;
    if (stage === "gone") {
      root.style.overflow = "";
      return;
    }
    root.style.overflow = "hidden";
    if (stage === "opening") {
      window.scrollTo(0, 0);
      root.classList.add("is-open");
    }
  }, [stage]);

  useEffect(() => {
    if (stage === "closed" || stage === "gone") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next: Stage = stage === "spinning" ? "opening" : "gone";
    const wait = reduced ? 300 : stage === "spinning" ? SPIN_MS : OPEN_MS;
    const id = window.setTimeout(() => setStage(next), wait);
    return () => window.clearTimeout(id);
  }, [stage]);

  if (stage === "gone") return null;

  return (
    <div
      className={`envelope stage-${stage}`}
      style={
        {
          "--spin-ms": `${SPIN_MS}ms`,
          "--open-ms": `${OPEN_MS}ms`,
        } as React.CSSProperties
      }
    >
      <div className="env-stage">
        <div className="env-panel env-left" aria-hidden="true" />
        <div className="env-panel env-right" aria-hidden="true" />

        <div className="env-face">
          <p className="env-hashtag">{hashtag}</p>

          <button
            type="button"
            className="env-seal"
            onClick={() => {
              if (stage !== "closed") return;
              // Let the hero video use this tap to unlock playback on phones.
              window.dispatchEvent(new Event("invitation:tap"));
              setStage("spinning");
            }}
            aria-label="Open the invitation"
            disabled={stage !== "closed"}
          >
            <Image src="/seal.png" alt="" width={516} height={516} priority />
          </button>

          <p className="env-tap">Tap to Open</p>
        </div>
      </div>
    </div>
  );
}
