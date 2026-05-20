import { useState, useEffect } from "react";
import C from "../constants/theme";
import Icon from "./Icon";

const NAV_ITEMS = ["Home", "About", "Projects", "Skills", "Contact"];

const Nav = ({ page, setPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (p) => { setPage(p); setMobileOpen(false); window.scrollTo(0, 0); };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "all 0.3s ease",
      background: scrolled ? "rgba(8,11,16,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.border}` : "1px solid transparent",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        {/* Logo */}
        <div onClick={() => go("Home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: `linear-gradient(135deg, ${C.blueDim}, ${C.blue})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: `0 0 16px rgba(56,139,253,0.4)`,
          }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 14, color: "#fff" }}>PA</span>
          </div>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 18, color: C.white, letterSpacing: "-0.01em" }}>PrimeAxis</span>
        </div>

        {/* Desktop nav */}
        <div className="hide-mobile" style={{ display: "flex", gap: 36 }}>
          {NAV_ITEMS.map(n => (
            <span key={n} className={`nav-link${page === n ? " active" : ""}`} onClick={() => go(n)}>{n}</span>
          ))}
        </div>

        {/* CTA */}
        <div className="hide-mobile">
          <button className="btn-primary btn-sm" onClick={() => go("Contact")}>
            Get In Touch <Icon name="arrow" size={13} />
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="show-mobile" onClick={() => setMobileOpen(!mobileOpen)} style={{ background: "none", border: "none", cursor: "pointer", color: C.text }}>
          <Icon name={mobileOpen ? "close" : "menu"} size={22} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background: "rgba(8,11,16,0.98)", backdropFilter: "blur(20px)", borderTop: `1px solid ${C.border}`, padding: "24px" }}>
          {NAV_ITEMS.map(n => (
            <div key={n} onClick={() => go(n)} style={{
              fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: 18, color: page === n ? C.blue : C.text,
              padding: "14px 0", borderBottom: `1px solid ${C.border}`, cursor: "pointer",
            }}>{n}</div>
          ))}
        </div>
      )}
    </nav>
  );
};

// ─── FOOTER ──────────────────────────────────────────────────────────────────

export default Nav;