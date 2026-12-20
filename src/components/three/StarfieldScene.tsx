"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { STARLIGHT_EVENT, type StarlightDetail } from "@/lib/starlight";

function makePositions(count: number, spread: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.72;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }
  return positions;
}

function CameraParallax() {
  useFrame(({ camera, pointer }) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.52, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.3, 0.05);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function StarLayer({
  count,
  size,
  color,
  drift,
  attract,
}: {
  count: number;
  size: number;
  color: string;
  drift: number;
  attract: number;
}) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => makePositions(count, 14), [count]);

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.012 * drift;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.08) * 0.04;
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      pointer.x * attract,
      0.04,
    );
    ref.current.position.y += THREE.MathUtils.lerp(0, pointer.y * attract * 0.55, 0.04);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={0.82}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function CosmicDust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => makePositions(count, 12), [count]);

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.z = clock.elapsedTime * 0.012;
    ref.current.position.y = ((clock.elapsedTime * 0.035) % 1.2) - 0.6;
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      pointer.x * 0.42,
      0.035,
    );
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#EACB9A"
        size={0.032}
        transparent
        opacity={0.48}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function ShootingStar() {
  const ref = useRef<THREE.Mesh>(null);
  const cycle = useRef({ wait: 2.8, life: 0 });

  useFrame((_, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    const material = mesh.material as THREE.MeshBasicMaterial;

    if (cycle.current.life <= 0) {
      cycle.current.wait -= delta;
      mesh.visible = false;
      if (cycle.current.wait <= 0) {
        cycle.current.life = 0.9;
        cycle.current.wait = 5.2 + Math.random() * 5.5;
        mesh.position.set(-4.6, 1.7 + Math.random() * 1.3, 0);
        mesh.rotation.z = -0.4;
      }
      return;
    }

    cycle.current.life -= delta;
    mesh.visible = true;
    mesh.position.x += delta * 7.1;
    mesh.position.y -= delta * 2.4;
    material.opacity = Math.max(0, cycle.current.life * 0.85);
  });

  return (
    <mesh ref={ref} visible={false}>
      <planeGeometry args={[1.55, 0.016]} />
      <meshBasicMaterial color="#E8E5F4" transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

function ClickBurst() {
  const starRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const burst = useRef({ life: 0 });

  useEffect(() => {
    function onPulse(event: Event) {
      const detail = (event as CustomEvent<StarlightDetail>).detail;
      if (!detail) return;
      burst.current.life = 1;
      if (starRef.current) {
        starRef.current.position.set(detail.x * 3.6, detail.y * 2.1, 0.2);
        starRef.current.rotation.z = -0.35 - Math.random() * 0.25;
        starRef.current.visible = true;
      }
      if (ringRef.current) {
        ringRef.current.position.set(detail.x * 3.6, detail.y * 2.1, 0.1);
        ringRef.current.scale.setScalar(0.2);
        ringRef.current.visible = true;
      }
    }

    window.addEventListener(STARLIGHT_EVENT, onPulse);
    return () => window.removeEventListener(STARLIGHT_EVENT, onPulse);
  }, []);

  useFrame((_, delta) => {
    if (burst.current.life <= 0) return;
    burst.current.life -= delta * 1.15;
    const star = starRef.current;
    const ring = ringRef.current;
    if (star) {
      const material = star.material as THREE.MeshBasicMaterial;
      star.position.x += delta * 5.4;
      star.position.y -= delta * 1.8;
      material.opacity = Math.max(0, burst.current.life * 0.9);
      if (burst.current.life <= 0) star.visible = false;
    }
    if (ring) {
      const material = ring.material as THREE.MeshBasicMaterial;
      ring.scale.setScalar(0.2 + (1 - Math.max(0, burst.current.life)) * 2.4);
      material.opacity = Math.max(0, burst.current.life * 0.45);
      if (burst.current.life <= 0) ring.visible = false;
    }
  });

  return (
    <>
      <mesh ref={starRef} visible={false}>
        <planeGeometry args={[1.7, 0.018]} />
        <meshBasicMaterial color="#F4E7C8" transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={ringRef} visible={false}>
        <ringGeometry args={[0.42, 0.48, 48]} />
        <meshBasicMaterial color="#EACB9A" transparent opacity={0} depthWrite={false} />
      </mesh>
    </>
  );
}

export function StarfieldScene({ mobile = false }: { mobile?: boolean }) {
  const stars = mobile ? 140 : 380;
  const dust = mobile ? 22 : 64;

  return (
    <Canvas
      className="absolute inset-0"
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 6], fov: 52 }}
      dpr={[1, mobile ? 1.2 : 1.55]}
      style={{ background: "transparent" }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <CameraParallax />
      <StarLayer
        count={stars}
        size={mobile ? 0.026 : 0.032}
        color="#E8E5F4"
        drift={1}
        attract={0.28}
      />
      <StarLayer
        count={Math.round(stars * 0.32)}
        size={mobile ? 0.018 : 0.022}
        color="#B995F5"
        drift={1.35}
        attract={0.4}
      />
      <CosmicDust count={dust} />
      {mobile ? null : <ShootingStar />}
      <ClickBurst />
    </Canvas>
  );
}
