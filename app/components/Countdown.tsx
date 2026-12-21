"use client";

import { startTransition, useEffect, useState } from "react";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function partsUntil(target: number, now: number): Parts | null {
  const ms = target - now;
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export function Countdown({ isoTarget }: { isoTarget: string }) {
  // The clock is read only in the browser, after mount, so the prerendered page stays static.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => startTransition(() => setNow(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const target = Date.parse(isoTarget);
  const parts = now === null ? undefined : partsUntil(target, now);

  if (parts === null) {
    return <p className="countdown-done">Today, forever begins.</p>;
  }

  const units: [string, number | undefined][] = [
    ["Days", parts?.days],
    ["Hours", parts?.hours],
    ["Minutes", parts?.minutes],
    ["Seconds", parts?.seconds],
  ];

  return (
    <div className="countdown" role="timer" aria-live="off">
      {units.map(([label, value], i) => (
        <div key={label} className="countdown-unit">
          <span className="countdown-num">
            {value === undefined ? "--" : String(value).padStart(2, "0")}
          </span>
          <span className="countdown-label">{label}</span>
          {i < units.length - 1 && <span className="countdown-sep" aria-hidden="true" />}
        </div>
      ))}
    </div>
  );
}
