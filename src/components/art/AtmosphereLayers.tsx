import { art } from "@/data/art";

export function AtmosphereLayers({
  nebulaOpacity = 0.42,
  dustOpacity = 0.34,
}: {
  nebulaOpacity?: number;
  dustOpacity?: number;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
      <img
        src={art.nebulaGlow}
        alt=""
        className="nebula-drift absolute inset-[-10%] h-[120%] w-[120%] object-cover"
        style={{ opacity: nebulaOpacity }}
      />
      <img
        src={art.starlightDust}
        alt=""
        className="dust-drift absolute inset-0 h-full w-full object-cover"
        style={{ opacity: dustOpacity }}
      />
    </div>
  );
}
