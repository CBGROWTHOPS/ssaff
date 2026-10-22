"use client";

import { useMemo, useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { VERTICALS } from "./vertical-data";

const CORAL = "#F0594B";

type Node = { x: number; y: number; r: number; cluster: number; phase: number };

/** Deterministic pseudo-random (same layout every load, no hydration mismatch). */
function rand(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function buildNodes(): Node[] {
  const nodes: Node[] = [];
  const clusters = VERTICALS.length;
  VERTICALS.forEach((v, c) => {
    const base = (c / clusters) * Math.PI * 2 - Math.PI / 2;
    for (let k = 0; k < v.count; k++) {
      const s = c * 100 + k;
      const ang = base + (rand(s) - 0.5) * 0.9;
      const dist = 230 + rand(s + 7) * 170;
      nodes.push({
        x: Math.cos(ang) * dist,
        y: Math.sin(ang) * dist,
        r: 3 + rand(s + 3) * 4.5,
        cluster: c,
        phase: rand(s + 11) * Math.PI * 2,
      });
    }
  });
  return nodes;
}

export default function HeroField({ progress }: { progress: MotionValue<number> }) {
  const nodes = useMemo(buildNodes, []);
  const spin = useMotionValue(0);
  const t = useRef(0);
  useAnimationFrame((_, delta) => {
    t.current += delta / 1000;
    spin.set(t.current * 2.2); // degrees per second
  });

  const scale = useTransform(progress, [0, 0.5, 1], [0.95, 1.35, 1.9]);
  const scrollRot = useTransform(progress, [0, 1], [0, 70]);
  const rotate = useTransform([spin, scrollRot], ([a, b]: number[]) => a + b);
  const fieldOpacity = useTransform(progress, [0, 0.85, 1], [1, 0.85, 0.55]);
  const glow = useTransform(progress, [0, 0.5, 1], [0.35, 0.5, 0.65]);

  // cluster hubs (where each vertical sits)
  const hubs = VERTICALS.map((_, c) => {
    const a = (c / VERTICALS.length) * Math.PI * 2 - Math.PI / 2;
    return { x: Math.cos(a) * 300, y: Math.sin(a) * 300 };
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#07070A" }}>
      {/* drifting ember gradients */}
      <motion.div
        aria-hidden
        animate={{ x: ["-6%", "5%", "-6%"], y: ["-4%", "6%", "-4%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          inset: "-20%",
          background:
            "radial-gradient(40% 35% at 30% 35%, rgba(240,89,75,0.22), rgba(7,7,10,0) 70%), radial-gradient(35% 30% at 72% 65%, rgba(255,140,90,0.14), rgba(7,7,10,0) 70%), radial-gradient(30% 30% at 55% 20%, rgba(120,40,160,0.12), rgba(7,7,10,0) 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* perspective grid floor */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: "-50%",
          right: "-50%",
          bottom: "-10%",
          height: "60%",
          transform: "perspective(600px) rotateX(62deg)",
          transformOrigin: "50% 100%",
          backgroundImage:
            "linear-gradient(rgba(240,89,75,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(240,89,75,0.16) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "linear-gradient(to top, black 10%, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to top, black 10%, transparent 85%)",
          opacity: 0.6,
        }}
      />

      {/* network constellation */}
      <motion.div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "min(1100px, 150vw)",
          aspectRatio: "1 / 1",
          x: "-50%",
          y: "-50%",
          scale,
          opacity: fieldOpacity,
        }}
      >
        <motion.svg viewBox="-550 -550 1100 1100" style={{ width: "100%", height: "100%", rotate, overflow: "visible" }}>
          <defs>
            <radialGradient id="core" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(120)">
              <stop offset="0" stopColor="#FFD6C9" />
              <stop offset="0.25" stopColor={CORAL} />
              <stop offset="1" stopColor={CORAL} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="halo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(520)">
              <stop offset="0" stopColor={CORAL} stopOpacity="0.22" />
              <stop offset="1" stopColor={CORAL} stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle r="520" fill="url(#halo)" />
          {[180, 300, 420].map((r) => (
            <circle key={r} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 10" />
          ))}

          {/* core -> hubs */}
          {hubs.map((h, i) => (
            <line key={`h${i}`} x1={0} y1={0} x2={h.x} y2={h.y} stroke="rgba(240,89,75,0.35)" strokeWidth={1.2} />
          ))}
          {/* hubs -> nodes */}
          {nodes.map((n, i) => (
            <line
              key={`l${i}`}
              x1={hubs[n.cluster].x}
              y1={hubs[n.cluster].y}
              x2={n.x}
              y2={n.y}
              stroke="rgba(255,255,255,0.10)"
              strokeWidth={0.8}
            />
          ))}
          {/* nodes */}
          {nodes.map((n, i) => (
            <g key={`n${i}`}>
              <circle cx={n.x} cy={n.y} r={n.r * 3} fill={CORAL} opacity={0.08} />
              <circle cx={n.x} cy={n.y} r={n.r} fill={i % 4 === 0 ? CORAL : "rgba(255,255,255,0.85)"} />
            </g>
          ))}
          {/* hubs */}
          {hubs.map((h, i) => (
            <g key={`hub${i}`}>
              <circle cx={h.x} cy={h.y} r={16} fill="rgba(240,89,75,0.18)" />
              <circle cx={h.x} cy={h.y} r={7} fill={CORAL} />
            </g>
          ))}
          {/* core */}
          <motion.circle r="120" fill="url(#core)" style={{ opacity: glow }} />
        </motion.svg>
      </motion.div>

      {/* film grain + vignette for depth */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, rgba(7,7,10,0) 35%, rgba(7,7,10,0.85) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.07,
          mixBlendMode: "overlay",
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          pointerEvents: "none",
        }}
      />
      {/* dim center so the headline stays readable */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse 60% 35% at 50% 50%, rgba(7,7,10,0.55), rgba(7,7,10,0) 70%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
