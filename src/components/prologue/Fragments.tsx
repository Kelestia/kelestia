"use client";

import { useState } from "react";
import { usePointerParallax } from "@/components/art/usePointerParallax";
import { art } from "@/data/art";
import { fragments } from "@/data/prologue";

const placements = [
  "md:col-span-7 md:mr-10",
  "md:col-span-6 md:col-start-7 md:mt-8",
  "md:col-span-5 md:mt-4",
  "md:col-span-6 md:col-start-6 md:-mt-2",
  "md:col-span-7 md:col-start-3 md:mt-6",
];

export function Fragments() {
  const [openId, setOpenId] = useState<string | null>(null);
  const offset = usePointerParallax();

  return (
    <section id="fragments" className="prologue-stage bg-[#060918] py-28">
      <img
        src={art.galaxyBackground}
        alt=""
        className="prologue-art object-[70%_center] opacity-80"
      />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-[rgba(6,9,24,0.42)]" />
      <div className="prologue-fade-top fade-void-top" />
      <div className="prologue-fade-bottom fade-void-bottom" />

      <img
        src={art.glyphOne}
        alt=""
        className="glyph-screen absolute left-[6%] top-[18%] z-[3] hidden w-40 opacity-70 md:block"
        style={{ transform: `translate3d(${offset.x * 18}px, ${offset.y * 12}px, 0)` }}
      />
      <img
        src={art.glyphTwo}
        alt=""
        className="glyph-screen absolute right-[8%] top-[28%] z-[3] hidden w-36 opacity-65 md:block"
        style={{ transform: `translate3d(${offset.x * -16}px, ${offset.y * 14}px, 0)` }}
      />
      <img
        src={art.glyphThree}
        alt=""
        className="glyph-screen absolute bottom-[12%] left-[42%] z-[3] hidden w-32 opacity-60 md:block"
        style={{ transform: `translate3d(${offset.x * 12}px, ${offset.y * -10}px, 0)` }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
          Fragments
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl text-white sm:text-5xl">
          Pieces that do not yet agree with one another.
        </h2>

        <div className="mt-14 grid gap-5 md:grid-cols-12">
          {fragments.map((fragment, index) => {
            const open = openId === fragment.id;
            return (
              <button
                key={fragment.id}
                type="button"
                data-open={open}
                className={`fragment-panel px-6 py-6 text-left ${placements[index]}`}
                onClick={() => setOpenId(open ? null : fragment.id)}
              >
                <span className="fragment-corner fragment-corner-tl" />
                <span className="fragment-corner fragment-corner-tr" />
                <span className="fragment-corner fragment-corner-bl" />
                <span className="fragment-corner fragment-corner-br" />
                <p className="font-display text-2xl leading-snug text-white">
                  {fragment.line}
                </p>
                <p
                  className={`mt-4 text-sm leading-7 text-silver/80 transition duration-500 ${
                    open ? "max-h-40 opacity-100" : "max-h-0 overflow-hidden opacity-0"
                  }`}
                >
                  {fragment.unfolding}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
