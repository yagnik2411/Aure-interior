"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

// Nested rectangular frames — an abstract architectural cross-section
function ArchitecturalFrames({
  mouse,
  reducedMotion,
  dark,
}: {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  dark: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  // Frame palette adapts to the active theme so every frame reads clearly.
  const warmWhite = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E8E6E0",
        roughness: 0.85,
        metalness: 0.02,
      }),
    []
  );
  const terracotta = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: dark ? "#DA6A3E" : "#C8552B",
        roughness: 0.75,
        metalness: 0.0,
      }),
    [dark]
  );
  // Innermost "contrast" frame: near-black on light; warm grey on dark, since
  // pure near-black would disappear against the dark background.
  const nearBlack = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: dark ? "#8F887F" : "#14110F",
        roughness: 0.9,
        metalness: 0.0,
      }),
    [dark]
  );

  const frames = useMemo(
    () => [
      { scaleW: 1.0, scaleH: 1.5, z: -0.7, mat: warmWhite },
      { scaleW: 0.8, scaleH: 1.22, z: -0.35, mat: warmWhite },
      { scaleW: 0.6, scaleH: 0.94, z: 0.0, mat: terracotta },
      { scaleW: 0.42, scaleH: 0.68, z: 0.35, mat: warmWhite },
      { scaleW: 0.24, scaleH: 0.42, z: 0.7, mat: nearBlack },
    ],
    [warmWhite, terracotta, nearBlack]
  );

  useFrame((_, delta) => {
    const g = groupRef.current;
    if (!g) return;
    // Smooth, always-on idle rotation. This runs even under reduced-motion:
    // the object is purely decorative and the motion is slow & non-jarring,
    // and the design calls for a living hero. Clamp delta so a tab regaining
    // focus after a stall doesn't produce a sudden jump.
    const dt = Math.min(delta, 0.05);
    g.rotation.y += dt * 0.15;
    if (!reducedMotion) {
      // Cursor parallax — the only motion gated by reduced-motion preference.
      g.rotation.x += (mouse.current.y * 0.18 - g.rotation.x) * 0.04;
      g.rotation.z += (-mouse.current.x * 0.06 - g.rotation.z) * 0.04;
    } else {
      // Ease any residual tilt back to neutral.
      g.rotation.x += (0 - g.rotation.x) * 0.04;
      g.rotation.z += (0 - g.rotation.z) * 0.04;
    }
  });

  const T = 0.055; // bar thickness

  return (
    <group ref={groupRef}>
      {/* Gentle float, always on — keeps the hero alive on every device. */}
      <Float speed={0.7} rotationIntensity={0.08} floatIntensity={0.18}>
        {frames.map(({ scaleW, scaleH, z, mat }, i) => {
          const W = scaleW;
          const H = scaleH;
          return (
            <group key={i} position={[0, 0, z]}>
              {/* Top */}
              <mesh material={mat} position={[0, H / 2 - T / 2, 0]}>
                <boxGeometry args={[W, T, T]} />
              </mesh>
              {/* Bottom */}
              <mesh material={mat} position={[0, -(H / 2 - T / 2), 0]}>
                <boxGeometry args={[W, T, T]} />
              </mesh>
              {/* Left */}
              <mesh material={mat} position={[-(W / 2 - T / 2), 0, 0]}>
                <boxGeometry args={[T, H, T]} />
              </mesh>
              {/* Right */}
              <mesh material={mat} position={[W / 2 - T / 2, 0, 0]}>
                <boxGeometry args={[T, H, T]} />
              </mesh>
            </group>
          );
        })}
      </Float>

      <ContactShadows
        position={[0, -1.05, 0]}
        opacity={0.14}
        scale={5}
        blur={2.8}
        far={2}
        color="#14110F"
      />
    </group>
  );
}

export default function Hero3D() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [dark, setDark] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  // Track the EFFECTIVE theme so the 3D palette flips with the rest of the page,
  // whether the theme comes from the OS setting or the manual toggle.
  useEffect(() => {
    const getEffectiveDark = () => {
      const attr = document.documentElement.getAttribute("data-theme");
      if (attr === "dark") return true;
      if (attr === "light") return false;
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    };
    const update = () => setDark(getEffectiveDark());
    update();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", update);
    window.addEventListener("themechange", update);
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("themechange", update);
    };
  }, []);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion]);

  return (
    <div ref={canvasRef} className="w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 3.8], fov: 48 }}
        frameloop={visible ? "always" : "demand"}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        {/* Self-contained studio lights — no CDN dependency */}
        <ambientLight intensity={0.7} color="#FEF6F0" />
        <directionalLight position={[4, 6, 3]} intensity={1.6} castShadow />
        <directionalLight position={[-3, 3, -2]} intensity={0.45} />
        <pointLight position={[0, 4, 1]} intensity={0.9} distance={10} />
        <directionalLight
          position={[-2, 1, 2]}
          intensity={0.3}
          color="#C8552B"
        />
        <ArchitecturalFrames
          mouse={mouseRef}
          reducedMotion={reducedMotion}
          dark={dark}
        />
      </Canvas>
    </div>
  );
}
