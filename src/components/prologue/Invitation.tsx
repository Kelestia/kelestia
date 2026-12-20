"use client";

import { useState, type PointerEvent } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { art } from "@/data/art";
import { site } from "@/data/site";

export function Invitation() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [radiant, setRadiant] = useState(false);

  function onCrestMove(event: PointerEvent<HTMLDivElement>) {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (motion.matches || !fine.matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - y) * 10, ry: (x - 0.5) * 12 });
  }

  return (
    <section
      id="invitation"
      className={`prologue-stage bg-[#07101f] ${radiant ? "invitation-radiant" : ""}`}
    >
      <img
        src={art.theInvitation}
        alt="A luminous champagne-gold celestial ring opening onto deep blue space"
        className="prologue-art object-center"
      />
      <div className="invite-scrim" />
      <div className="invite-radiance" />
      <div className="invite-orbit" aria-hidden="true">
        <span className="invite-mote invite-mote-a" />
        <span className="invite-mote invite-mote-b" />
        <span className="invite-mote invite-mote-c" />
        <span className="invite-mote invite-mote-d" />
      </div>
      <div className="prologue-fade-top fade-invite-top" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-5 py-28 text-center">
        <div
          className="invite-crest flex h-[min(50vw,18.5rem)] w-[min(50vw,18.5rem)] items-center justify-center"
          onPointerMove={onCrestMove}
          onPointerEnter={() => setRadiant(true)}
          onPointerLeave={() => {
            setTilt({ rx: 0, ry: 0 });
            setRadiant(false);
          }}
          style={{
            transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          <BrandLogo size={168} className="invite-crest-image" />
        </div>
        <p className="mt-6 font-display text-3xl text-white drop-shadow-[0_2px_16px_rgba(6,12,28,0.7)] sm:text-4xl">
          Every discovery begins somewhere.
        </p>
        <p className="mt-3 font-display text-2xl text-white/92 sm:text-3xl">
          Perhaps yours begins here.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href={site.discordInvite}
            target="_blank"
            rel="noopener noreferrer"
            className="quiet-cta bg-[#07101f]/55 px-7 py-3 text-xs"
            onPointerEnter={() => setRadiant(true)}
            onPointerLeave={() => setRadiant(false)}
            onFocus={() => setRadiant(true)}
            onBlur={() => setRadiant(false)}
          >
            Join the Community
          </a>
          <a
            href="#arrival"
            className="text-xs uppercase tracking-[0.18em] text-white/85 transition hover:text-white"
          >
            Return to the Beginning
          </a>
        </div>
        <a
          href="/discord"
          className="mt-5 text-[0.68rem] uppercase tracking-[0.22em] text-white/70 transition hover:text-white"
        >
          The gathering place
        </a>
        <p className="mt-10 text-[0.68rem] uppercase tracking-[0.28em] text-white drop-shadow-[0_2px_12px_rgba(6,12,28,0.85)]">
          Kelestia — A Universe of Its Own.
        </p>
      </div>
    </section>
  );
}
