"use client";

import { useEffect, useState } from "react";

export type UniverseMode = "pending" | "webgl" | "fallback";

function detectWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

export function useUniverseCapability() {
  const [mode, setMode] = useState<UniverseMode>("pending");
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewport = window.matchMedia("(max-width: 767px)");

    function update() {
      setMobile(viewport.matches);
      const allowWebGL = detectWebGL() && !motion.matches;
      setMode(allowWebGL ? "webgl" : "fallback");
    }

    update();
    motion.addEventListener("change", update);
    viewport.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      viewport.removeEventListener("change", update);
    };
  }, []);

  return { mode, mobile };
}
