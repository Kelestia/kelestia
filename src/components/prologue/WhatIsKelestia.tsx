"use client";

import { useEffect, useRef, useState } from "react";
import { AtmosphereLayers } from "@/components/art/AtmosphereLayers";
import { art } from "@/data/art";
import { site } from "@/data/site";
import { whatIsKelestia } from "@/data/whatIsKelestia";

export function WhatIsKelestia() {
  const ref = useRef<HTMLElement>(null);
  const [motionOn, setMotionOn] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    setMotionOn(true);
    setVisible(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="what-is-kelestia"
      ref={ref}
      className={`prologue-stage what-is-band bg-[#060918] ${motionOn ? "what-is-motion" : ""} ${visible ? "what-is-visible" : ""}`}
    >
      <img
        src={art.galaxyBackground}
        alt=""
        className="prologue-art object-[70%_center] opacity-80"
      />
      <AtmosphereLayers nebulaOpacity={0.26} dustOpacity={0.2} />
      <div className="what-is-scrim" />
      <div className="prologue-fade-top fade-void-top" />
      <div className="prologue-fade-bottom fade-void-bottom" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-5 py-28 text-center sm:px-8">
        <p className="what-is-reveal text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
          {whatIsKelestia.kicker}
        </p>
        <h2 className="what-is-reveal what-is-reveal-delay mt-6 font-display text-4xl leading-tight text-white sm:text-6xl lg:text-7xl">
          {whatIsKelestia.title}
        </h2>
        <p className="what-is-reveal what-is-reveal-delay-2 mt-8 max-w-xl text-base leading-8 text-silver/86 sm:text-lg sm:leading-9">
          {whatIsKelestia.body}
        </p>
        <a
          href={site.launchPost}
          target="_blank"
          rel="noopener noreferrer"
          className="what-is-reveal what-is-reveal-delay-3 mt-10 text-xs uppercase tracking-[0.18em] text-white/85 transition hover:text-white"
        >
          {whatIsKelestia.postLabel}
        </a>
      </div>
    </section>
  );
}
