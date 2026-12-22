import Link from "next/link";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer relative z-10 border-t border-white/10 bg-[#060918] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.68rem] uppercase tracking-[0.24em] text-silver/70">
          {site.name} — {site.tagline}
        </p>
        <nav aria-label="Site" className="flex flex-wrap gap-x-6 gap-y-3">
          <Link
            href="/discord"
            className="text-[0.68rem] uppercase tracking-[0.18em] text-silver/75 transition hover:text-white"
          >
            Discord
          </Link>
          <a
            href={site.substack}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.68rem] uppercase tracking-[0.18em] text-silver/75 transition hover:text-white"
          >
            Substack
          </a>
          <Link
            href="/terms"
            className="text-[0.68rem] uppercase tracking-[0.18em] text-silver/75 transition hover:text-white"
          >
            Terms
          </Link>
          <Link
            href="/privacy"
            className="text-[0.68rem] uppercase tracking-[0.18em] text-silver/75 transition hover:text-white"
          >
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
