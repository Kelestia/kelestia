"use client";

import { useEffect, useRef, useState } from "react";
import { art } from "@/data/art";
import { unseenClues } from "@/data/prologue";

const IMAGE_WIDTH = 1280;
const IMAGE_HEIGHT = 720;

function coverPoint(
  boxWidth: number,
  boxHeight: number,
  xPercent: number,
  yPercent: number,
) {
  const scale = Math.max(boxWidth / IMAGE_WIDTH, boxHeight / IMAGE_HEIGHT);
  const renderedWidth = IMAGE_WIDTH * scale;
  const renderedHeight = IMAGE_HEIGHT * scale;
  const offsetX = (boxWidth - renderedWidth) / 2;
  const offsetY = (boxHeight - renderedHeight) / 2;
  return {
    left: offsetX + (xPercent / 100) * renderedWidth,
    top: offsetY + (yPercent / 100) * renderedHeight,
  };
}

export function TheUnseen() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [points, setPoints] = useState<Record<string, { left: number; top: number }>>(
    {},
  );
  const current = unseenClues.find((clue) => clue.id === active);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    function update() {
      const rect = stage!.getBoundingClientRect();
      const next: Record<string, { left: number; top: number }> = {};
      for (const clue of unseenClues) {
        next[clue.id] = coverPoint(rect.width, rect.height, clue.x, clue.y);
      }
      setPoints(next);
    }

    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="the-unseen" className="prologue-stage bg-[#100c18]">
      <div className="relative hidden min-h-screen md:block" ref={stageRef}>
        <img
          src={art.theUnseen}
          alt="A misted sanctuary corridor of violet crystal and wet stone"
          className="prologue-art object-center"
        />
        <div className="pointer-events-none absolute inset-0 z-[4] bg-[linear-gradient(180deg,rgba(16,12,24,0.5),transparent_26%,transparent_68%,rgba(16,12,24,0.62))]" />
        <div className="prologue-fade-top fade-mist-top" />
        <div className="prologue-fade-bottom fade-mist-bottom" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-28 sm:px-8">
          <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
            The Unseen
          </p>
          <h2 className="mt-4 max-w-xl font-display text-3xl leading-snug text-white sm:text-4xl">
            Some presences are felt long before they are understood.
          </h2>
        </div>

        {unseenClues.map((clue) => {
          const point = points[clue.id];
          if (!point) return null;
          return (
            <button
              key={clue.id}
              type="button"
              className="clue-marker"
              style={{ left: point.left, top: point.top }}
              aria-pressed={active === clue.id}
              aria-label={clue.label}
              onMouseEnter={() => setActive(clue.id)}
              onFocus={() => setActive(clue.id)}
              onClick={() => setActive(clue.id)}
            />
          );
        })}

        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-6xl px-5 pb-16 sm:px-8">
          <p className="min-h-[3.5rem] max-w-xl font-display text-xl text-white sm:text-2xl">
            {current?.observation ?? "Look carefully. Not everything here wishes to be found."}
          </p>
        </div>
      </div>

      <div className="relative px-5 pb-20 pt-28 md:hidden">
        <div className="prologue-fade-top fade-mist-top" />
        <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
          The Unseen
        </p>
        <h2 className="mt-4 font-display text-3xl leading-snug text-white">
          Some presences are felt long before they are understood.
        </h2>

        <div className="relative mt-8 overflow-hidden">
          <img
            src={art.theUnseen}
            alt="A misted sanctuary corridor of violet crystal and wet stone"
            className="block h-auto w-full"
          />
          {unseenClues.map((clue) => (
            <button
              key={clue.id}
              type="button"
              className="clue-marker"
              style={{ left: `${clue.x}%`, top: `${clue.y}%` }}
              aria-pressed={active === clue.id}
              aria-label={clue.label}
              onClick={() => setActive(clue.id)}
            />
          ))}
        </div>

        <p className="mt-6 min-h-[3.5rem] font-display text-xl text-white">
          {current?.observation ?? "Look carefully. Not everything here wishes to be found."}
        </p>

        <div className="mt-5 grid gap-3">
          {unseenClues.map((clue) => (
            <button
              key={clue.id}
              type="button"
              className={`border px-4 py-3 text-left text-sm tracking-[0.08em] transition ${
                active === clue.id
                  ? "border-gold/50 text-white"
                  : "border-white/15 text-silver/80"
              }`}
              aria-pressed={active === clue.id}
              onClick={() => setActive(clue.id)}
            >
              {clue.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
