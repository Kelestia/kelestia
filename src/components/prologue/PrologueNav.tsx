"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useDiscovery } from "@/components/experience/DiscoveryProvider";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { primaryNavSections, sections } from "@/data/prologue";

function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname || "/";
}

export function PrologueNav() {
  const pathname = normalizePath(usePathname());
  const onHome = pathname === "/";
  const onDiscord = pathname === "/discord";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("arrival");
  const { traceCount, traceTotal } = useDiscovery();
  const activeLabel =
    sections.find((section) => section.id === active)?.label ?? "Arrival";
  const homePrefix = onHome ? "" : "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!onHome) return;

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
      { threshold: [0.28, 0.45, 0.65] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [onHome]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-[#060918]/92 backdrop-blur-md">
        <div className="nav-scrim" />
        <div className="pointer-events-auto relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href={onHome ? "#arrival" : "/"} className="flex items-center gap-3">
            <BrandLogo size={46} />
            <span className="font-display text-sm tracking-[0.28em] text-white">
              KELESTIA
            </span>
          </Link>

          <nav className="hidden items-center gap-4 xl:flex" aria-label="Prologue">
            {primaryNavSections.map((section) => (
              <a
                key={section.id}
                href={`${homePrefix}#${section.id}`}
                className={`text-[0.64rem] uppercase tracking-[0.16em] transition ${
                  onHome && active === section.id
                    ? "text-gold"
                    : "text-silver/70 hover:text-white"
                }`}
              >
                {section.label}
              </a>
            ))}
            <Link
              href="/discord"
              className={`text-[0.64rem] uppercase tracking-[0.16em] transition ${
                onDiscord ? "text-gold" : "text-silver/70 hover:text-white"
              }`}
            >
              Discord
            </Link>
          </nav>

          <button
            type="button"
            className="text-[0.68rem] uppercase tracking-[0.18em] text-silver/80 xl:hidden"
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
            className="pointer-events-auto max-h-[min(32rem,calc(100vh-4rem))] overflow-y-auto border-t border-white/10 bg-[#060918]/92 px-4 py-5 xl:hidden"
          >
            <nav className="flex flex-col gap-4" aria-label="Prologue">
              {onHome
                ? sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="text-sm uppercase tracking-[0.16em] text-silver/85"
                      onClick={() => setOpen(false)}
                    >
                      {section.label}
                    </a>
                  ))
                : (
                    <Link
                      href="/"
                      className="text-sm uppercase tracking-[0.16em] text-silver/85"
                      onClick={() => setOpen(false)}
                    >
                      Kelestia
                    </Link>
                  )}
              <Link
                href="/discord"
                className="text-sm uppercase tracking-[0.16em] text-gold"
                onClick={() => setOpen(false)}
              >
                Discord
              </Link>
              <Link
                href="/terms"
                className="text-sm uppercase tracking-[0.16em] text-silver/85"
                onClick={() => setOpen(false)}
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="text-sm uppercase tracking-[0.16em] text-silver/85"
                onClick={() => setOpen(false)}
              >
                Privacy
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      {onHome ? (
        <div className="depth-rail pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex">
          <span className="depth-rail-label">{activeLabel}</span>
          <span className="h-8 w-px bg-white/15" />
          {sections.map((section) => (
            <span
              key={section.id}
              className={`h-1.5 w-1.5 rounded-full ${
                active === section.id ? "bg-gold" : "bg-white/25"
              }`}
            />
          ))}
          <span className="h-8 w-px bg-white/15" />
          <div className="flex flex-col items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: traceTotal }, (_, index) => (
              <span
                key={index}
                className={`depth-pip ${index < traceCount ? "depth-pip-lit" : ""}`}
              />
            ))}
          </div>
          <span className="depth-rail-count">
            {traceCount}/{traceTotal}
          </span>
        </div>
      ) : null}
    </>
  );
}
