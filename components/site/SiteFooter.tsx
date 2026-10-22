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

const SOCIALS = [
  {
    href: "https://www.facebook.com/ssaff",
    label: "Facebook",
    path: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z",
  },
  {
    href: "https://www.instagram.com/ssaff.co/",
    label: "Instagram",
    path: "M12 7.4a4.6 4.6 0 100 9.2 4.6 4.6 0 000-9.2zm0 7.6a3 3 0 110-6 3 3 0 010 6zm4.8-8.9a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2zM12 3.6c-2.3 0-2.6 0-3.5.1-3.1.1-4.6 1.6-4.7 4.7-.1.9-.1 1.2-.1 3.6s0 2.6.1 3.5c.1 3.1 1.6 4.6 4.7 4.7.9.1 1.2.1 3.5.1s2.6 0 3.5-.1c3.1-.1 4.6-1.6 4.7-4.7.1-.9.1-1.2.1-3.5s0-2.7-.1-3.6c-.1-3.1-1.6-4.6-4.7-4.7-.9-.1-1.2-.1-3.5-.1zm0 1.5c2.2 0 2.5 0 3.4.1 2.2.1 3.2 1.1 3.3 3.3.1.9.1 1.1.1 3.4s0 2.5-.1 3.4c-.1 2.2-1.1 3.2-3.3 3.3-.9.1-1.1.1-3.4.1s-2.5 0-3.4-.1c-2.2-.1-3.2-1.1-3.3-3.3-.1-.9-.1-1.1-.1-3.4s0-2.5.1-3.4c.1-2.2 1.1-3.2 3.3-3.3.9-.1 1.2-.1 3.4-.1z",
  },
  {
    href: "https://www.linkedin.com/company/ssaff",
    label: "LinkedIn",
    path: "M6.9 8.8H3.8V20h3.1V8.8zM5.4 3.5a1.8 1.8 0 100 3.6 1.8 1.8 0 000-3.6zM20.2 13.6c0-3-.6-5.1-4.1-5.1-1.7 0-2.8.9-3.2 1.8h-.1V8.8H9.9V20H13v-5.5c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V20h3.1v-6.4z",
  },
  {
    href: "https://x.com/ssaff",
    label: "X",
    path: "M17.3 3.5h2.9l-6.4 7.3 7.5 9.9h-5.9l-4.6-6-5.3 6H2.6l6.8-7.8-7.2-9.4h6l4.2 5.5 4.9-5.5zm-1 15.5h1.6L7.7 5.1H6l10.3 13.9z",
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
            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`SSAFF on ${s.label}`}
                  className="ssaff-social"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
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
      <style>{`
        .ssaff-social {
          width: 40px; height: 40px; border-radius: 999px;
          display: inline-flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.72); border: 1px solid rgba(255,255,255,0.16);
          transition: color 200ms ease, border-color 200ms ease, background 200ms ease;
        }
        .ssaff-social:hover { color: #08080A; background: ${CORAL}; border-color: ${CORAL}; }
      `}</style>
    </footer>
  );
}
