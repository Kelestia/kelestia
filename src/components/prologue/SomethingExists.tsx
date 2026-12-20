"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { ParallaxArt } from "@/components/art/ParallaxArt";
import { art } from "@/data/art";

const lines = [
  "Beyond what is seen, something remains.",
  "Beyond what is understood, something continues.",
  "And beyond every horizon...",
];

export function SomethingExists() {
  const ref = useRef<HTMLElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [wave, setWave] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      setVisibleCount(lines.length);
      return;
    }

    let frame = 0;

    function update() {
      const rect = node!.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight * 0.9)),
      );
      setVisibleCount(Math.min(lines.length, Math.floor(progress * (lines.length + 0.35))));
      const depth = Math.min(1, Math.max(0, (window.innerHeight * 0.35 - rect.top) / window.innerHeight));
      node!.style.setProperty("--exists-depth", depth.toFixed(3));
    }

    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const node = ref.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    node.style.setProperty("--mist-x", `${x}%`);
    node.style.setProperty("--mist-y", `${y}%`);
    node.style.setProperty("--beam-shift", `${(x - 50) * 0.35}px`);
  }

  function onLineActivate(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    setWave((value) => value + 1);
  }

  return (
    <section
      id="something-exists"
      ref={ref}
      className="prologue-stage bg-[#07101f]"
      onPointerMove={onPointerMove}
    >
      <ParallaxArt
        src={art.somethingExists}
        alt="A broken crystal arch above a deep celestial-blue cloud sea"
        className="exists-art object-[72%_center]"
        amount={36}
      />
      <div className="exists-mist" />
      <div className="exists-mist-part" />
      <div className="exists-beams" />
      <div className={`exists-wave ${wave ? "exists-wave-active" : ""}`} key={wave} />
      <div className="exists-scrim" />
      <div className="prologue-fade-top fade-blue-top" />
      <div className="prologue-fade-bottom fade-blue-bottom" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-5 py-28 sm:px-8">
        <div className="max-w-[16.5rem] space-y-8 sm:max-w-[18rem] lg:max-w-lg">
          {lines.map((line, index) => (
            <button
              key={line}
              type="button"
              onClick={onLineActivate}
              className={`block text-left font-display text-3xl leading-snug text-white drop-shadow-[0_2px_18px_rgba(6,9,24,0.85)] transition duration-700 sm:text-4xl ${
                visibleCount > index
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              {line}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
