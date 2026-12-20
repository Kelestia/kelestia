"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { sections } from "@/data/prologue";
import { site } from "@/data/site";

export function PrologueNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("arrival");

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { threshold: [0.35, 0.55, 0.75] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="nav-scrim" />
        <div className="pointer-events-auto relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#arrival" className="flex items-center gap-3">
            <BrandLogo size={36} />
            <span className="font-display text-sm tracking-[0.28em] text-white">
              KELESTIA
            </span>
          </a>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Prologue">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`text-[0.68rem] uppercase tracking-[0.18em] transition ${
                  active === section.id ? "text-gold" : "text-silver/70 hover:text-white"
                }`}
              >
                {section.label}
              </a>
            ))}
            <a
              href={site.discordInvite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.68rem] uppercase tracking-[0.18em] text-silver/70 transition hover:text-white"
            >
              Discord
            </a>
          </nav>

          <button
            type="button"
            className="text-[0.68rem] uppercase tracking-[0.18em] text-silver/80 lg:hidden"
            aria-expanded={open}
            aria-controls="prologue-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {open ? (
          <div
            id="prologue-menu"
            className="pointer-events-auto border-t border-white/10 bg-[#060918]/92 px-4 py-5 lg:hidden"
          >
            <nav className="flex flex-col gap-4" aria-label="Prologue">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-sm uppercase tracking-[0.16em] text-silver/85"
                  onClick={() => setOpen(false)}
                >
                  {section.label}
                </a>
              ))}
              <a
                href={site.discordInvite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm uppercase tracking-[0.16em] text-gold"
              >
                Discord
              </a>
            </nav>
          </div>
        ) : null}
      </header>

      <div
        className="pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex"
        aria-hidden="true"
      >
        <span className="h-16 w-px bg-white/15" />
        {sections.map((section) => (
          <span
            key={section.id}
            className={`h-1.5 w-1.5 rounded-full ${
              active === section.id ? "bg-gold" : "bg-white/25"
            }`}
          />
        ))}
        <span className="h-16 w-px bg-white/15" />
      </div>
    </>
  );
}
