import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ──────────────────────────────────────────────────────────
const C = {
  bg: "#080b10",
  bgCard: "#0d1117",
  bgGlass: "rgba(13,17,23,0.72)",
  border: "rgba(56,139,253,0.13)",
  borderHover: "rgba(56,139,253,0.38)",
  blue: "#388bfd",
  blueDim: "#1f6feb",
  blueFaint: "rgba(56,139,253,0.08)",
  blueGlow: "rgba(56,139,253,0.22)",
  text: "#e6edf3",
  textMid: "#8b949e",
  textDim: "#484f58",
  white: "#ffffff",
};

// ─── GLOBAL STYLES ───────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');
    
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    
    html { scroll-behavior: smooth; }

    body {
      background: ${C.bg};
      color: ${C.text};
      font-family: 'DM Sans', sans-serif;
      font-size: 16px;
      line-height: 1.6;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: ${C.bg}; }
    ::-webkit-scrollbar-thumb { background: ${C.blueDim}; border-radius: 2px; }

    ::selection { background: rgba(56,139,253,0.28); color: #fff; }

    .font-display { font-family: 'Syne', sans-serif; }
    .font-mono { font-family: 'DM Mono', monospace; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes pulse-glow {
      0%, 100% { box-shadow: 0 0 20px rgba(56,139,253,0.18); }
      50%       { box-shadow: 0 0 40px rgba(56,139,253,0.36); }
    }
    @keyframes scanline {
      0%   { transform: translateY(-100%); }
      100% { transform: translateY(100vh); }
    }
    @keyframes grid-drift {
      0%   { background-position: 0 0; }
      100% { background-position: 40px 40px; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50%       { transform: translateY(-12px); }
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0; }
    }
    @keyframes orbit {
      from { transform: rotate(0deg) translateX(110px) rotate(0deg); }
      to   { transform: rotate(360deg) translateX(110px) rotate(-360deg); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes draw {
      from { stroke-dashoffset: 600; }
      to   { stroke-dashoffset: 0; }
    }

    .animate-fadeUp   { animation: fadeUp 0.7s ease forwards; }
    .animate-fadeIn   { animation: fadeIn 0.6s ease forwards; }
    .animate-float    { animation: float 6s ease-in-out infinite; }
    .animate-glow     { animation: pulse-glow 3s ease-in-out infinite; }

    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.2s; }
    .delay-3 { animation-delay: 0.3s; }
    .delay-4 { animation-delay: 0.4s; }
    .delay-5 { animation-delay: 0.5s; }
    .delay-6 { animation-delay: 0.6s; }
    .delay-7 { animation-delay: 0.8s; }

    .opacity-0 { opacity: 0; }

    .glass {
      background: ${C.bgGlass};
      backdrop-filter: blur(18px) saturate(140%);
      -webkit-backdrop-filter: blur(18px) saturate(140%);
      border: 1px solid ${C.border};
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: ${C.blue};
      color: #fff;
      font-family: 'Syne', sans-serif;
      font-weight: 600;
      font-size: 14px;
      letter-spacing: 0.04em;
      padding: 12px 26px;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      transition: all 0.22s ease;
      text-decoration: none;
      white-space: nowrap;
    }
    .btn-primary:hover {
      background: #4a9eff;
      transform: translateY(-2px);
      box-shadow: 0 8px 30px rgba(56,139,253,0.38);
    }

    .btn-ghost {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      color: ${C.text};
      font-family: 'Syne', sans-serif;
      font-weight: 600;
      font-size: 14px;
      letter-spacing: 0.04em;
      padding: 11px 26px;
      border-radius: 6px;
      border: 1px solid ${C.border};
      cursor: pointer;
      transition: all 0.22s ease;
      text-decoration: none;
      white-space: nowrap;
    }
    .btn-ghost:hover {
      border-color: ${C.blue};
      color: ${C.blue};
      background: ${C.blueFaint};
      transform: translateY(-2px);
    }

    .btn-sm {
      font-size: 12px;
      padding: 8px 16px;
    }

    .section-label {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: ${C.blue};
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
    }
    .section-label::before {
      content: '';
      display: inline-block;
      width: 28px;
      height: 1px;
      background: ${C.blue};
    }

    .card {
      background: ${C.bgCard};
      border: 1px solid ${C.border};
      border-radius: 12px;
      transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
    }
    .card:hover {
      border-color: ${C.borderHover};
      transform: translateY(-4px);
      box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(56,139,253,0.08);
    }

    .divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, ${C.border}, transparent);
      margin: 0;
    }

    /* Grid background */
    .grid-bg {
      background-image:
        linear-gradient(rgba(56,139,253,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(56,139,253,0.04) 1px, transparent 1px);
      background-size: 40px 40px;
      animation: grid-drift 20s linear infinite;
    }

    /* Noise texture overlay */
    .noise::after {
      content: '';
      position: absolute;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
      pointer-events: none;
      opacity: 0.4;
    }

    /* Shimmer text */
    .text-shimmer {
      background: linear-gradient(90deg, ${C.blue} 0%, #7dd3fc 40%, ${C.blue} 60%, #388bfd 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 4s linear infinite;
    }

    .nav-link {
      font-family: 'DM Mono', monospace;
      font-size: 12px;
      letter-spacing: 0.1em;
      color: ${C.textMid};
      text-decoration: none;
      cursor: pointer;
      transition: color 0.2s;
      padding: 4px 0;
      position: relative;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 1px;
      background: ${C.blue};
      transition: width 0.25s;
    }
    .nav-link:hover { color: ${C.white}; }
    .nav-link:hover::after { width: 100%; }
    .nav-link.active { color: ${C.white}; }
    .nav-link.active::after { width: 100%; }

    input, textarea {
      font-family: 'DM Sans', sans-serif;
    }

    @media (max-width: 768px) {
      .hide-mobile { display: none !important; }
    }
    @media (min-width: 769px) {
      .show-mobile { display: none !important; }
    }
  `}</style>
);

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const icons = {
    github: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>,
    external: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    mail: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    twitter: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
    linkedin: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
    download: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    close: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    fork: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M6 9v6"/><path d="M18 9a9 9 0 01-9 9"/></svg>,
    code: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
    cpu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>,
    zap: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    layers: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
    book: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
  };
  return icons[name] || null;
};

// ─── NAV ─────────────────────────────────────────────────────────────────────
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
const Footer = ({ setPage }) => (
  <footer style={{ borderTop: `1px solid ${C.border}`, padding: "48px 24px", marginTop: 0 }}>
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
        <div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 20, color: C.white, marginBottom: 6 }}>PrimeAxis</div>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: C.textDim, letterSpacing: "0.1em" }}>ENGINEERING · SYSTEMS · DOCUMENTATION</div>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {["Home","Projects","Skills","Contact"].map(n => (
            <span key={n} className="nav-link" onClick={() => { setPage(n); window.scrollTo(0,0); }}>{n}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { n: "github", href: "https://github.com" },
            { n: "twitter", href: "https://twitter.com" },
            { n: "linkedin", href: "https://linkedin.com" },
          ].map(({ n, href }) => (
            <a key={n} href={href} target="_blank" rel="noopener noreferrer" style={{
              width: 36, height: 36, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
              border: `1px solid ${C.border}`, color: C.textMid, transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.blue; e.currentTarget.style.color = C.blue; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textMid; }}
            >
              <Icon name={n} size={15} />
            </a>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 32, paddingTop: 24, borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: C.textDim }}>© 2025 PrimeAxis. All rights reserved.</span>
        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: C.textDim }}>Built with precision. Designed for scale.</span>
      </div>
    </div>
  </footer>
);

// ─── HERO BACKGROUND SVG ─────────────────────────────────────────────────────
const HeroBg = () => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
    {/* Grid */}
    <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.6 }} />
    {/* Gradient orbs */}
    <div style={{ position: "absolute", top: "8%", right: "12%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(56,139,253,0.12) 0%, transparent 70%)", filter: "blur(40px)" }} />
    <div style={{ position: "absolute", bottom: "10%", left: "5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(31,111,235,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />
    {/* Geometric lines */}
    <svg style={{ position: "absolute", top: 0, right: 0, width: "55%", height: "100%", opacity: 0.18 }} viewBox="0 0 600 700" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="400" cy="300" r="200" stroke={C.blue} strokeWidth="0.5" strokeDasharray="4 8" style={{ animation: "draw 3s ease forwards", strokeDashoffset: 1300 }} />
      <circle cx="400" cy="300" r="140" stroke={C.blue} strokeWidth="0.5" strokeDasharray="3 12" style={{ animation: "draw 4s ease forwards 0.5s", strokeDashoffset: 900 }} />
      <circle cx="400" cy="300" r="80" stroke={C.blue} strokeWidth="0.5" />
      <line x1="200" y1="0" x2="600" y2="700" stroke={C.blue} strokeWidth="0.5" strokeDasharray="6 6" />
      <line x1="0" y1="150" x2="600" y2="450" stroke={C.blue} strokeWidth="0.5" strokeDasharray="4 8" />
      <polygon points="400,100 520,250 400,400 280,250" stroke={C.blue} strokeWidth="0.5" fill="none" strokeDasharray="5 5" />
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x2 = 400 + 240 * Math.cos(rad);
        const y2 = 300 + 240 * Math.sin(rad);
        return <line key={i} x1="400" y1="300" x2={x2} y2={y2} stroke={C.blue} strokeWidth="0.5" strokeDasharray="3 9" />;
      })}
    </svg>
    {/* Scanline */}
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${C.blue}, transparent)`, opacity: 0.15, animation: "scanline 8s linear infinite" }} />
    {/* Bottom fade */}
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: `linear-gradient(to top, ${C.bg}, transparent)` }} />
  </div>
);

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
const HomePage = ({ setPage }) => {
  const stats = [
    { val: "50+", label: "Projects Shipped" },
    { val: "99%", label: "Client Satisfaction" },
    { val: "5+", label: "Years Building" },
    { val: "∞", label: "Lines of Code" },
  ];

  const featuredProjects = [
    {
      title: "NexusAPI Platform",
      desc: "Enterprise-grade REST & GraphQL API platform with auto-generated docs, versioning, and analytics dashboard.",
      tags: ["Node.js", "GraphQL", "PostgreSQL", "React"],
      color: "#388bfd",
    },
    {
      title: "FlowState AI",
      desc: "Intelligent automation engine using LLMs to process, classify, and route business workflows in real time.",
      tags: ["Python", "OpenAI", "FastAPI", "Redis"],
      color: "#3fb950",
    },
    {
      title: "DocForge",
      desc: "Technical documentation platform that generates, maintains, and versions API docs from OpenAPI specs.",
      tags: ["TypeScript", "MDX", "Next.js", "Algolia"],
      color: "#e3b341",
    },
  ];

  return (
    <div>
      {/* HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 100 }}>
        <HeroBg />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", position: "relative", zIndex: 1, width: "100%" }}>
          <div className="animate-fadeUp opacity-0" style={{ maxWidth: 780 }}>
            <div className="section-label">TECHNOLOGY BRAND · EST. 2020</div>
            <h1 className="font-display" style={{
              fontSize: "clamp(48px, 7vw, 88px)", fontWeight: 800,
              lineHeight: 1.05, letterSpacing: "-0.03em", color: C.white, marginBottom: 28,
            }}>
              Engineering{" "}
              <span className="text-shimmer">Digital</span>
              {" "}Systems That Scale
            </h1>
            <p style={{ fontSize: 20, color: C.textMid, lineHeight: 1.7, marginBottom: 16, maxWidth: 580 }}>
              Full-Stack Development, API Documentation,{" "}
              <span style={{ color: C.text }}>and Technical Writing</span>
            </p>
            <p style={{ fontSize: 16, color: C.textDim, marginBottom: 48, maxWidth: 520, lineHeight: 1.7 }}>
              PrimeAxis builds scalable web applications, AI-powered automations, and precision technical documentation for modern software teams.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => { setPage("Projects"); window.scrollTo(0, 0); }}>
                View Projects <Icon name="arrow" size={14} />
              </button>
              <a className="btn-ghost" href="#" download>
                <Icon name="download" size={14} /> Download Resume
              </a>
            </div>
          </div>

          {/* Floating terminal card */}
          <div className="animate-fadeUp opacity-0 delay-5 animate-float" style={{
            position: "absolute", right: 24, top: "50%", transform: "translateY(-45%)",
            width: 340, background: C.bgCard, border: `1px solid ${C.border}`,
            borderRadius: 12, overflow: "hidden", display: "none",
          }}
            ref={el => { if (el) el.style.display = "block"; }}
          >
            <div style={{ background: "#161b22", padding: "12px 16px", display: "flex", gap: 6, alignItems: "center" }}>
              {["#ff5f57", "#ffbd2e", "#28c941"].map((c, i) => <div key={i} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />)}
              <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: C.textDim, marginLeft: 8 }}>primeaxis ~ terminal</span>
            </div>
            <div style={{ padding: "20px", fontFamily: "'DM Mono',monospace", fontSize: 12, lineHeight: 1.8 }}>
              <div style={{ color: C.blue }}>$ primeaxis --init</div>
              <div style={{ color: C.textMid }}>✓ Loading expertise stack...</div>
              <div style={{ color: C.textMid }}>✓ Connecting APIs...</div>
              <div style={{ color: C.textMid }}>✓ Generating docs...</div>
              <div style={{ color: "#3fb950" }}>✓ System ready.</div>
              <div style={{ marginTop: 12, color: C.text }}>
                <span style={{ color: C.blue }}>→</span> <span className="text-shimmer">What shall we build?</span>
                <span style={{ animation: "blink 1.1s step-end infinite", color: C.blue }}> █</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: "0 24px 80px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 1, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
            {stats.map((s, i) => (
              <div key={i} style={{
                padding: "40px 32px", background: C.bgCard, textAlign: "center",
                borderRight: i < stats.length - 1 ? `1px solid ${C.border}` : "none",
              }}>
                <div className="font-display" style={{ fontSize: 44, fontWeight: 800, color: C.blue, lineHeight: 1, marginBottom: 8 }}>{s.val}</div>
                <div style={{ fontSize: 12, color: C.textMid, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono',monospace" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRIEF INTRO */}
      <section style={{ padding: "60px 24px 100px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div className="section-label">ABOUT PRIMEAXIS</div>
            <h2 className="font-display" style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, lineHeight: 1.15, color: C.white, marginBottom: 24, letterSpacing: "-0.02em" }}>
              A Digital Engineering Studio Built for Scale
            </h2>
            <p style={{ color: C.textMid, lineHeight: 1.8, marginBottom: 20 }}>
              PrimeAxis is a modern technology brand specializing in the design and delivery of high-performance web applications, intelligent automation systems, and precision API documentation.
            </p>
            <p style={{ color: C.textMid, lineHeight: 1.8, marginBottom: 32 }}>
              We operate at the intersection of engineering excellence and clear technical communication—building systems that are not only robust but also well-understood by the teams that use them.
            </p>
            <button className="btn-ghost" onClick={() => { setPage("About"); window.scrollTo(0, 0); }}>
              Our Philosophy <Icon name="arrow" size={14} />
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { icon: "layers", title: "Full-Stack Dev", desc: "End-to-end application engineering from database to UI." },
              { icon: "cpu", title: "AI Automation", desc: "Intelligent workflow automation powered by modern LLMs." },
              { icon: "book", title: "Technical Writing", desc: "Precise, developer-friendly documentation and guides." },
              { icon: "code", title: "API Design", desc: "RESTful and GraphQL APIs built for longevity and DX." },
            ].map((item, i) => (
              <div key={i} className="card" style={{ padding: 24 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, background: C.blueFaint,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 16, border: `1px solid ${C.border}`,
                }}>
                  <Icon name={item.icon} size={18} color={C.blue} />
                </div>
                <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: C.white, marginBottom: 8 }}>{item.title}</div>
                <div style={{ fontSize: 13, color: C.textMid, lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section style={{ padding: "80px 24px", background: "rgba(13,17,23,0.5)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div className="section-label">FEATURED WORK</div>
              <h2 className="font-display" style={{ fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 700, color: C.white, letterSpacing: "-0.02em" }}>Selected Projects</h2>
            </div>
            <button className="btn-ghost" onClick={() => { setPage("Projects"); window.scrollTo(0, 0); }}>
              All Projects <Icon name="arrow" size={14} />
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {featuredProjects.map((p, i) => (
              <div key={i} className="card" style={{ padding: 0, overflow: "hidden" }}>
                {/* Project image placeholder */}
                <div style={{
                  height: 180, background: `linear-gradient(135deg, ${C.bgCard} 0%, rgba(56,139,253,0.06) 100%)`,
                  display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
                  borderBottom: `1px solid ${C.border}`, overflow: "hidden",
                }}>
                  <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 70% 50%, ${p.color}14 0%, transparent 70%)` }} />
                  <div style={{ width: 60, height: 60, borderRadius: 16, background: `${p.color}18`, border: `1px solid ${p.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="layers" size={28} color={p.color} />
                  </div>
                </div>
                <div style={{ padding: 28 }}>
                  <h3 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: C.white, marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: C.textMid, lineHeight: 1.7, marginBottom: 20 }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: C.blue, background: C.blueFaint, border: `1px solid ${C.border}`, borderRadius: 4, padding: "3px 10px" }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <a className="btn-ghost btn-sm" href="#"><Icon name="github" size={13} /> Code</a>
                    <a className="btn-ghost btn-sm" href="#"><Icon name="external" size={13} /> Demo</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-block", fontFamily: "'DM Mono',monospace", fontSize: 11, color: C.blue, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 24, padding: "6px 16px", border: `1px solid ${C.border}`, borderRadius: 100 }}>
            OPEN TO COLLABORATIONS
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(32px, 5vw, 60px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", color: C.white, marginBottom: 24 }}>
            Let's Build Something <span className="text-shimmer">Exceptional</span>
          </h2>
          <p style={{ fontSize: 18, color: C.textMid, lineHeight: 1.7, marginBottom: 40 }}>
            Whether you need a scalable web application, intelligent automation, or world-class technical documentation — PrimeAxis delivers with precision.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => { setPage("Contact"); window.scrollTo(0, 0); }}>
              Start a Project <Icon name="arrow" size={14} />
            </button>
            <button className="btn-ghost" onClick={() => { setPage("Projects"); window.scrollTo(0, 0); }}>
              View Portfolio
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
const AboutPage = () => {
  const values = [
    { title: "Engineering Excellence", desc: "We hold every line of code, every API endpoint, and every documentation page to the highest standard. Mediocrity is not an option.", icon: "cpu" },
    { title: "Scalability by Design", desc: "Systems are architected to grow. We design for 10x from day one — not as an afterthought but as a founding principle.", icon: "layers" },
    { title: "Clarity in Communication", desc: "Complex systems deserve clear documentation. We close the gap between what software does and what teams understand.", icon: "book" },
    { title: "Modern Stack, Always", desc: "We stay current with the technology landscape so our clients don't have to worry about obsolescence.", icon: "zap" },
  ];

  return (
    <div style={{ paddingTop: 100 }}>
      {/* Hero */}
      <section style={{ position: "relative", padding: "80px 24px 100px", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 600, height: 600, background: "radial-gradient(circle, rgba(56,139,253,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
          <div className="section-label">ABOUT THE BRAND</div>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", color: C.white, marginBottom: 32, maxWidth: 700 }}>
            Engineering with <span className="text-shimmer">Intent</span> and Precision
          </h1>
          <p style={{ fontSize: 20, color: C.textMid, lineHeight: 1.8, maxWidth: 620, marginBottom: 24 }}>
            PrimeAxis is a digital engineering studio that exists at the convergence of robust software systems, intelligent automation, and precise technical communication.
          </p>
          <p style={{ fontSize: 16, color: C.textDim, lineHeight: 1.8, maxWidth: 560 }}>
            Founded on the principle that great software must also be well-understood, we bring equal rigor to both the code we write and the documentation we produce.
          </p>
        </div>
      </section>

      <div className="divider" />

      {/* Mission */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div className="section-label">OUR MISSION</div>
            <h2 className="font-display" style={{ fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 700, color: C.white, marginBottom: 28, letterSpacing: "-0.02em" }}>
              Bridging the Gap Between Systems and Understanding
            </h2>
            <p style={{ color: C.textMid, lineHeight: 1.8, marginBottom: 20 }}>
              Most software teams build fast. Few document well. Almost none do both. PrimeAxis was built to change that — to be the partner that ships production-grade systems <em>and</em> the documentation that makes them usable.
            </p>
            <p style={{ color: C.textMid, lineHeight: 1.8 }}>
              Our mission is to compress the distance between software complexity and human clarity — for every project we touch.
            </p>
          </div>
          {/* Visual */}
          <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", height: 320 }}>
            <div style={{
              width: 220, height: 220, borderRadius: "50%",
              border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center",
              animation: "pulse-glow 4s ease-in-out infinite",
            }}>
              <div style={{ width: 160, height: 160, borderRadius: "50%", border: `1px solid ${C.borderHover}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 100, height: 100, borderRadius: "50%", background: `radial-gradient(circle, ${C.blueDim}, ${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px rgba(56,139,253,0.5)` }}>
                  <span className="font-display" style={{ fontSize: 14, fontWeight: 800, color: "#fff", letterSpacing: "0.05em" }}>PA</span>
                </div>
              </div>
            </div>
            {/* Orbiting dots */}
            {[0, 72, 144, 216, 288].map((deg, i) => (
              <div key={i} style={{
                position: "absolute", width: 10, height: 10, borderRadius: "50%", background: C.blue,
                boxShadow: `0 0 8px ${C.blue}`,
                animation: `orbit ${4 + i * 0.8}s linear infinite`,
                animationDelay: `${i * 0.5}s`,
                transformOrigin: "110px 0",
                top: "50%", left: "50%", marginLeft: -5, marginTop: -5,
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy / Values */}
      <section style={{ padding: "80px 24px 100px", background: "rgba(13,17,23,0.5)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="section-label" style={{ justifyContent: "center" }}>TECHNOLOGY PHILOSOPHY</div>
            <h2 className="font-display" style={{ fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 700, color: C.white, letterSpacing: "-0.02em" }}>
              The Principles We Build On
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {values.map((v, i) => (
              <div key={i} className="card" style={{ padding: 32 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12, background: C.blueFaint,
                  border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24,
                }}>
                  <Icon name={v.icon} size={22} color={C.blue} />
                </div>
                <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700, color: C.white, marginBottom: 12 }}>{v.title}</h3>
                <p style={{ fontSize: 14, color: C.textMid, lineHeight: 1.75 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack philosophy */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            <div className="section-label">HOW WE WORK</div>
            <h2 className="font-display" style={{ fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 700, color: C.white, marginBottom: 28, letterSpacing: "-0.02em" }}>
              From Architecture to Delivery
            </h2>
            <p style={{ color: C.textMid, lineHeight: 1.8, marginBottom: 20 }}>
              Every engagement starts with a deep understanding of requirements — not just feature lists, but the business logic, the scale expectations, and the team that will maintain the system.
            </p>
            <p style={{ color: C.textMid, lineHeight: 1.8 }}>
              We design for clarity at every layer: clean APIs, consistent patterns, comprehensive documentation, and test coverage that gives teams confidence at any scale.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {[
              { step: "01", title: "Discovery & Architecture", desc: "Requirements, system design, and technology selection." },
              { step: "02", title: "Engineering & Development", desc: "Full-stack implementation with clean, testable code." },
              { step: "03", title: "Documentation & APIs", desc: "OpenAPI specs, developer guides, and runbooks." },
              { step: "04", title: "Delivery & Iteration", desc: "Deployment, monitoring, and continuous improvement." },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 20, padding: "24px 0", borderBottom: i < 3 ? `1px solid ${C.border}` : "none" }}>
                <span className="font-mono" style={{ fontSize: 11, color: C.blue, minWidth: 28, marginTop: 2 }}>{item.step}</span>
                <div>
                  <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: C.white, marginBottom: 6 }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: C.textMid }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ─── PROJECTS PAGE ────────────────────────────────────────────────────────────
const ProjectsPage = () => {
  const projects = [
    {
      title: "NexusAPI Platform",
      category: "API Development",
      desc: "Enterprise-grade REST & GraphQL API platform with auto-generated OpenAPI documentation, versioning, rate limiting, analytics dashboard, and developer portal.",
      longDesc: "Built for engineering teams that need a production-ready API gateway with full observability and zero-friction developer experience.",
      tags: ["Node.js", "GraphQL", "PostgreSQL", "Redis", "React", "Docker"],
      color: "#388bfd",
      icon: "code",
      github: "#",
      demo: "#",
      status: "Live",
    },
    {
      title: "FlowState AI",
      category: "AI Automation",
      desc: "Intelligent workflow automation engine using LLMs to process, classify, route, and act on business data streams in real time with configurable pipelines.",
      longDesc: "Reduces manual operations overhead by 60-80% for teams managing high-volume data workflows.",
      tags: ["Python", "OpenAI API", "FastAPI", "Celery", "Redis", "PostgreSQL"],
      color: "#3fb950",
      icon: "zap",
      github: "#",
      demo: "#",
      status: "Live",
    },
    {
      title: "DocForge",
      category: "Technical Documentation",
      desc: "Technical documentation platform that generates, maintains, and versions API docs from OpenAPI specs with full-text search, changelogs, and multi-format export.",
      longDesc: "Solves the 'docs drift' problem — keeping documentation in sync with code across multiple team members.",
      tags: ["TypeScript", "MDX", "Next.js", "Algolia", "Vercel", "GitHub Actions"],
      color: "#e3b341",
      icon: "book",
      github: "#",
      demo: "#",
      status: "Open Source",
    },
    {
      title: "Stratum CMS",
      category: "Full-Stack Application",
      desc: "Headless content management system with a structured content model, multi-environment support, real-time collaboration, and a REST/GraphQL delivery API.",
      longDesc: "Designed for editorial teams at scale — supports complex content hierarchies with full audit trails.",
      tags: ["React", "Go", "MongoDB", "GraphQL", "WebSockets"],
      color: "#f78166",
      icon: "layers",
      github: "#",
      demo: "#",
      status: "Beta",
    },
    {
      title: "PulseMonitor",
      category: "DevOps Tooling",
      desc: "Lightweight infrastructure monitoring tool with alert routing, custom metric aggregation, Slack/email notification channels, and a clean React dashboard.",
      longDesc: "Built for small engineering teams that need observability without the complexity of enterprise solutions.",
      tags: ["Node.js", "InfluxDB", "React", "Prometheus", "Docker", "K8s"],
      color: "#bc8cff",
      icon: "cpu",
      github: "#",
      demo: "#",
      status: "Live",
    },
    {
      title: "VaultAuth",
      category: "Security & Identity",
      desc: "Developer-first authentication SDK supporting OAuth 2.0, PKCE, JWT refresh flows, multi-tenant isolation, and a self-hosted identity provider.",
      longDesc: "Drop-in auth for applications that need enterprise-grade security without third-party vendor lock-in.",
      tags: ["TypeScript", "PostgreSQL", "Redis", "Node.js", "React"],
      color: "#79c0ff",
      icon: "cpu",
      github: "#",
      demo: "#",
      status: "Open Source",
    },
  ];

  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(projects.map(p => p.category))];
  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <div style={{ paddingTop: 100 }}>
      {/* Header */}
      <section style={{ padding: "80px 24px 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 700, height: 400, background: "radial-gradient(ellipse, rgba(56,139,253,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
          <div className="section-label">CASE STUDIES</div>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.1, color: C.white, letterSpacing: "-0.03em", marginBottom: 20 }}>
            Projects & <span className="text-shimmer">Work</span>
          </h1>
          <p style={{ fontSize: 18, color: C.textMid, maxWidth: 520, lineHeight: 1.7 }}>
            A curated selection of production-grade applications, platforms, and tools built by PrimeAxis.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section style={{ padding: "0 24px 48px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)} style={{
                fontFamily: "'DM Mono',monospace", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase",
                padding: "8px 18px", borderRadius: 6, cursor: "pointer", transition: "all 0.2s", border: "1px solid",
                borderColor: filter === cat ? C.blue : C.border,
                background: filter === cat ? C.blueFaint : "transparent",
                color: filter === cat ? C.blue : C.textMid,
              }}>{cat}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects grid */}
      <section style={{ padding: "0 24px 120px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 28 }}>
            {filtered.map((p, i) => (
              <div key={i} className="card" style={{ overflow: "hidden" }}>
                {/* Image area */}
                <div style={{
                  height: 200, position: "relative", overflow: "hidden",
                  background: `linear-gradient(135deg, #0d1117 0%, rgba(56,139,253,0.04) 100%)`,
                  borderBottom: `1px solid ${C.border}`,
                }}>
                  <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 60% 40%, ${p.color}16 0%, transparent 65%)` }} />
                  {/* Grid */}
                  <div style={{
                    position: "absolute", inset: 0, opacity: 0.4,
                    backgroundImage: `linear-gradient(${C.border} 1px, transparent 1px), linear-gradient(90deg, ${C.border} 1px, transparent 1px)`,
                    backgroundSize: "32px 32px",
                  }} />
                  <div style={{ position: "absolute", top: 16, right: 16 }}>
                    <span style={{
                      fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: "0.12em",
                      padding: "4px 10px", borderRadius: 100,
                      border: `1px solid ${p.color}40`, color: p.color, background: `${p.color}14`,
                    }}>{p.status}</span>
                  </div>
                  <div style={{ position: "absolute", bottom: 20, left: 20 }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: `${p.color}18`, border: `1px solid ${p.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon name={p.icon} size={24} color={p.color} />
                    </div>
                  </div>
                  <div style={{ position: "absolute", bottom: 20, right: 20, fontFamily: "'DM Mono',monospace", fontSize: 11, color: C.textDim }}>{p.category}</div>
                </div>

                {/* Content */}
                <div style={{ padding: 28 }}>
                  <h3 className="font-display" style={{ fontSize: 22, fontWeight: 700, color: C.white, marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: C.textMid, lineHeight: 1.75, marginBottom: 8 }}>{p.desc}</p>
                  <p style={{ fontSize: 12, color: C.textDim, lineHeight: 1.6, marginBottom: 20, fontStyle: "italic" }}>{p.longDesc}</p>

                  {/* Tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                    {p.tags.map(t => (
                      <span key={t} style={{
                        fontFamily: "'DM Mono',monospace", fontSize: 10, color: C.blue,
                        background: C.blueFaint, border: `1px solid ${C.border}`, borderRadius: 4, padding: "3px 9px",
                      }}>{t}</span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div style={{ display: "flex", gap: 10 }}>
                    <a href={p.github} className="btn-ghost btn-sm" style={{ flex: 1, justifyContent: "center" }}>
                      <Icon name="github" size={13} /> GitHub
                    </a>
                    <a href={p.demo} className="btn-primary btn-sm" style={{ flex: 1, justifyContent: "center" }}>
                      <Icon name="external" size={13} /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub integration teaser */}
      <section style={{ padding: "80px 24px 120px", borderTop: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="section-label">GITHUB ACTIVITY</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
            <h2 className="font-display" style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 700, color: C.white, letterSpacing: "-0.02em" }}>Open Source Contributions</h2>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Icon name="github" size={14} /> View GitHub Profile
            </a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {[
              { name: "primeaxis/nexus-api", stars: 284, forks: 47, lang: "TypeScript", desc: "Core API platform OSS library" },
              { name: "primeaxis/docforge", stars: 156, forks: 29, lang: "JavaScript", desc: "Documentation generation toolkit" },
              { name: "primeaxis/vaultauth", stars: 98, forks: 18, lang: "TypeScript", desc: "Self-hosted auth SDK" },
              { name: "primeaxis/flowstate", stars: 412, forks: 71, lang: "Python", desc: "AI workflow automation engine" },
            ].map((repo, i) => (
              <div key={i} className="card" style={{ padding: 24 }}>
                <div style={{ display: "flex", alignItems: "start", gap: 12, marginBottom: 12 }}>
                  <Icon name="github" size={18} color={C.textMid} />
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 12, color: C.blue }}>{repo.name}</div>
                </div>
                <p style={{ fontSize: 13, color: C.textMid, marginBottom: 16, lineHeight: 1.6 }}>{repo.desc}</p>
                <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: C.textMid }}>
                    <Icon name="star" size={12} color="#e3b341" /> {repo.stars}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: C.textMid }}>
                    <Icon name="fork" size={12} color={C.textMid} /> {repo.forks}
                  </span>
                  <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: C.blue, background: C.blueFaint, padding: "2px 8px", borderRadius: 100, border: `1px solid ${C.border}` }}>{repo.lang}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ─── SKILLS PAGE ──────────────────────────────────────────────────────────────
const SkillsPage = () => {
  const categories = [
    {
      name: "Frontend",
      icon: "layers",
      color: "#388bfd",
      skills: [
        { name: "React / Next.js", level: 95 },
        { name: "TypeScript", level: 92 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Vue.js", level: 80 },
        { name: "Animation & Motion", level: 85 },
        { name: "Web Performance", level: 88 },
      ],
    },
    {
      name: "Backend",
      icon: "cpu",
      color: "#3fb950",
      skills: [
        { name: "Node.js / Express", level: 93 },
        { name: "Python / FastAPI", level: 90 },
        { name: "Go", level: 75 },
        { name: "REST & GraphQL", level: 95 },
        { name: "Microservices", level: 85 },
        { name: "WebSockets", level: 80 },
      ],
    },
    {
      name: "Databases",
      icon: "layers",
      color: "#e3b341",
      skills: [
        { name: "PostgreSQL", level: 92 },
        { name: "MongoDB", level: 88 },
        { name: "Redis", level: 90 },
        { name: "InfluxDB", level: 75 },
        { name: "Database Design", level: 90 },
        { name: "Query Optimization", level: 85 },
      ],
    },
    {
      name: "Documentation",
      icon: "book",
      color: "#bc8cff",
      skills: [
        { name: "OpenAPI / Swagger", level: 97 },
        { name: "Technical Writing", level: 95 },
        { name: "Developer Guides", level: 93 },
        { name: "API Reference Docs", level: 96 },
        { name: "MDX / Markdown", level: 92 },
        { name: "Docusaurus / MkDocs", level: 88 },
      ],
    },
    {
      name: "AI & Automation",
      icon: "zap",
      color: "#f78166",
      skills: [
        { name: "OpenAI API", level: 90 },
        { name: "LangChain", level: 82 },
        { name: "Prompt Engineering", level: 88 },
        { name: "Workflow Automation", level: 90 },
        { name: "Vector Databases", level: 78 },
        { name: "RAG Systems", level: 80 },
      ],
    },
    {
      name: "DevOps & Tools",
      icon: "code",
      color: "#79c0ff",
      skills: [
        { name: "Docker / Kubernetes", level: 85 },
        { name: "GitHub Actions / CI", level: 90 },
        { name: "AWS / Vercel", level: 85 },
        { name: "Linux / Shell", level: 88 },
        { name: "Monitoring (Prometheus)", level: 78 },
        { name: "Git Workflow", level: 95 },
      ],
    },
  ];

  const tools = ["VS Code", "Figma", "Postman", "Insomnia", "TablePlus", "Linear", "Notion", "Slack", "GitHub", "Vercel", "AWS", "Docker", "Cursor", "Claude"];

  return (
    <div style={{ paddingTop: 100 }}>
      {/* Header */}
      <section style={{ padding: "80px 24px 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 500, height: 500, background: "radial-gradient(circle, rgba(56,139,253,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="section-label">CAPABILITIES</div>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.1, color: C.white, letterSpacing: "-0.03em", marginBottom: 20 }}>
            Skills & <span className="text-shimmer">Expertise</span>
          </h1>
          <p style={{ fontSize: 18, color: C.textMid, maxWidth: 500, lineHeight: 1.7 }}>
            A comprehensive view of the technologies, frameworks, and disciplines that power PrimeAxis projects.
          </p>
        </div>
      </section>

      {/* Skills grid */}
      <section style={{ padding: "40px 24px 100px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
            {categories.map((cat, ci) => (
              <div key={ci} className="card" style={{ padding: 32 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 32 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, background: `${cat.color}14`,
                    border: `1px solid ${cat.color}30`, display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon name={cat.icon} size={20} color={cat.color} />
                  </div>
                  <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700, color: C.white }}>{cat.name}</h3>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {cat.skills.map((skill, si) => (
                    <div key={si}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                        <span style={{ fontSize: 13, color: C.text }}>{skill.name}</span>
                        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: cat.color }}>{skill.level}%</span>
                      </div>
                      <div style={{ height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{
                          height: "100%", width: `${skill.level}%`, borderRadius: 2,
                          background: `linear-gradient(90deg, ${cat.color}88, ${cat.color})`,
                          transition: "width 1.2s ease",
                          boxShadow: `0 0 8px ${cat.color}60`,
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tools band */}
          <div style={{ marginTop: 60 }}>
            <div className="section-label" style={{ marginBottom: 32 }}>TOOLS & WORKFLOW</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {tools.map((tool, i) => (
                <div key={i} style={{
                  padding: "10px 20px", background: C.bgCard, border: `1px solid ${C.border}`,
                  borderRadius: 8, fontFamily: "'DM Mono',monospace", fontSize: 12, color: C.textMid,
                  transition: "all 0.2s", cursor: "default",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = C.blue; e.currentTarget.style.color = C.blue; e.currentTarget.style.background = C.blueFaint; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textMid; e.currentTarget.style.background = C.bgCard; }}
                >{tool}</div>
              ))}
            </div>
          </div>

          {/* Certifications / highlights */}
          <div style={{ marginTop: 60, padding: 40, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 16 }}>
            <div className="section-label" style={{ marginBottom: 24 }}>FOCUS AREAS</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
              {[
                { title: "API-First Development", desc: "Designing APIs before implementation ensures consistency and better DX." },
                { title: "Documentation-Driven", desc: "Every system ships with reference docs, guides, and runbooks." },
                { title: "Scalable Architecture", desc: "Systems designed for 10x growth from the first commit." },
                { title: "AI Integration", desc: "LLM-powered automation embedded where it genuinely adds value." },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 14 }}>
                  <div style={{ color: C.blue, marginTop: 2, flexShrink: 0 }}>
                    <Icon name="check" size={16} color={C.blue} />
                  </div>
                  <div>
                    <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: C.white, marginBottom: 6 }}>{item.title}</div>
                    <div style={{ fontSize: 13, color: C.textMid, lineHeight: 1.6 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1600);
  };

  const inputStyle = {
    width: "100%", padding: "14px 18px",
    background: C.bgCard, border: `1px solid ${C.border}`,
    borderRadius: 8, color: C.text, fontSize: 14, outline: "none",
    transition: "border-color 0.2s",
    fontFamily: "'DM Sans', sans-serif",
  };

  return (
    <div style={{ paddingTop: 100 }}>
      {/* Header */}
      <section style={{ padding: "80px 24px 80px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: "30%", width: 600, height: 400, background: "radial-gradient(ellipse, rgba(56,139,253,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
          <div className="section-label">LET'S COLLABORATE</div>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.1, color: C.white, letterSpacing: "-0.03em", marginBottom: 20 }}>
            Start a <span className="text-shimmer">Conversation</span>
          </h1>
          <p style={{ fontSize: 18, color: C.textMid, maxWidth: 520, lineHeight: 1.7 }}>
            Whether you have a project in mind or just want to explore what's possible — PrimeAxis is ready to listen.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section style={{ padding: "0 24px 120px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 64, alignItems: "start" }}>
          {/* Left sidebar */}
          <div>
            {/* Contact info */}
            <div style={{ marginBottom: 48 }}>
              <h3 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: C.white, marginBottom: 24 }}>Contact Details</h3>
              {[
                { icon: "mail", label: "Email", value: "hello@primeaxis.dev", href: "mailto:hello@primeaxis.dev" },
              ].map((item, i) => (
                <a key={i} href={item.href} style={{ display: "flex", gap: 16, alignItems: "start", marginBottom: 20, textDecoration: "none" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: C.blueFaint, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon name={item.icon} size={16} color={C.blue} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontFamily: "'DM Mono',monospace", color: C.textDim, letterSpacing: "0.1em", marginBottom: 4, textTransform: "uppercase" }}>{item.label}</div>
                    <div style={{ fontSize: 14, color: C.blue }}>{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div style={{ marginBottom: 48 }}>
              <h3 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: C.white, marginBottom: 24 }}>Connect</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { icon: "github", name: "GitHub", handle: "@primeaxis", href: "https://github.com" },
                  { icon: "twitter", name: "Twitter / X", handle: "@primeaxis", href: "https://twitter.com" },
                  { icon: "linkedin", name: "LinkedIn", handle: "PrimeAxis", href: "https://linkedin.com" },
                ].map((social, i) => (
                  <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" style={{
                    display: "flex", alignItems: "center", gap: 14, padding: "14px 18px",
                    background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10,
                    textDecoration: "none", transition: "all 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = C.blue; e.currentTarget.style.background = C.blueFaint; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = C.bgCard; }}
                  >
                    <Icon name={social.icon} size={16} color={C.textMid} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{social.name}</div>
                      <div style={{ fontSize: 11, fontFamily: "'DM Mono',monospace", color: C.textDim }}>{social.handle}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div style={{ padding: 24, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#3fb950", boxShadow: "0 0 8px #3fb950" }} />
                <span className="font-mono" style={{ fontSize: 11, color: "#3fb950", letterSpacing: "0.1em" }}>AVAILABLE FOR PROJECTS</span>
              </div>
              <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.6 }}>
                Currently accepting new client engagements. Typical response time: 24–48 hours.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div>
            {sent ? (
              <div style={{ textAlign: "center", padding: "80px 40px", background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 16 }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(63,185,80,0.14)", border: "1px solid #3fb950", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                  <Icon name="check" size={28} color="#3fb950" />
                </div>
                <h3 className="font-display" style={{ fontSize: 28, fontWeight: 700, color: C.white, marginBottom: 12 }}>Message Sent</h3>
                <p style={{ color: C.textMid }}>Thanks for reaching out. We'll be in touch within 48 hours.</p>
                <button className="btn-ghost" style={{ marginTop: 32 }} onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 16, padding: 40 }}>
                <h2 className="font-display" style={{ fontSize: 24, fontWeight: 700, color: C.white, marginBottom: 8 }}>Send a Message</h2>
                <p style={{ fontSize: 14, color: C.textMid, marginBottom: 36 }}>Fill out the form and we'll respond promptly.</p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                  {[
                    { key: "name", label: "Full Name", placeholder: "Your name" },
                    { key: "email", label: "Email Address", placeholder: "your@email.com" },
                  ].map(({ key, label, placeholder }) => (
                    <div key={key}>
                      <label style={{ display: "block", fontSize: 11, fontFamily: "'DM Mono',monospace", color: C.textMid, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>{label}</label>
                      <input
                        type={key === "email" ? "email" : "text"}
                        placeholder={placeholder}
                        value={form[key]}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = C.blue}
                        onBlur={e => e.target.style.borderColor = C.border}
                      />
                    </div>
                  ))}
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", fontSize: 11, fontFamily: "'DM Mono',monospace", color: C.textMid, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Subject</label>
                  <input
                    type="text"
                    placeholder="Project inquiry, collaboration, general..."
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = C.blue}
                    onBlur={e => e.target.style.borderColor = C.border}
                  />
                </div>

                <div style={{ marginBottom: 32 }}>
                  <label style={{ display: "block", fontSize: 11, fontFamily: "'DM Mono',monospace", color: C.textMid, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Message</label>
                  <textarea
                    placeholder="Tell us about your project, timeline, and goals..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    rows={6}
                    style={{ ...inputStyle, resize: "vertical", minHeight: 160 }}
                    onFocus={e => e.target.style.borderColor = C.blue}
                    onBlur={e => e.target.style.borderColor = C.border}
                  />
                </div>

                <button
                  className="btn-primary"
                  onClick={handleSubmit}
                  disabled={loading}
                  style={{ width: "100%", justifyContent: "center", opacity: loading ? 0.7 : 1 }}
                >
                  {loading ? "Sending..." : <><Icon name="send" size={14} /> Send Message</>}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function PrimeAxis() {
  const [page, setPage] = useState("Home");

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  const pages = {
    Home: <HomePage setPage={setPage} />,
    About: <AboutPage />,
    Projects: <ProjectsPage />,
    Skills: <SkillsPage />,
    Contact: <ContactPage />,
  };

  return (
    <>
      <GlobalStyles />
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Nav page={page} setPage={setPage} />
        <main style={{ flex: 1 }} key={page}>
          {pages[page]}
        </main>
        <Footer setPage={setPage} />
      </div>
    </>
  );
}
