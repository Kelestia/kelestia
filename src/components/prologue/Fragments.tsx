"use client";

import { useState, type PointerEvent } from "react";
import { usePointerParallax } from "@/components/art/usePointerParallax";
import { useDiscovery } from "@/components/experience/DiscoveryProvider";
import { art } from "@/data/art";
import { archiveInscription, fragments } from "@/data/prologue";

const placements = [
  "md:col-span-7 md:mr-10",
  "md:col-span-6 md:col-start-7 md:mt-8",
  "md:col-span-5 md:mt-4",
  "md:col-span-6 md:col-start-6 md:-mt-2",
  "md:col-span-7 md:col-start-3 md:mt-6",
];

const glyphs = {
  one: art.glyphOne,
  two: art.glyphTwo,
  three: art.glyphThree,
} as const;

function FragmentTablet({
  fragment,
  placement,
  open,
  onToggle,
}: {
  fragment: (typeof fragments)[number];
  placement: string;
  open: boolean;
  onToggle: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50 });

  function onMove(event: PointerEvent<HTMLButtonElement>) {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (motion.matches || !fine.matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 9,
      ry: (x - 0.5) * 11,
      sx: x * 100,
      sy: y * 100,
    });
  }

  return (
    <button
      type="button"
      data-open={open}
      aria-expanded={open}
      className={`fragment-panel fragment-tablet px-6 py-6 text-left ${placement}`}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        ["--sheen-x" as string]: `${tilt.sx}%`,
        ["--sheen-y" as string]: `${tilt.sy}%`,
      }}
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, sx: 50, sy: 50 })}
      onClick={onToggle}
    >
      <span className="fragment-sheen" />
      <span className="fragment-corner fragment-corner-tl" />
      <span className="fragment-corner fragment-corner-tr" />
      <span className="fragment-corner fragment-corner-bl" />
      <span className="fragment-corner fragment-corner-br" />
      <img
        src={glyphs[fragment.glyph]}
        alt=""
        className={`fragment-sigil glyph-screen ${open ? "fragment-sigil-open" : ""}`}
      />
      <p className="relative z-[1] pr-12 font-display text-2xl leading-snug text-white">
        {fragment.line}
      </p>
      <p
        className={`relative z-[1] text-sm leading-7 text-silver/80 transition duration-500 ${
          open ? "mt-4 max-h-[28rem] opacity-100" : "mt-0 max-h-0 overflow-hidden opacity-0"
        }`}
      >
        {fragment.unfolding}
      </p>
    </button>
  );
}

export function Fragments() {
  const [openId, setOpenId] = useState<string | null>(null);
  const offset = usePointerParallax();
  const { openedFragments, openFragment } = useDiscovery();
  const archiveComplete = openedFragments.length === fragments.length;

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
              <FragmentTablet
                key={fragment.id}
                fragment={fragment}
                placement={placements[index]}
                open={open}
                onToggle={() => {
                  const next = open ? null : fragment.id;
                  setOpenId(next);
                  if (next) openFragment(fragment.id);
                }}
              />
            );
          })}
        </div>

        <p
          className={`archive-inscription mx-auto mt-16 max-w-2xl text-center font-display text-xl leading-9 text-gold/90 sm:text-2xl ${
            archiveComplete ? "archive-inscription-visible" : ""
          }`}
        >
          {archiveInscription}
        </p>
      </div>
    </section>
  );
}
