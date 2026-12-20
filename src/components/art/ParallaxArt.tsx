"use client";

import { useEffect, useRef } from "react";

export function ParallaxArt({
  src,
  alt,
  className = "",
  amount = 26,
}: {
  src: string;
  alt: string;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const node = ref.current;
    const stage = node?.parentElement;
    if (!node || !stage) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let frame = 0;

    function update() {
      const rect = stage!.getBoundingClientRect();
      const progress =
        (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const shift = (progress - 0.5) * amount;
      node!.style.transform = `translate3d(0, ${shift}px, 0) scale(1.08)`;
    }

    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [amount]);

  return <img ref={ref} src={src} alt={alt} className={`prologue-art ${className}`} />;
}
