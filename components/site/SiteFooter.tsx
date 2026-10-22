import Link from "next/link";
import { VERTICALS } from "@/components/home/vertical-data";

const CORAL = "#F0594B";
const display = "var(--font-space-grotesk), sans-serif";
const ui = "var(--font-inter), sans-serif";
const MUTED = "rgba(255,255,255,0.56)";
const FAINT = "rgba(255,255,255,0.34)";

const COLS = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/partners", label: "Partners" },
      { href: "/properties", label: "Properties" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Verticals",
    links: VERTICALS.map((v) => ({ href: "/#what-we-run", label: v.name })),
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

const colTitle = {
  fontFamily: ui,
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.24em",
  textTransform: "uppercase" as const,
  color: FAINT,
  margin: "0 0 18px",
};

export default function SiteFooter() {
  return (
    <footer
      style={{
        width: "100%",
        background: "#050507",
        color: "#FFFFFF",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: "50%",
          bottom: "-40%",
          width: "120vw",
          height: "80%",
          transform: "translateX(-50%)",
          background: "radial-gradient(ellipse at center, rgba(240,89,75,0.14), rgba(5,5,7,0) 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", maxWidth: 1320, margin: "0 auto", padding: "clamp(64px, 10vh, 112px) clamp(20px, 4vw, 48px) 32px" }}>
        {/* CTA band */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 32,
            paddingBottom: "clamp(48px, 8vh, 80px)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: display,
              fontWeight: 600,
              fontSize: "clamp(36px, 5.4vw, 76px)",
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              maxWidth: 760,
            }}
          >
            Let&apos;s build the next one <span style={{ color: CORAL }}>together.</span>
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link
              href="/partners"
              style={{ fontFamily: ui, fontSize: 14, fontWeight: 600, color: "#08080A", background: CORAL, padding: "16px 26px", borderRadius: 999, textDecoration: "none" }}
            >
              Partner with us
            </Link>
            <Link
              href="/contact"
              style={{ fontFamily: ui, fontSize: 14, fontWeight: 600, color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.22)", padding: "16px 26px", borderRadius: 999, textDecoration: "none" }}
            >
              Get in touch
            </Link>
          </div>
        </div>

        {/* columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
            gap: "40px clamp(24px, 4vw, 64px)",
            padding: "clamp(48px, 8vh, 72px) 0",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
            <span style={{ fontFamily: display, fontStyle: "italic", fontSize: 30, letterSpacing: "-0.04em", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 9, height: 9, borderRadius: 99, background: CORAL, boxShadow: `0 0 14px ${CORAL}` }} />
              SSAFF
            </span>
            <p style={{ margin: 0, fontFamily: ui, fontSize: 14, lineHeight: 1.6, color: MUTED, maxWidth: 300 }}>
              A media company operating brands across publishing, advertising, software, lead generation,
              commerce and the creator economy.
            </p>
            <p style={{ margin: 0, fontFamily: ui, fontSize: 13, color: FAINT }}>Miami Beach, Florida</p>
          </div>
          {COLS.map((c) => (
            <div key={c.title} style={{ minWidth: 0 }}>
              <p style={colTitle}>{c.title}</p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} style={{ fontFamily: ui, fontSize: 14, color: "rgba(255,255,255,0.78)", textDecoration: "none" }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* oversized wordmark */}
        <div
          aria-hidden
          style={{
            fontFamily: display,
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: "clamp(96px, 24vw, 360px)",
            lineHeight: 0.8,
            letterSpacing: "-0.06em",
            color: "transparent",
            WebkitTextStroke: "1px rgba(255,255,255,0.10)",
            textAlign: "center",
            userSelect: "none",
            margin: "0 0 28px",
          }}
        >
          SSAFF
        </div>

        {/* bottom bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 12,
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.08)",
            fontFamily: ui,
            fontSize: 12,
            color: FAINT,
          }}
        >
          <span>© {new Date().getFullYear()} SSAFF LLC. All rights reserved.</span>
          <span>
            <Link href="/contact" style={{ color: FAINT, textDecoration: "none" }}>
              Contact us
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
