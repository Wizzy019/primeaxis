import C from "../constants/theme";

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

export default GlobalStyles;