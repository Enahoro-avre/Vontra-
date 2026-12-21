import { useLocation } from "wouter";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { useIsMobile } from "../hooks/useIsMobile";

const values = [
  { name: "Radical Transparency", desc: "We aim to make the source and status of important information clear, rather than relying on unsupported claims." },
  { name: "Skin in the Game", desc: "We believe credible track records should be supported by meaningful evidence, context, and clear disclosure." },
  { name: "Accessible Markets", desc: "We want useful track-record infrastructure to be accessible to capable managers, regardless of where they are based." },
  { name: "Trust Through Data", desc: "Investor trust should be built through evidence, transparent methodology, and ongoing scrutiny — not promises alone." },
  { name: "Open to All", desc: "Built with African markets in mind, Vontra is designed around the belief that talent and expertise can come from anywhere." },
  { name: "Long-Term Thinking", desc: "We aim to support long-term relationships through clear information, responsible practices, and aligned expectations." },
];

const team = [
  {
  
    name: "Stanley Avre",
    role: "CEO & Founder",
    bio: "Fintech product builder with deep expertise in capital markets and fund management infrastructure. Stanley leads the company vision and product direction, with a focus on improving access to credible track-record information.",
    color: "#0ECFB0",
    colorBg: "rgba(14,207,176,0.1)",
  },
  {
  
    name: "Enahoro Avre",
    role: "CTO & Co-founder",
    bio: "Full-stack engineer and systems architect with expertise in financial data integrity, broker integrations, and secure verification pipelines. Enahoro focuses on the product engineering, data integrity, and verification workflows behind Vontra.",
    color: "#3680F0",
    colorBg: "rgba(54,128,240,0.1)",
  },
];

export function About() {
  const [, navigate] = useLocation();
  const isMobile = useIsMobile();
  const px = isMobile ? "16px" : "48px";

  return (
    <div style={{ background: "#060809", minHeight: "100vh", color: "#EDF0F4" }}>
      <Nav />

      {/* Hero with background photo */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1600&q=75"
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", filter: "saturate(0.3) brightness(0.18)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(6,8,9,0.6) 0%, #060809 100%)" }} />
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", padding: isMobile ? "56px 16px 40px" : "72px 48px 56px", maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "6px" }}>— About</div>
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "28px" : "40px", fontWeight: 800, letterSpacing: "-1.5px", lineHeight: 1.1, marginBottom: "16px" }}>
            We exist because track records<br />shouldn't be a secret
          </h1>
          <p style={{ fontSize: isMobile ? "14px" : "15px", color: "#A8B8C4", lineHeight: 1.8, fontWeight: 300 }}>
            <strong style={{ color: "#EDF0F4", fontWeight: 500 }}>Talented traders across Africa and beyond</strong> have been unable to raise capital — not because they lack skill, but because they lack a credible track record. <strong style={{ color: "#EDF0F4", fontWeight: 500 }}>We're fixing that.</strong>
          </p>
        </div>
      </section>

      {/* The problem — with photo */}
      <div style={{ background: "#0B1014", borderTop: "1px solid rgba(255,255,255,0.055)", borderBottom: "1px solid rgba(255,255,255,0.055)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", alignItems: "stretch" }}>
          {/* Photo side — hidden on mobile */}
          {!isMobile && (
            <div style={{ position: "relative", overflow: "hidden", minHeight: "380px" }}>
              <img
                src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&q=80"
                alt="Finance meeting"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", filter: "saturate(0.5) brightness(0.55)" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, transparent 60%, #0B1014 100%)" }} />
            </div>
          )}
          {/* Content side */}
          <div style={{ padding: isMobile ? "32px 16px" : "48px 48px 48px 40px" }}>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "22px" : "26px", fontWeight: 800, letterSpacing: "-0.8px", marginBottom: "16px", lineHeight: 1.15 }}>The problem we're solving</h2>
            <p style={{ fontSize: "13px", color: "#A8B8C4", lineHeight: 1.8, fontWeight: 300, marginBottom: "24px" }}>
              Historically, fund managers needed years of institutional backing, expensive audits, and the right connections just to be taken seriously by investors. <strong style={{ color: "#EDF0F4", fontWeight: 500 }}>The talent was always there. The infrastructure wasn't.</strong>
            </p>
            <div style={{ background: "#060809", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", overflow: "hidden" }}>
              {[
                { type: "bad", ico: "✕", label: "Before Vontra", txt: "Traders share screenshots and spreadsheets. Investors can't verify if the returns are real." },
                { type: "bad", ico: "✕", label: "The old way", txt: "You need $100k+ and 3 years of audited history just to get an investor meeting." },
                { type: "good", ico: "✓", label: "With Vontra", txt: "Build a profile around identity information and supporting records, with verification status made clear." },
                { type: "good", ico: "✓", label: "The new way", txt: "Investors can use clearer, evidence-backed profiles as a starting point for independent due diligence." },
              ].map((row, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "14px 16px", borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.055)" : "none" }}>
                  <div style={{ width: "28px", height: "28px", borderRadius: "7px", background: row.type === "bad" ? "rgba(232,68,90,0.1)" : "rgba(14,207,176,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", flexShrink: 0, marginTop: "1px", color: row.type === "bad" ? "#E8445A" : "#0ECFB0" }}>
                    {row.ico}
                  </div>
                  <div>
                    <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "3px", color: row.type === "bad" ? "#E8445A" : "#0ECFB0" }}>{row.label}</div>
                    <div style={{ fontSize: "12px", color: "#8098A8", lineHeight: 1.5 }}>{row.txt}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Values with photo banner */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&q=75"
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.2) brightness(0.12)" }}
        />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto", padding: isMobile ? "40px 16px" : "56px 48px" }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "22px" : "24px", fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "24px", textAlign: "center" }}>Our values</h2>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: isMobile ? "10px" : "14px" }}>
            {values.map((v) => (
              <div key={v.name} style={{ background: "rgba(11,16,20,0.85)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "13px", padding: isMobile ? "16px" : "22px" }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "12px" : "14px", fontWeight: 700, marginBottom: "8px", color: "#EDF0F4" }}>{v.name}</div>
                <div style={{ fontSize: "11px", color: "#8098A8", lineHeight: 1.65 }}>{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      {/* <div style={{ background: "#0B1014", borderTop: "1px solid rgba(255,255,255,0.055)" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", padding: isMobile ? "40px 16px" : "56px 48px" }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "22px" : "24px", fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "8px", textAlign: "center" }}>The team</h2>
          <p style={{ fontSize: "13px", color: "#A8B8C4", textAlign: "center", marginBottom: "36px" }}>The founders behind the Vontra Registry.</p>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2,1fr)", gap: "20px", maxWidth: "680px", margin: "0 auto" }}>
            {team.map((t) => (
              <div key={t.name} style={{ background: "#060809", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "28px 24px", textAlign: "center" }}>
                <div style={{ width: "64px", height: "64px", borderRadius: "18px", background: t.colorBg, border: `1px solid ${t.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "22px", color: t.color, margin: "0 auto 16px" }}>
                  
                </div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "16px", fontWeight: 700, marginBottom: "4px" }}>{t.name}</div>
                <div style={{ fontSize: "11px", color: t.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "14px" }}>{t.role}</div>
                <div style={{ fontSize: "12px", color: "#8098A8", lineHeight: 1.75 }}>{t.bio}</div>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      {/* CTA */}
      <div style={{ textAlign: "center", padding: isMobile ? "56px 16px" : "72px 48px", maxWidth: "640px", margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "26px" : "30px", fontWeight: 800, letterSpacing: "-1px", marginBottom: "14px" }}>Ready to join Vontra?</h2>
        <p style={{ fontSize: "14px", color: "#A8B8C4", lineHeight: 1.7, marginBottom: "28px" }}>Whether you manage capital or evaluate investment opportunities, Vontra is designed to make track-record evidence easier to understand and review.</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
          <button
            data-testid="btn-about-investor"
            onClick={() => navigate("/waitlist")}
            style={{ padding: "13px 24px", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer", border: "none", background: "#0ECFB0", color: "#060809", fontFamily: "'DM Sans',sans-serif" }}
          >
            Create an Account
          </button>
          <button
            data-testid="btn-about-manager"
            onClick={() => navigate("/")}
            style={{ padding: "13px 24px", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "#A8B8C4", fontFamily: "'DM Sans',sans-serif" }}
          >
            Learn More
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
