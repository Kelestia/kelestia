"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { art } from "@/data/art";

export function Horizon() {
  const stageRef = useRef<HTMLElement>(null);
  const [focused, setFocused] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollShift, setScrollShift] = useState(0);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let frame = 0;
    function update() {
      const rect = node!.getBoundingClientRect();
      const progress =
        (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      setScrollShift((progress - 0.5) * 28);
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
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    });
  }

  return (
    <section
      id="horizon"
      ref={stageRef}
      className={`prologue-stage bg-[#8fb4d8] ${focused ? "horizon-focused" : ""}`}
      onPointerMove={onPointerMove}
    >
      <img
        src={art.beyondTheHorizon}
        alt="A pastel horizon of ringed worlds, moons, and broken gateways"
        className="prologue-art horizon-plane horizon-plane-far object-[center_42%]"
        style={{
          transform: `translate3d(${pointer.x * -18}px, ${scrollShift * 0.55 + pointer.y * -10}px, 0) scale(${focused ? 1.12 : 1.08})`,
        }}
      />
      <img
        src={art.beyondTheHorizon}
        alt=""
        aria-hidden="true"
        className="prologue-art horizon-plane horizon-plane-near object-[center_42%]"
        style={{
          transform: `translate3d(${pointer.x * -34}px, ${scrollShift + pointer.y * -18}px, 0) scale(${focused ? 1.2 : 1.14})`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden" aria-hidden="true">
        <img
          src={art.starlightDust}
          alt=""
          className="dust-drift absolute inset-0 h-full w-full object-cover opacity-25"
          style={{
            transform: `translate3d(${pointer.x * 22}px, ${pointer.y * 14}px, 0)`,
          }}
        />
        <span className="horizon-mote horizon-mote-a" style={{ transform: `translate3d(${pointer.x * 40}px, ${pointer.y * 24}px, 0)` }} />
        <span className="horizon-mote horizon-mote-b" style={{ transform: `translate3d(${pointer.x * -28}px, ${pointer.y * 18}px, 0)` }} />
        <span className="horizon-mote horizon-mote-c" style={{ transform: `translate3d(${pointer.x * 16}px, ${pointer.y * -22}px, 0)` }} />
      </div>
      <div className="horizon-scrim" />
      <div className="prologue-fade-top fade-horizon-top" />
      <div className="prologue-fade-bottom fade-horizon-bottom" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-end px-5 pb-24 pt-28 sm:px-8">
        <div className="max-w-xl">
          <p className="font-display text-3xl leading-snug text-white drop-shadow-[0_2px_18px_rgba(6,12,28,0.9)] sm:text-5xl">
            You have only seen the surface.
          </p>
          <p className="mt-5 font-display text-3xl leading-snug text-white drop-shadow-[0_2px_18px_rgba(6,12,28,0.9)] sm:text-5xl">
            There is more beyond the horizon.
          </p>
          <button
            type="button"
            className="quiet-cta mt-8 px-6 py-3 text-xs"
            aria-pressed={focused}
            onClick={() => setFocused((value) => !value)}
          >
            {focused ? "Ease the gaze" : "Hold the horizon"}
          </button>
        </div>
      </div>
    </section>
  );
}
