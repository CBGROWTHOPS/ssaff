"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { VERTICALS, STATS } from "./vertical-data";

const Showreel = dynamic(() => import("./Showreel"), { ssr: false });

const CORAL = "#F0594B";
const DARK = "#08080A";
const WHITE = "#FFFFFF";
const MUTED = "rgba(255,255,255,0.58)";
const FAINT = "rgba(255,255,255,0.32)";
const display = "var(--font-space-grotesk), sans-serif";
const ui = "var(--font-inter), sans-serif";
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        fontFamily: ui,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.28em",
        textTransform: "uppercase",
        color: CORAL,
      }}
    >
      {children}
    </span>
  );
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 1400);
      setN(Math.round(easeOut(p) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function Verticals() {
  return (
    <section
      style={{
        background: DARK,
        color: WHITE,
        padding: "clamp(96px, 14vh, 180px) clamp(20px, 6vw, 96px) clamp(80px, 12vh, 140px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* soft coral glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "-20vh",
          left: "50%",
          width: "90vw",
          height: "70vh",
          transform: "translateX(-50%)",
          background: "radial-gradient(ellipse at center, rgba(240,89,75,0.16), rgba(8,8,10,0) 65%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1240, margin: "0 auto", position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: easeOut }}
          style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: "clamp(40px, 6vh, 72px)" }}
        >
          <Eyebrow>What we run</Eyebrow>
          <h2
            style={{
              fontFamily: display,
              fontWeight: 600,
              fontSize: "clamp(40px, 7vw, 104px)",
              lineHeight: 0.95,
              letterSpacing: "-0.045em",
              margin: 0,
              maxWidth: 1000,
            }}
          >
            Six verticals.
            <br />
            <span style={{ color: FAINT }}>One operating system.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: easeOut }}
        >
          <Showreel />
        </motion.div>

        {/* stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 1,
            marginTop: "clamp(48px, 8vh, 96px)",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 20,
            overflow: "hidden",
          }}
        >
          {STATS.map((s) => (
            <div key={s.label} style={{ background: DARK, padding: "clamp(24px, 4vw, 40px)" }}>
              <div
                style={{
                  fontFamily: display,
                  fontWeight: 600,
                  fontSize: "clamp(44px, 6vw, 84px)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: ui,
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: MUTED,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* vertical cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
            gap: "clamp(14px, 1.6vw, 22px)",
            marginTop: "clamp(48px, 8vh, 96px)",
          }}
        >
          {VERTICALS.map((v, i) => (
            <motion.article
              key={v.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: easeOut }}
              whileHover={{ y: -6 }}
              style={{
                position: "relative",
                padding: "clamp(26px, 3vw, 38px)",
                borderRadius: 22,
                background: "linear-gradient(160deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015))",
                border: "1px solid rgba(255,255,255,0.09)",
                display: "flex",
                flexDirection: "column",
                gap: 18,
                minHeight: 300,
                overflow: "hidden",
              }}
            >
              <span
                aria-hidden
                style={{
                  position: "absolute",
                  right: -6,
                  top: -28,
                  fontFamily: display,
                  fontWeight: 700,
                  fontSize: 160,
                  letterSpacing: "-0.06em",
                  color: "rgba(255,255,255,0.035)",
                  lineHeight: 1,
                  pointerEvents: "none",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 10, height: 10, borderRadius: 999, background: CORAL, boxShadow: `0 0 18px ${CORAL}` }} />
                <span style={{ fontFamily: ui, fontSize: 11, fontWeight: 600, letterSpacing: "0.24em", color: FAINT }}>
                  {String(i + 1).padStart(2, "0")} · {v.brands.length} {v.brands.length === 1 ? "BRAND" : "BRANDS"}
                </span>
              </div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: display,
                  fontWeight: 600,
                  fontSize: "clamp(28px, 2.6vw, 38px)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}
              >
                {v.name}
              </h3>
              <p style={{ margin: 0, fontFamily: ui, fontSize: 15, lineHeight: 1.6, color: MUTED, maxWidth: 440 }}>{v.line}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: "auto" }}>
                {v.brands.map((b) => (
                  <span
                    key={b}
                    style={{
                      fontFamily: ui,
                      fontSize: 12,
                      fontWeight: 500,
                      padding: "6px 12px",
                      borderRadius: 999,
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "rgba(255,255,255,0.78)",
                      background: "rgba(255,255,255,0.03)",
                    }}
                  >
                    {b}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: "clamp(48px, 7vh, 80px)", justifyContent: "center" }}
        >
          <Link
            href="/partners"
            style={{
              fontFamily: ui,
              fontSize: 14,
              fontWeight: 600,
              color: DARK,
              background: CORAL,
              padding: "16px 28px",
              borderRadius: 999,
              textDecoration: "none",
            }}
          >
            Partner with us
          </Link>
          <Link
            href="/properties"
            style={{
              fontFamily: ui,
              fontSize: 14,
              fontWeight: 600,
              color: WHITE,
              border: "1px solid rgba(255,255,255,0.22)",
              padding: "16px 28px",
              borderRadius: 999,
              textDecoration: "none",
            }}
          >
            See all properties
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
