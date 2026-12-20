"use client";

import { ParallaxArt } from "@/components/art/ParallaxArt";
import { art } from "@/data/art";

export function Horizon() {
  return (
    <section id="horizon" className="prologue-stage bg-[#8fb4d8]">
      <ParallaxArt
        src={art.beyondTheHorizon}
        alt="A pastel horizon of ringed worlds, moons, and broken gateways"
        className="object-[center_42%]"
        amount={24}
      />
      <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden" aria-hidden="true">
        <img
          src={art.starlightDust}
          alt=""
          className="dust-drift absolute inset-0 h-full w-full object-cover opacity-25"
        />
      </div>
      <div className="horizon-scrim" />
      <div className="prologue-fade-top fade-horizon-top" />
      <div className="prologue-fade-bottom fade-horizon-bottom" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-end px-5 pb-24 pt-28 sm:px-8">
        <div className="max-w-xl">
          <p className="font-display text-3xl leading-snug text-white sm:text-5xl">
            You have only seen the surface.
          </p>
          <p className="mt-5 font-display text-3xl leading-snug text-white sm:text-5xl">
            There is more beyond the horizon.
          </p>
        </div>
      </div>
    </section>
  );
}
