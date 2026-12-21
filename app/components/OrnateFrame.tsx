// A gilded baroque picture frame drawn in SVG + CSS, so it stays crisp at any size.

const GOLD = "url(#gilt)";

/** Draws a scroll three times: dark edge, gold body, light highlight — reads as embossed gilt. */
function Gilt({ d, w = 4.5 }: { d: string; w?: number }) {
  return (
    <>
      <path d={d} stroke="#4a2e0c" strokeWidth={w + 2.6} />
      <path d={d} stroke={GOLD} strokeWidth={w} />
      <path d={d} stroke="#fff4c8" strokeWidth={w * 0.22} opacity={0.7} />
    </>
  );
}

function Leaf({ d }: { d: string }) {
  return <path d={d} fill={GOLD} stroke="#4a2e0c" strokeWidth={1.2} />;
}

function Corner({ className }: { className: string }) {
  return (
    <svg className={`of-corner ${className}`} viewBox="0 0 140 140" aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* outward acanthus at the very corner */}
        <Leaf d="M30 30C16 24 6 14 2 2c12 4 22 12 28 28Z" />
        <Leaf d="M30 30C20 22 8 20 0 22c6 8 18 10 30 8Z" />
        <Leaf d="M30 30C22 20 20 8 22 0c8 6 10 18 8 30Z" />
        {/* main C-scrolls running along the top and left edges */}
        <Gilt d="M38 28C58 12 86 8 104 18c12 7 9 22-3 21-9-1-9-11-1-11" />
        <Gilt d="M28 38C12 58 8 86 18 104c7 12 22 9 21-3-1-9-11-9-11-1" />
        {/* inner curls */}
        <Gilt d="M44 40c12-8 28-10 38-3 6 4 3 12-3 10" w={3.4} />
        <Gilt d="M40 44c-8 12-10 28-3 38 4 6 12 3 10-3" w={3.4} />
        {/* leaves riding the scrolls */}
        <Leaf d="M64 16c2-9 9-14 17-16-2 8-8 14-17 16Z" />
        <Leaf d="M16 64c-9 2-14 9-16 17 8-2 14-8 16-17Z" />
        <Leaf d="M86 20c4-6 10-8 16-8-3 6-9 9-16 8Z" />
        <Leaf d="M20 86c-6 4-8 10-8 16 6-3 9-9 8-16Z" />
        {/* inward acanthus pointing at the picture */}
        <Leaf d="M36 36c14 4 24 14 28 28-14-4-24-14-28-28Z" />
        {/* rosette */}
        <circle cx="31" cy="31" r="9" fill={GOLD} stroke="#4a2e0c" strokeWidth="1.4" />
        <circle cx="31" cy="31" r="4.2" fill="#fff0bd" stroke="#4a2e0c" strokeWidth="1" />
        <circle cx="112" cy="27" r="2.4" fill={GOLD} stroke="#4a2e0c" strokeWidth=".8" />
        <circle cx="27" cy="112" r="2.4" fill={GOLD} stroke="#4a2e0c" strokeWidth=".8" />
      </g>
    </svg>
  );
}

function Crest({ className }: { className: string }) {
  return (
    <svg className={`of-crest ${className}`} viewBox="0 0 220 96" aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* side C-scrolls with S-tails */}
        <Gilt d="M104 80C86 84 58 84 42 72c-12-9-5-24 8-20 9 3 7 14-1 13" />
        <Gilt d="M116 80c18 4 46 4 62-8 12-9 5-24-8-20-9 3-7 14 1 13" />
        <Gilt d="M42 72C30 80 16 82 4 78" w={3.4} />
        <Gilt d="M178 72c12 8 26 10 38 6" w={3.4} />
        <Leaf d="M70 70c-4-10-2-20 6-26 2 10 0 19-6 26Z" />
        <Leaf d="M150 70c4-10 2-20-6-26-2 10 0 19 6 26Z" />
        <Leaf d="M58 80c-8 2-16 8-20 14 9 0 16-5 20-14Z" />
        <Leaf d="M162 80c8 2 16 8 20 14-9 0-16-5-20-14Z" />
        {/* central shell */}
        <path d="M84 82c0-30 52-30 52 0Z" fill={GOLD} stroke="#4a2e0c" strokeWidth="1.4" />
        <path
          d="M110 82V56M110 82l-12-22M110 82l12-22M110 82 90 68M110 82l20-14"
          stroke="#5a3a10"
          strokeWidth="1.3"
        />
        {/* heart above the shell */}
        <path
          d="M110 50c-9-6-14-13-11-19 2-4 8-4 11 1 3-5 9-5 11-1 3 6-2 13-11 19Z"
          fill={GOLD}
          stroke="#4a2e0c"
          strokeWidth="1.4"
        />
        <circle cx="110" cy="84" r="4" fill="#fff0bd" stroke="#4a2e0c" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function OrnateFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="ornate-frame">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id="gilt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8a6420" />
            <stop offset=".25" stopColor="#f6dc8e" />
            <stop offset=".45" stopColor="#c0902f" />
            <stop offset=".62" stopColor="#fff0b8" />
            <stop offset=".8" stopColor="#b8862e" />
            <stop offset="1" stopColor="#e9c977" />
          </linearGradient>
        </defs>
      </svg>
      <div className="of-moulding">
        <div className="of-lip">
          <div className="of-picture">{children}</div>
        </div>
      </div>
      <Corner className="tl" />
      <Corner className="tr" />
      <Corner className="bl" />
      <Corner className="br" />
      <Crest className="top" />
      <Crest className="bottom" />
    </div>
  );
}

/** Gold divider with scrolls and a heart, for dark backgrounds. */
export function HeartDivider() {
  return (
    <svg className="heart-divider" viewBox="0 0 280 40" aria-hidden="true">
      <defs>
        <linearGradient id="gilt-line" x1="0" x2="1">
          <stop offset="0" stopColor="#c0902f" />
          <stop offset=".5" stopColor="#f6dc8e" />
          <stop offset="1" stopColor="#c0902f" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#gilt-line)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M8 22h70M202 22h70" />
        <circle cx="8" cy="22" r="2.6" fill="#e9c977" stroke="none" />
        <circle cx="272" cy="22" r="2.6" fill="#e9c977" stroke="none" />
        <path d="M78 22c10-12 26-14 34-6 5 5 1 12-5 10-4-2-3-7 1-7" />
        <path d="M202 22c-10-12-26-14-34-6-5 5-1 12 5 10 4-2 3-7-1-7" />
        <path d="M84 24c12 8 26 8 34 2M196 24c-12 8-26 8-34 2" />
        <path
          d="M140 34c-12-8-18-16-14-23 3-5 10-5 14 1 4-6 11-6 14-1 4 7-2 15-14 23Z"
          fill="#e9c977"
          fillOpacity=".25"
        />
      </g>
    </svg>
  );
}
