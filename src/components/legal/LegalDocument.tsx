import Link from "next/link";
import { AtmosphereLayers } from "@/components/art/AtmosphereLayers";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StarfieldOverlay } from "@/components/three/StarfieldOverlay";
import { art } from "@/data/art";
import { site } from "@/data/site";

type LegalSection = {
  title: string;
  body: string;
};

export function LegalDocument({
  kicker,
  title,
  intro,
  sections,
}: {
  kicker: string;
  title: string;
  intro: string;
  sections: readonly LegalSection[];
}) {
  return (
    <>
      <section className="prologue-stage legal-stage bg-[#060918]">
        <img
          src={art.galaxyBackground}
          alt=""
          className="prologue-art object-[68%_center] opacity-70"
        />
        <AtmosphereLayers nebulaOpacity={0.22} dustOpacity={0.18} />
        <StarfieldOverlay />
        <div className="legal-scrim" />
        <div className="prologue-fade-top fade-void-top" />
        <div className="prologue-fade-bottom fade-void-bottom" />

        <article className="relative z-10 mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-8">
          <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
            {kicker}
          </p>
          <h1 className="mt-4 font-display text-4xl text-white sm:text-5xl">{title}</h1>
          <p className="mt-6 text-base leading-8 text-silver/86">{intro}</p>

          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-display text-2xl text-white">{section.title}</h2>
                <p className="mt-3 text-base leading-8 text-silver/86">
                  {section.body}
                  {section.title === "Contact" ? (
                    <>
                      {" "}
                      <a
                        href={`mailto:${site.contactEmail}`}
                        className="text-gold underline decoration-gold/40 underline-offset-4 transition hover:text-white"
                      >
                        {site.contactEmail}
                      </a>
                      .
                    </>
                  ) : null}
                </p>
              </section>
            ))}
          </div>

          <Link
            href="/"
            className="quiet-cta mt-12 px-7 py-3 text-xs"
          >
            Return to Kelestia
          </Link>
        </article>
      </section>
      <SiteFooter />
    </>
  );
}
