"use client";

import { useState } from "react";
import { faqItems } from "@/data/faq";

export function BeforeYouStepIn() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  return (
    <section id="before-you-step-in" className="prologue-stage bg-[#060918] py-28">
      <div className="prologue-fade-top fade-void-top" />
      <div className="prologue-fade-bottom fade-void-bottom" />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8">
        <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
          Before You Step In
        </p>
        <h2 className="mt-4 font-display text-3xl text-white sm:text-5xl">
          Practical questions, answered plainly.
        </h2>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {faqItems.map((item) => {
            const open = openId === item.id;
            return (
              <div key={item.id} className="faq-item">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-button-${item.id}`}
                    onClick={() => setOpenId(open ? null : item.id)}
                  >
                    <span className="font-display text-xl leading-snug text-white sm:text-2xl">
                      {item.question}
                    </span>
                    <span
                      className="mt-1 shrink-0 text-gold/80"
                      aria-hidden="true"
                    >
                      {open ? "–" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-button-${item.id}`}
                  hidden={!open}
                  className="pb-6"
                >
                  <p className="max-w-2xl text-base leading-8 text-silver/86">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
