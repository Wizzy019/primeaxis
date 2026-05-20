import C from "../constants/theme";
import Icon from "../components/Icon";
import HeroBg from "../components/HeroBg";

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

export default HomePage;