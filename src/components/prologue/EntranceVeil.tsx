"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function EntranceVeil() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || sessionStorage.getItem("kelestia-entered") === "1") {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      sessionStorage.setItem("kelestia-entered", "1");
      setVisible(false);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="entrance-veil fixed inset-0 z-[70] flex items-center justify-center bg-[#060918]"
      aria-hidden="true"
    >
      <BrandLogo size={108} />
    </div>
  );
}
