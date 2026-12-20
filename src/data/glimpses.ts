import { art } from "@/data/art";

export const glimpses = [
  {
    id: "worlds-art",
    label: "Worlds & Art",
    status: "Unfolding",
    image: art.heroUniverse,
    alt: "A ringed violet world and floating crystal citadels in deep space",
    body: "Kelestia begins as a visual language: night skies, crystal light, distant architecture, and original worlds that do not need a finished atlas to feel inhabited. The artwork is not decoration around a product. It is one of the primary ways the multiverse is being discovered. New studies and environments will continue to appear as the work deepens.",
  },
  {
    id: "stories-motion",
    label: "Stories in Motion",
    status: "In Quiet Development",
    image: art.theUnseen,
    alt: "A misted sanctuary corridor of violet crystal and wet stone",
    body: "Stories are gathering in fragments, scenes, and unfinished passages rather than a single published volume. Some will move. Some will stay still and be read. None of them are being rushed into a public canon before they can stand on their own. What you can sense now is atmosphere, not a completed plot.",
  },
  {
    id: "early-spoilers",
    label: "Early Spoilers",
    status: "Early Glimpses in Discord",
    image: art.galaxyBackground,
    alt: "A deep field of stars and violet nebula light",
    body: "The public site stays deliberately quiet. Early previews, unreleased studies, and quieter spoilers are shared first with travelers in the Kelestia Discord. Those glimpses are for people who want to watch the work take shape before it is polished for the open sky. Nothing here is required viewing. It is an invitation to look sooner.",
  },
  {
    id: "community",
    label: "Community Gatherings",
    status: "Open Gathering",
    image: art.theInvitation,
    alt: "A luminous champagne-gold celestial ring opening onto deep blue space",
    body: "Kelestia is not only a private studio. It is also a gathering place for people who want to follow the work, share theories, and arrive early. The Discord is open. You can listen, speak, or simply keep watch while the first rooms fill with light. The community is part of how the multiverse stays alive.",
  },
] as const;
