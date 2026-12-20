"use client";

import { usePointerParallax } from "@/components/art/usePointerParallax";
import { art } from "@/data/art";

export function FloatingCrystal({
  variant,
  className = "",
}: {
  variant: "shard" | "cluster";
  className?: string;
}) {
  const src = variant === "shard" ? art.crystalShard : art.crystalCluster;
  const motion = variant === "shard" ? "crystal-float" : "crystal-float-delayed";
  const offset = usePointerParallax();
  const drift = variant === "shard" ? 18 : -14;

  return (
    <div
      className={`pointer-events-none absolute z-[4] ${className}`}
      style={{
        transform: `translate3d(${offset.x * drift}px, ${offset.y * drift * 0.7}px, 0)`,
      }}
    >
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={`h-auto w-full object-contain drop-shadow-[0_0_24px_rgba(185,149,245,0.35)] ${motion}`}
      />
    </div>
  );
}
