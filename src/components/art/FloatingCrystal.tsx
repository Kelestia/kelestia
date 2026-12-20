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

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none absolute z-[4] object-contain drop-shadow-[0_0_24px_rgba(185,149,245,0.35)] ${motion} ${className}`}
    />
  );
}
