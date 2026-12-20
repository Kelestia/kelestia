import { site } from "@/data/site";

export function BrandLogo({
  size = 44,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src={site.assets.logo}
      alt="Official Kelestia crest"
      width={size}
      height={size}
      className={`brand-crest max-w-none shrink-0 object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
