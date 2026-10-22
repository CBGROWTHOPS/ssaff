"use client";

import { Player } from "@remotion/player";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { VERTICALS, BRAND_COUNT } from "./vertical-data";

const CORAL = "#F0594B";
const display = "var(--font-space-grotesk), sans-serif";
const ui = "var(--font-inter), sans-serif";

const FPS = 30;
const PER = 54; // frames per vertical
const OUTRO = 90;
export const SHOWREEL_FRAMES = VERTICALS.length * PER + OUTRO;

function Backdrop() {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const ox = width * (0.5 + 0.28 * Math.sin(frame / 70));
  const oy = height * (0.5 + 0.22 * Math.cos(frame / 55));
  return (
    <AbsoluteFill style={{ background: "#08080A", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: ox - width * 0.35,
          top: oy - width * 0.35,
          width: width * 0.7,
          height: width * 0.7,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(240,89,75,0.32) 0%, rgba(240,89,75,0.08) 38%, rgba(8,8,10,0) 70%)`,
          filter: "blur(10px)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: `${width / 24}px ${width / 24}px`,
          backgroundPosition: `${-(frame * 0.6) % (width / 24)}px 0px`,
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
    </AbsoluteFill>
  );
}

function VerticalCard({ index }: { index: number }) {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const v = VERTICALS[index];
  const enter = spring({ frame, fps, config: { damping: 14, mass: 0.7 } });
  const exit = interpolate(frame, [PER - 10, PER], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y = interpolate(enter, [0, 1], [width * 0.04, 0]) - exit * width * 0.03;
  const opacity = Math.min(enter, 1 - exit);
  const sweep = interpolate(frame, [6, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity }}>
      <div style={{ transform: `translateY(${y}px)`, textAlign: "center", width: "86%" }}>
        <div
          style={{
            fontFamily: ui,
            fontSize: width * 0.0125,
            letterSpacing: "0.3em",
            color: CORAL,
            fontWeight: 600,
            marginBottom: width * 0.012,
          }}
        >
          {String(index + 1).padStart(2, "0")} / {String(VERTICALS.length).padStart(2, "0")}
        </div>
        <div
          style={{
            fontFamily: display,
            fontWeight: 600,
            fontSize: width * 0.072,
            lineHeight: 1,
            letterSpacing: "-0.035em",
            color: "#FFFFFF",
          }}
        >
          {v.name}
        </div>
        <div
          style={{
            height: Math.max(3, width * 0.0025),
            width: `${sweep * 34}%`,
            margin: `${width * 0.018}px auto 0`,
            background: CORAL,
            borderRadius: 4,
          }}
        />
        <div
          style={{
            marginTop: width * 0.018,
            fontFamily: ui,
            fontSize: width * 0.0145,
            color: "rgba(255,255,255,0.62)",
            letterSpacing: "0.04em",
          }}
        >
          {v.brands.slice(0, 5).join("  ·  ")}
          {v.brands.length > 5 ? `  ·  +${v.brands.length - 5}` : ""}
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Outro() {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12 } });
  const count = Math.round(interpolate(frame, [0, 40], [0, BRAND_COUNT], { extrapolateRight: "clamp" }));
  const fade = interpolate(frame, [OUTRO - 14, OUTRO], [1, 0], { extrapolateLeft: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: fade }}>
      <div style={{ textAlign: "center", transform: `scale(${0.9 + 0.1 * s})` }}>
        <div
          style={{
            fontFamily: display,
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: width * 0.11,
            letterSpacing: "-0.04em",
            color: "#FFFFFF",
            lineHeight: 1,
          }}
        >
          SSAFF
        </div>
        <div
          style={{
            marginTop: width * 0.02,
            fontFamily: display,
            fontSize: width * 0.028,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          <span style={{ color: CORAL, fontWeight: 600 }}>{count}</span> brands ·{" "}
          <span style={{ color: CORAL, fontWeight: 600 }}>{VERTICALS.length}</span> verticals · one operator
        </div>
      </div>
    </AbsoluteFill>
  );
}

export function ShowreelComposition() {
  return (
    <AbsoluteFill>
      <Backdrop />
      {VERTICALS.map((_, i) => (
        <Sequence key={i} from={i * PER} durationInFrames={PER}>
          <VerticalCard index={i} />
        </Sequence>
      ))}
      <Sequence from={VERTICALS.length * PER} durationInFrames={OUTRO}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
}

export default function Showreel() {
  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "16 / 7",
        borderRadius: "clamp(16px, 2vw, 28px)",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 40px 120px rgba(240,89,75,0.12)",
      }}
    >
      <Player
        component={ShowreelComposition}
        durationInFrames={SHOWREEL_FRAMES}
        fps={FPS}
        compositionWidth={1920}
        compositionHeight={840}
        style={{ width: "100%", height: "100%" }}
        autoPlay
        loop
        controls={false}
        clickToPlay={false}
        initiallyMuted
        acknowledgeRemotionLicense
      />
    </div>
  );
}
