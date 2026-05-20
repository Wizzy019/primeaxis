import C from "../constants/theme";
import Icon from "../components/Icon";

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

  const tools = [
    "VS Code",
    "Figma",
    "Postman",
    "Insomnia",
    "TablePlus",
    "Linear",
    "Notion",
    "Slack",
    "GitHub",
    "Vercel",
    "AWS",
    "Docker",
    "Cursor",
    "Claude",
  ];

  return (
    <div style={{ paddingTop: 100 }}>
      {/* Header */}
      <section
        style={{
          padding: "80px 24px 60px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle, rgba(56,139,253,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="section-label">CAPABILITIES</div>
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(40px, 6vw, 72px)",
              fontWeight: 800,
              lineHeight: 1.1,
              color: C.white,
              letterSpacing: "-0.03em",
              marginBottom: 20,
            }}
          >
            Skills & <span className="text-shimmer">Expertise</span>
          </h1>
          <p
            style={{
              fontSize: 18,
              color: C.textMid,
              maxWidth: 500,
              lineHeight: 1.7,
            }}
          >
            A comprehensive view of the technologies, frameworks, and
            disciplines that power PrimeAxis projects.
          </p>
        </div>
      </section>

      {/* Skills grid */}
      <section style={{ padding: "40px 24px 100px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 24,
            }}
          >
            {categories.map((cat, ci) => (
              <div key={ci} className="card" style={{ padding: 32 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    marginBottom: 32,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: `${cat.color}14`,
                      border: `1px solid ${cat.color}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon name={cat.icon} size={20} color={cat.color} />
                  </div>
                  <h3
                    className="font-display"
                    style={{ fontSize: 18, fontWeight: 700, color: C.white }}
                  >
                    {cat.name}
                  </h3>
                </div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 18 }}
                >
                  {cat.skills.map((skill, si) => (
                    <div key={si}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: 8,
                        }}
                      >
                        <span style={{ fontSize: 13, color: C.text }}>
                          {skill.name}
                        </span>
                        <span
                          style={{
                            fontFamily: "'DM Mono',monospace",
                            fontSize: 11,
                            color: cat.color,
                          }}
                        >
                          {skill.level}%
                        </span>
                      </div>
                      <div
                        style={{
                          height: 3,
                          background: "rgba(255,255,255,0.06)",
                          borderRadius: 2,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${skill.level}%`,
                            borderRadius: 2,
                            background: `linear-gradient(90deg, ${cat.color}88, ${cat.color})`,
                            transition: "width 1.2s ease",
                            boxShadow: `0 0 8px ${cat.color}60`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tools band */}
          <div style={{ marginTop: 60 }}>
            <div className="section-label" style={{ marginBottom: 32 }}>
              TOOLS & WORKFLOW
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {tools.map((tool, i) => (
                <div
                  key={i}
                  style={{
                    padding: "10px 20px",
                    background: C.bgCard,
                    border: `1px solid ${C.border}`,
                    borderRadius: 8,
                    fontFamily: "'DM Mono',monospace",
                    fontSize: 12,
                    color: C.textMid,
                    transition: "all 0.2s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = C.blue;
                    e.currentTarget.style.color = C.blue;
                    e.currentTarget.style.background = C.blueFaint;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = C.border;
                    e.currentTarget.style.color = C.textMid;
                    e.currentTarget.style.background = C.bgCard;
                  }}
                >
                  {tool}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications / highlights */}
          <div
            style={{
              marginTop: 60,
              padding: 40,
              background: C.bgCard,
              border: `1px solid ${C.border}`,
              borderRadius: 16,
            }}
          >
            <div className="section-label" style={{ marginBottom: 24 }}>
              FOCUS AREAS
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 24,
              }}
            >
              {[
                {
                  title: "API-First Development",
                  desc: "Designing APIs before implementation ensures consistency and better DX.",
                },
                {
                  title: "Documentation-Driven",
                  desc: "Every system ships with reference docs, guides, and runbooks.",
                },
                {
                  title: "Scalable Architecture",
                  desc: "Systems designed for 10x growth from the first commit.",
                },
                {
                  title: "AI Integration",
                  desc: "LLM-powered automation embedded where it genuinely adds value.",
                },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 14 }}>
                  <div style={{ color: C.blue, marginTop: 2, flexShrink: 0 }}>
                    <Icon name="check" size={16} color={C.blue} />
                  </div>
                  <div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: C.white,
                        marginBottom: 6,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: C.textMid,
                        lineHeight: 1.6,
                      }}
                    >
                      {item.desc}
                    </div>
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

export default SkillsPage;
