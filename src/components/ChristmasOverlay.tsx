"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  size: `${4 + (i % 4) * 2}px`,
  duration: `${8 + (i % 7) * 1.8}s`,
  delay: `${-((i * 1.3) % 12)}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 10)}px`,
  opacity: 0.45 + (i % 5) * 0.1,
}));

export default function ChristmasOverlay() {
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const now = new Date();
    const inSeason = now.getMonth() === 11 && now.getDate() >= 20 && now.getDate() <= 26;
    if (!inSeason) return;
    const frame = window.requestAnimationFrame(() => {
      setActive(true);
      setOpen(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function dismiss() {
    setOpen(false);
  }

  if (!active) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="snowfall-layer pointer-events-none fixed inset-0 z-40 overflow-hidden"
      >
        {FLAKES.map((f) => (
          <span
            key={f.id}
            className="snowflake"
            style={
              {
                left: f.left,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                animationDuration: f.duration,
                animationDelay: f.delay,
                "--drift": f.drift,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Merry Christmas from Pro Visa Bangkok"
          className="christmas-popup fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
          onClick={dismiss}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-lg border border-gold/50 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-xl leading-none text-ink shadow hover:bg-white"
            >
              ×
            </button>
            <Image
              src="/images/christmas-2026.jpg"
              alt="Merry Christmas Thailand — Pro Visa Bangkok"
              width={1024}
              height={1024}
              className="block h-auto w-full"
            />
          </div>
        </div>
      )}
    </>
  );
}
