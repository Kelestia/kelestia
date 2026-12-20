import { BrandLogo } from "@/components/ui/BrandLogo";
import { art } from "@/data/art";
import { site } from "@/data/site";

export function Invitation() {
  return (
    <section id="invitation" className="prologue-stage bg-[#07101f]">
      <img
        src={art.theInvitation}
        alt="A luminous champagne-gold celestial ring opening onto deep blue space"
        className="prologue-art object-center"
      />
      <div className="invite-scrim" />
      <div className="prologue-fade-top fade-invite-top" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-5 py-28 text-center">
        <div className="flex h-[min(36vw,14rem)] w-[min(36vw,14rem)] items-center justify-center">
          <BrandLogo size={120} />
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
        <p className="mt-10 text-[0.68rem] uppercase tracking-[0.28em] text-white/80">
          Kelestia — A Universe of Its Own.
        </p>
      </div>
    </section>
  );
}
