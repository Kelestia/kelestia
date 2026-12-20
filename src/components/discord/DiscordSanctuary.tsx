"use client";

import { useState } from "react";
import Link from "next/link";
import { AtmosphereLayers } from "@/components/art/AtmosphereLayers";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StarfieldOverlay } from "@/components/three/StarfieldOverlay";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { art } from "@/data/art";
import { discordWhispers } from "@/data/discord";
import { site } from "@/data/site";

export function DiscordSanctuary() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <>
      <section className="prologue-stage discord-stage bg-[#060918]">
        <img
          src={art.galaxyBackground}
          alt=""
          className="prologue-art object-[68%_center] opacity-85"
        />
        <AtmosphereLayers nebulaOpacity={0.3} dustOpacity={0.24} />
        <StarfieldOverlay />
        <div className="discord-scrim" />
        <div className="prologue-fade-top fade-void-top" />
        <div className="prologue-fade-bottom fade-void-bottom" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center px-5 pb-20 pt-28 text-center sm:px-8">
          <BrandLogo size={118} />
          <p className="mt-7 text-[0.68rem] uppercase tracking-[0.32em] text-gold/90">
            The Gathering Place
          </p>
          <h1 className="mt-4 font-display text-4xl tracking-[0.16em] text-white sm:text-6xl">
            Kelestia Discord
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-silver/84 sm:text-lg">
            This is where early travelers gather while the multiverse is still
            unfolding. The public sky remains quiet. Beyond this threshold, the
            first voices wait.
          </p>

          <div className="mt-12 grid w-full gap-4 md:grid-cols-3">
            {discordWhispers.map((item) => {
              const open = openId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-open={open}
                  className="discord-whisper fragment-panel px-5 py-6 text-left"
                  aria-expanded={open}
                  onMouseEnter={() => setOpenId(item.id)}
                  onFocus={() => setOpenId(item.id)}
                  onClick={() => setOpenId(item.id)}
                >
                  <span className="fragment-corner fragment-corner-tl" />
                  <span className="fragment-corner fragment-corner-tr" />
                  <span className="fragment-corner fragment-corner-bl" />
                  <span className="fragment-corner fragment-corner-br" />
                  <p className="font-display text-xl leading-snug text-white">
                    {item.title}
                  </p>
                  <p
                    className={`mt-4 text-sm leading-7 text-silver/80 transition duration-500 ${
                      open ? "max-h-40 opacity-100" : "max-h-0 overflow-hidden opacity-0"
                    }`}
                  >
                    {item.whisper}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href={site.discordInvite}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-cta px-8 py-3 text-xs"
            >
              Join the Discord
            </a>
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.18em] text-white/85 transition hover:text-white"
            >
              Return to Kelestia
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
