"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const CORAL = "#F0594B";
const display = "var(--font-space-grotesk), sans-serif";
const ui = "var(--font-inter), sans-serif";

export const NAV_LINKS = [
  { href: "/#what-we-run", label: "What we run" },
  { href: "/properties", label: "Properties" },
  { href: "/partners", label: "Partners" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteNav() {
  const path = usePathname();
  const home = path === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const solid = !home || scrolled || open;

  return (
    <header
      style={{
        position: home ? "fixed" : "sticky",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        paddingTop: "env(safe-area-inset-top, 0px)",
        background: solid ? "rgba(8,8,10,0.72)" : "rgba(8,8,10,0)",
        backdropFilter: solid ? "saturate(140%) blur(16px)" : "none",
        WebkitBackdropFilter: solid ? "saturate(140%) blur(16px)" : "none",
        borderBottom: `1px solid ${solid ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0)"}`,
        transition: "background 300ms ease, border-color 300ms ease, backdrop-filter 300ms ease",
      }}
    >
      <nav
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          height: 72,
          padding: "0 clamp(20px, 4vw, 48px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <Link
          href="/"
          aria-label="SSAFF home"
          style={{
            fontFamily: display,
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: 26,
            letterSpacing: "-0.04em",
            color: "#FFFFFF",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ width: 9, height: 9, borderRadius: 99, background: CORAL, boxShadow: `0 0 14px ${CORAL}` }} />
          SSAFF
        </Link>

        <div className="ssaff-nav-links" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {NAV_LINKS.map((l) => {
            const active = l.href !== "/#what-we-run" && path.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  fontFamily: ui,
                  fontSize: 14,
                  fontWeight: 500,
                  color: active ? "#FFFFFF" : "rgba(255,255,255,0.66)",
                  textDecoration: "none",
                  position: "relative",
                }}
              >
                {l.label}
                {active && (
                  <span style={{ position: "absolute", left: 0, right: 0, bottom: -8, height: 2, background: CORAL, borderRadius: 2 }} />
                )}
              </Link>
            );
          })}
          <Link
            href="/partners"
            style={{
              fontFamily: ui,
              fontSize: 14,
              fontWeight: 600,
              color: "#08080A",
              background: CORAL,
              padding: "10px 18px",
              borderRadius: 999,
              textDecoration: "none",
            }}
          >
            Partner with us
          </Link>
        </div>

        <button
          className="ssaff-nav-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          style={{
            display: "none",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.18)",
            borderRadius: 12,
            width: 44,
            height: 44,
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden>
            <motion.path d="M1 2h16" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" animate={{ d: open ? "M3 1l12 12" : "M1 2h16" }} />
            <motion.path d="M1 12h16" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" animate={{ d: open ? "M3 13L15 1" : "M1 12h16" }} />
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
            style={{ overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div style={{ padding: "16px clamp(20px, 4vw, 48px) 28px", display: "flex", flexDirection: "column", gap: 4 }}>
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{
                    fontFamily: display,
                    fontSize: 28,
                    fontWeight: 500,
                    letterSpacing: "-0.02em",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    padding: "10px 0",
                  }}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/partners"
                onClick={() => setOpen(false)}
                style={{
                  marginTop: 16,
                  textAlign: "center",
                  fontFamily: ui,
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#08080A",
                  background: CORAL,
                  padding: "14px 20px",
                  borderRadius: 999,
                  textDecoration: "none",
                }}
              >
                Partner with us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .ssaff-nav-links { display: none !important; }
          .ssaff-nav-burger { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
