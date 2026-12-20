"use client";

import { useState, type MouseEvent } from "react";
import { AtmosphereLayers } from "@/components/art/AtmosphereLayers";
import { FloatingCrystal } from "@/components/art/FloatingCrystal";
import { ParallaxArt } from "@/components/art/ParallaxArt";
import { StarfieldOverlay } from "@/components/three/StarfieldOverlay";
import { art } from "@/data/art";
import { emitStarlight } from "@/lib/starlight";

type Ripple = { id: number; x: number; y: number };

export function Arrival() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  function onSkyActivate(event: MouseEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("a, button")) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const ripple = {
      id: Date.now() + Math.random(),
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
    setRipples((current) => [...current.slice(-5), ripple]);
    emitStarlight(event.clientX, event.clientY);
    window.setTimeout(() => {
      setRipples((current) => current.filter((item) => item.id !== ripple.id));
    }, 1100);
  }

  return (
    <section id="arrival" className="prologue-stage" onClick={onSkyActivate}>
      <ParallaxArt
        src={art.heroUniverse}
        alt="A ringed violet world and floating crystal citadels in deep space"
        className="hero-art"
        amount={18}
      />
      <AtmosphereLayers nebulaOpacity={0.28} dustOpacity={0.22} />
      <StarfieldOverlay />
      <div className="arrival-scrim" />
      <div className="prologue-fade-bottom fade-void-bottom" />

      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="starlight-ripple"
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}

      <FloatingCrystal
        variant="shard"
        className="hero-crystal -left-10 bottom-[10%] w-28 opacity-80 sm:w-36"
      />
      <FloatingCrystal
        variant="cluster"
        className="hero-crystal bottom-[8%] right-[-1.25rem] hidden w-24 opacity-70 sm:block sm:w-32"
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-end px-5 pb-24 pt-28 sm:items-center sm:px-8">
        <div className="max-w-xl">
          <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
            Somewhere beyond the known...
          </p>
          <h1 className="mt-5 font-display text-6xl tracking-[0.18em] text-white sm:text-7xl lg:text-8xl">
            KELESTIA
          </h1>
          <p className="mt-4 font-display text-2xl tracking-[0.08em] text-silver/90 sm:text-3xl">
            A Universe of Its Own.
          </p>
          <p className="mt-6 max-w-md text-base leading-8 text-silver/82">
            Not everything that exists can be explained. Not everything waiting
            to be discovered has a name.
          </p>
          <a href="#something-exists" className="quiet-cta mt-9 px-7 py-3 text-xs">
            Enter the Unknown
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center">
        <span className="scroll-cue" aria-hidden="true" />
        <span className="sr-only">Scroll to continue</span>
      </div>
    </section>
  );
}
