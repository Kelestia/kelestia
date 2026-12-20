"use client";

import { useEffect, useRef } from "react";
import { useFinePointer } from "@/components/art/useFinePointer";

type Dust = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
};

export function StarlightCursor() {
  const enabled = useFinePointer();
  const glowRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const glow = glowRef.current;
    const canvas = canvasRef.current;
    if (!glow || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let running = true;
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const eased = { x: pointer.x, y: pointer.y };
    const dust: Dust[] = [];
    let lastSpawn = 0;

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas!.width = Math.floor(window.innerWidth * ratio);
      canvas!.height = Math.floor(window.innerHeight * ratio);
      canvas!.style.width = `${window.innerWidth}px`;
      canvas!.style.height = `${window.innerHeight}px`;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function onMove(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      const now = performance.now();
      if (now - lastSpawn < 18) return;
      lastSpawn = now;
      dust.push({
        x: event.clientX + (Math.random() - 0.5) * 8,
        y: event.clientY + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35 - 0.08,
        life: 1,
        size: 0.8 + Math.random() * 1.6,
      });
      if (dust.length > 42) dust.splice(0, dust.length - 42);
    }

    function tick() {
      if (!running) return;
      eased.x += (pointer.x - eased.x) * 0.28;
      eased.y += (pointer.y - eased.y) * 0.28;
      glow!.style.transform = `translate3d(${eased.x}px, ${eased.y}px, 0)`;

      context!.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = dust.length - 1; i >= 0; i -= 1) {
        const particle = dust[i];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= 0.028;
        if (particle.life <= 0) {
          dust.splice(i, 1);
          continue;
        }
        context!.beginPath();
        context!.fillStyle = `rgba(234, 203, 154, ${particle.life * 0.55})`;
        context!.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context!.fill();
      }

      frame = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="starlight-cursor" aria-hidden="true">
      <canvas ref={canvasRef} className="starlight-cursor-trail" />
      <div ref={glowRef} className="starlight-cursor-glow" />
    </div>
  );
}
