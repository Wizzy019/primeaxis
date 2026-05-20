import { useState } from "react";
import C from "../constants/theme";
import Icon from "../components/Icon";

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

export default ProjectsPage;