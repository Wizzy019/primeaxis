import { useState, useRef } from "react";
import C from "../constants/theme";
import Icon from "../components/Icon";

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

export default ContactPage;