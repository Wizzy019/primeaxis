import C from "../constants/theme";
import Icon from "../components/Icon";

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

export default AboutPage;