import { whatIsKelestia } from "@/data/whatIsKelestia";
import { site } from "@/data/site";

export function WhatIsKelestia() {
  return (
    <section
      id="what-is-kelestia"
      className="prologue-stage what-is-band bg-[#060918]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_12%,rgba(185,149,245,0.14),transparent_44%),radial-gradient(ellipse_at_88%_78%,rgba(234,203,154,0.09),transparent_40%)]" />
      <div className="prologue-fade-top fade-void-top" />
      <div className="prologue-fade-bottom fade-void-bottom" />

      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-3xl flex-col justify-center px-5 py-28 sm:px-8">
        <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
          {whatIsKelestia.kicker}
        </p>
        <h2 className="mt-5 font-display text-3xl leading-snug text-white sm:text-5xl">
          {whatIsKelestia.title}
        </h2>
        <div className="mt-8 space-y-6 text-base leading-8 text-silver/86 sm:text-lg sm:leading-9">
          {whatIsKelestia.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <ul
          className="interest-list mt-10"
          aria-label="Interests that have a place in Kelestia"
        >
          {whatIsKelestia.interests.map((interest) => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>

        <p className="mt-10 font-display text-xl tracking-[0.08em] text-silver/90 sm:text-2xl">
          {whatIsKelestia.tagline}
        </p>
        <a
          href={site.launchPost}
          target="_blank"
          rel="noopener noreferrer"
          className="quiet-cta mt-8 w-fit px-7 py-3 text-xs"
        >
          {whatIsKelestia.postLabel}
        </a>
      </div>
    </section>
  );
}
