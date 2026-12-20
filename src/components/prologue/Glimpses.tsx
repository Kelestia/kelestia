"use client";

import { useState } from "react";
import { glimpses } from "@/data/glimpses";

export function Glimpses() {
  const [activeId, setActiveId] = useState<(typeof glimpses)[number]["id"]>(
    glimpses[0].id,
  );
  const active = glimpses.find((item) => item.id === activeId) ?? glimpses[0];

  return (
    <section id="glimpses" className="prologue-stage bg-[#080614] py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(185,149,245,0.1),transparent_40%)]" />
      <div className="prologue-fade-top fade-void-top" />
      <div className="prologue-fade-bottom fade-void-bottom" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
          Glimpses
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl text-white sm:text-5xl">
          Four facets, still coming into view.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-silver/82">
          Choose a facet to look a little closer. None of these is a finished
          catalogue. Each is a way of seeing what Kelestia is becoming.
        </p>

        <div
          className="mt-10 flex flex-wrap gap-x-5 gap-y-4 border-b border-white/10 pb-4"
          role="tablist"
          aria-label="Kelestia glimpses"
        >
          {glimpses.map((item) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`glimpse-tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`glimpse-panel-${item.id}`}
                className={`glimpse-tab text-left text-[0.72rem] uppercase tracking-[0.18em] transition ${
                  selected ? "text-gold" : "text-silver/65 hover:text-white"
                }`}
                onClick={() => setActiveId(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`glimpse-panel-${active.id}`}
          aria-labelledby={`glimpse-tab-${active.id}`}
          className="mt-10 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <figure className="glimpse-figure overflow-hidden">
            <img
              src={active.image}
              alt={active.alt}
              className="block h-[16.5rem] w-full object-cover sm:h-[22rem] lg:h-[26rem]"
            />
          </figure>
          <div>
            <p className="status-tag">{active.status}</p>
            <h3 className="mt-4 font-display text-3xl text-white">{active.label}</h3>
            <p className="mt-5 text-base leading-8 text-silver/86">{active.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
