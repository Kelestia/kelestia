import { preface } from "@/data/preface";

export function Preface() {
  return (
    <section id="preface" className="prologue-stage preface-band bg-[#060918]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(185,149,245,0.12),transparent_46%),radial-gradient(ellipse_at_90%_80%,rgba(234,203,154,0.08),transparent_42%)]" />
      <div className="prologue-fade-top fade-void-top" />
      <div className="prologue-fade-bottom fade-void-bottom" />

      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-3xl flex-col justify-center px-5 py-28 sm:px-8">
        <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
          {preface.kicker}
        </p>
        <h2 className="mt-5 font-display text-3xl leading-snug text-white sm:text-5xl">
          {preface.title}
        </h2>
        <div className="mt-8 space-y-6 text-base leading-8 text-silver/86 sm:text-lg sm:leading-9">
          {preface.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
