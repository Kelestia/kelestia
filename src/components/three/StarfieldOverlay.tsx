"use client";

import dynamic from "next/dynamic";
import { useUniverseCapability } from "@/components/three/useUniverseCapability";

const StarfieldScene = dynamic(
  () =>
    import("@/components/three/StarfieldScene").then((mod) => mod.StarfieldScene),
  { ssr: false },
);

export function StarfieldOverlay({ className = "" }: { className?: string }) {
  const { mode, mobile } = useUniverseCapability();

  if (mode !== "webgl") return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-[2] ${className}`}
      aria-hidden="true"
    >
      <StarfieldScene mobile={mobile} />
    </div>
  );
}
