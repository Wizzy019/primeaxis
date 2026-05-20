import C from "../constants/theme";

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

export default HeroBg;