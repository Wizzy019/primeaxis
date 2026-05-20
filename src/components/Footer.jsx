import C from "../constants/theme";
import Icon from "./Icon";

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

export default Footer;