"use client";

import { useEffect, useId, useRef, useState } from "react";

// A phone number that, when tapped, offers two ways to reach it: WhatsApp or a call.
export function RsvpPhone({
  display,
  tel,
  message,
}: {
  display: string;
  tel: string;
  message: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  // Close when tapping elsewhere or pressing Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const whatsapp = `https://wa.me/${tel.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  return (
    <div ref={ref} className={`rsvp-contact ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="btn rsvp-phone"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
      >
        {display}
      </button>
      <div id={menuId} className="rsvp-options" hidden={!open}>
        <a className="rsvp-option" href={whatsapp} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <a className="rsvp-option" href={`tel:${tel}`}>
          Call
        </a>
      </div>
    </div>
  );
}
