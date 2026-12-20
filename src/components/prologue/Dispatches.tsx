import { dispatches } from "@/data/dispatches";

export function Dispatches() {
  return (
    <section id="dispatches" className="prologue-stage bg-[#070614] py-28">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,7,25,0.2),transparent_30%,rgba(6,9,24,0.4))]" />
      <div className="prologue-fade-top fade-void-top" />
      <div className="prologue-fade-bottom fade-void-bottom" />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8">
        <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
          Dispatches
        </p>
        <h2 className="mt-4 font-display text-3xl text-white sm:text-5xl">
          Field notes from a world still opening.
        </h2>
        <p className="mt-5 text-base leading-8 text-silver/82">
          These notes are written for anyone who wants more than a mood. They
          describe how the work is being shared, not a secret history of invented
          ages.
        </p>

        <div className="mt-14 space-y-0">
          {dispatches.map((entry) => (
            <article key={entry.id} className="dispatch-entry">
              <p className="text-[0.68rem] uppercase tracking-[0.28em] text-gold/80">
                Dispatch {entry.number}
              </p>
              <h3 className="mt-3 font-display text-2xl text-white sm:text-3xl">
                {entry.title}
              </h3>
              <p className="mt-4 text-base leading-8 text-silver/86">{entry.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
