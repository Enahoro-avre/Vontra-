import { useLocation } from "wouter";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { useIsMobile } from "../hooks/useIsMobile";
import { ShieldCheck, TrendingUp, Users, Lock, BadgeCheck, ArrowRight, Globe, FileCheck2, ChevronRight } from "lucide-react";

const DEMO_MANAGERS = [
  { initials: "OA", name: "OA Capital", aum: "$2.4M", aumYear: 2024, badge: "Fully Verified", styles: ["FX", "Prop"], score: 847, color: "#0ECFB0", colorBg: "rgba(14,207,176,0.1)" },
  { initials: "KC", name: "KemiTrader", aum: "$890K", aumYear: 2024, badge: "Growth Plan", styles: ["Crypto", "Swing"], score: 612, color: "#3680F0", colorBg: "rgba(54,128,240,0.1)" },
  { initials: "FX", name: "ChukwuFX", aum: "$340K", aumYear: 2024, badge: "Identity Verified", styles: ["Forex", "Scalp"], score: 289, color: "#A855F7", colorBg: "rgba(168,85,247,0.1)" },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: BadgeCheck,
    photo: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=520&q=80",
    title: "Join Vontra and verify your identity",
    desc: "Managers start with a free Starter plan. Submit your ID documents to earn your first verification badge — the Identity Confirmed badge.",
  },
  {
    step: "02",
    icon: FileCheck2,
    photo: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=520&q=80",
    title: "Connect your broker statement",
    desc: "Upload your broker's verified statement. Vontra reviews it and awards your EST. AUM figure — document-based, never live data.",
  },
  {
    step: "03",
    icon: Globe,
    photo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=520&q=80",
    title: "Go live on the Registry",
    desc: "Once identity and at least one broker statement are approved, your profile is published on the Vontra Registry for investors to discover.",
  },
  {
    step: "04",
    icon: TrendingUp,
    photo: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=520&q=80",
    title: "Attract investor capital",
    desc: "Investors browse verified managers, review your track record, and click Invest — connecting through your active broker partner.",
  },
];

const PLANS = [
  { name: "Starter", price: "Free", color: "#526070", unlocks: "Identity & Existence badges", desc: "Verify who you are. Build your foundation." },
  { name: "Growth", price: "$9/mo", color: "#0ECFB0", unlocks: "Broker History + Registry listing", desc: "Upload statements. Get discovered by investors." },
  { name: "Pro", price: "$30/mo", color: "#3680F0", unlocks: "Trading Career & Performance badges", desc: "Demonstrate your strategy and returns." },
  { name: "Expert", price: "$190/mo", color: "#E8A020", unlocks: "AUM, Investor Trust & Conduct badges", desc: "Full verification. Featured placement. Private network." },
];


function bandColor(score: number): string {
  if (score >= 750) return "#1AC96A";
  if (score >= 550) return "#3680F0";
  if (score >= 350) return "#E8A020";
  return "#526070";
}

function getBand(score: number): string {
  if (score >= 900) return "Elite";
  if (score >= 750) return "Expert";
  if (score >= 550) return "Established";
  if (score >= 350) return "Developing";
  if (score >= 150) return "Early Stage";
  return "Unranked";
}

export function Landing() {
  const [, navigate] = useLocation();
  const isMobile = useIsMobile();
  const px = isMobile ? "16px" : "48px";

  return (
    <div style={{ background: "#060809", minHeight: "100vh", color: "#EDF0F4" }}>
      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <Nav />

      {/* ── Hero ── */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        {/* Background photo */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <img
            src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&q=75"
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.07, filter: "saturate(0.5)" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #060809 40%, rgba(6,8,9,0.7) 100%)" }} />
        </div>

        <div style={{ position: "relative", zIndex: 1, padding: isMobile ? "56px 16px 48px" : "80px 48px 72px", maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "40px" : "80px", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#0ECFB0", letterSpacing: "1.5px", textTransform: "uppercase", background: "rgba(14,207,176,.08)", border: "1px solid rgba(14,207,176,.16)", padding: "4px 12px", borderRadius: "100px", display: "inline-flex", alignItems: "center", gap: "7px", marginBottom: "24px" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0ECFB0", animation: "pulse 2s infinite", display: "inline-block" }} />
              Vontra Registry · Launching Soon
            </div>
            <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "32px" : "56px", fontWeight: 800, lineHeight: 1.1, letterSpacing: isMobile ? "-1px" : "-2.5px", marginBottom: "22px" }}>
              Your track record,<br />
              <span style={{ color: "#0ECFB0" }}>independently verified.</span>
            </h1>
            <p style={{ fontSize: "15px", color: "#A8B8C4", lineHeight: 1.8, maxWidth: "480px", marginBottom: "32px", fontWeight: 300 }}>
              Vontra is a fund manager registry where verified track records help investors make more informed decisions. Join the waitlist for launch updates and early access.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button
                data-testid="btn-hero-get-started"
                onClick={() => navigate("/waitlist")}
                style={{ padding: "13px 24px", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer", border: "none", background: "#0ECFB0", color: "#060809", fontFamily: "'DM Sans',sans-serif", display: "flex", alignItems: "center", gap: "7px" }}
              >
                Get Started <ArrowRight size={15} />
              </button>
              <button
                data-testid="btn-hero-registry"
                onClick={() => navigate("/waitlist")}
                style={{ padding: "13px 24px", borderRadius: "10px", fontSize: "14px", fontWeight: 600, cursor: "pointer", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "#A8B8C4", fontFamily: "'DM Sans',sans-serif" }}
              >
                Preview Registry
              </button>
            </div>
            <div style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(3, auto)", gap: "0", columnGap: "24px" }}>
              {[
                { label: "Verified managers", val: "6" },
                { label: "Regulated partner brokers", val: "Growing" },
                { label: "Min. capital required", val: "$100" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "16px", fontWeight: 800, color: "#EDF0F4" }}>{s.val}</div>
                  <div style={{ fontSize: "11px", color: "#526070" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Registry Preview */}
          {!isMobile && (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ fontSize: "10px", fontWeight: 700, color: "#526070", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "4px" }}>Registry Preview</div>
              {DEMO_MANAGERS.map((m) => (
                <div key={m.name} style={{ background: "#0B1014", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px", padding: "14px 16px", display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: m.colorBg, border: `1px solid ${m.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "14px", color: m.color, flexShrink: 0 }}>{m.initials}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "13px", fontWeight: 700, display: "flex", alignItems: "center", gap: "7px", marginBottom: "3px" }}>
                      {m.name}
                      <span style={{ fontSize: "9px", fontWeight: 700, background: "rgba(14,207,176,0.08)", border: "1px solid rgba(14,207,176,0.18)", color: "#0ECFB0", padding: "1px 6px", borderRadius: "100px" }}>{m.badge}</span>
                    </div>
                    <div style={{ display: "flex", gap: "5px" }}>
                      {m.styles.map((s) => (
                        <span key={s} style={{ fontSize: "9px", fontWeight: 700, color: "#526070", background: "#151E28", padding: "1px 6px", borderRadius: "3px" }}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "14px", fontWeight: 800, color: "#EDF0F4" }}>{m.aum}</div>
                    <div style={{ fontSize: "9px", color: "#526070" }}>EST. AUM {m.aumYear}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "13px", fontWeight: 700, color: bandColor(m.score) }}>{m.score}</div>
                    <div style={{ fontSize: "9px", color: "#526070" }}>{getBand(m.score)}</div>
                  </div>
                </div>
              ))}
              <button onClick={() => navigate("/waitlist")} style={{ background: "none", border: "1px dashed rgba(14,207,176,0.2)", borderRadius: "10px", padding: "10px", color: "#0ECFB0", fontSize: "12px", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                View full Registry <ChevronRight size={13} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Trust bar ── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.055)", borderBottom: "1px solid rgba(255,255,255,0.055)", background: "#0B1014", padding: `12px ${px}`, display: "flex", gap: "28px", flexWrap: "wrap", alignItems: "center", justifyContent: "center" }}>
        {[
          { icon: ShieldCheck, label: "Document-verified track records" },
          { icon: BadgeCheck, label: "6 independent badge categories" },
          { icon: Users, label: "Investor-grade audits" },
          { icon: Lock, label: "EST. AUM — not live data" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "12px", color: "#8098A8" }}>
            <Icon size={14} color="#0ECFB0" />
            {label}
          </div>
        ))}
      </div>

      {/* ── How It Works ── */}
      <section style={{ padding: isMobile ? "0 16px 56px" : "0 48px 80px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div style={{ fontSize: "11px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px" }}>How It Works</div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "28px" : "38px", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.1 }}>
            From zero to verified in four steps
          </h2>
          <p style={{ fontSize: "13px", color: "#8098A8", marginTop: "12px" }}>A clear path from creating your account to attracting real investor capital.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4,1fr)", gap: "16px" }}>
          {HOW_IT_WORKS.map(({ step, icon: Icon, photo, title, desc }) => (
            <div key={step} style={{ background: "#0B1014", border: "1px solid rgba(255,255,255,0.055)", borderRadius: "14px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ position: "relative", height: "160px", overflow: "hidden", background: "#0D1620" }}>
                <img
                  src={photo}
                  alt={title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.65, filter: "saturate(0.7)" }}
                  loading="lazy"
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, #0B1014 100%)" }} />
                <div style={{ position: "absolute", top: "12px", left: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "30px", height: "30px", borderRadius: "8px", background: "rgba(14,207,176,0.15)", backdropFilter: "blur(4px)", border: "1px solid rgba(14,207,176,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={14} color="#0ECFB0" />
                  </div>
                  <span style={{ fontFamily: "'DM Mono',monospace", fontSize: "10px", color: "#0ECFB0", fontWeight: 700, background: "rgba(6,8,9,0.6)", backdropFilter: "blur(4px)", padding: "2px 7px", borderRadius: "4px" }}>{step}</span>
                </div>
              </div>
              <div style={{ padding: "18px 20px 22px" }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "14px", fontWeight: 700, marginBottom: "8px", lineHeight: 1.3 }}>{title}</div>
                <p style={{ fontSize: "12px", color: "#8098A8", lineHeight: 1.7, margin: 0 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button
            onClick={() => navigate("/waitlist")}
            style={{ padding: "13px 28px", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer", border: "none", background: "#0ECFB0", color: "#060809", fontFamily: "'DM Sans',sans-serif", display: "inline-flex", alignItems: "center", gap: "8px" }}
          >
            Create Your Account <ArrowRight size={15} />
          </button>
          <p style={{ fontSize: "12px", color: "#526070", marginTop: "10px" }}>Starter plan is free. No credit card required.</p>
        </div>
      </section>

      {/* ── Impact Photo Banner ── */}
      <section style={{ position: "relative", overflow: "hidden", margin: "0", height: isMobile ? "220px" : "280px" }}>
        <img
          src="https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=1600&q=75"
          alt="Financial markets"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", filter: "saturate(0.5) brightness(0.35)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(6,8,9,0.9) 0%, rgba(6,8,9,0.5) 60%, rgba(6,8,9,0.3) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: `0 ${px}`, maxWidth: "1280px", margin: "0 auto" }}>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "22px" : "32px", fontWeight: 800, letterSpacing: "-0.8px", lineHeight: 1.2, marginBottom: "12px" }}>
              Verification that investors<br />actually trust.
            </div>
            <p style={{ fontSize: "13px", color: "#8098A8", maxWidth: "400px", lineHeight: 1.7 }}>
              Every badge is backed by submitted documents — not self-reported data. EST. AUM is sourced from approved broker statements.
            </p>
          </div>
        </div>
      </section>

      {/* ── Subscription Plans ── */}
      {/* <section style={{ padding: isMobile ? "40px 16px 56px" : "56px 48px 80px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ fontSize: "11px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px" }}>Subscription Plans</div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "26px" : "34px", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.1, marginBottom: "10px" }}>
            Unlock more as your track record grows
          </h2>
          <p style={{ fontSize: "13px", color: "#8098A8", maxWidth: "440px", margin: "0 auto" }}>Badges earned are permanent — even if your plan lapses, your verified history stays.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4,1fr)", gap: "12px" }}>
          {PLANS.map((plan) => (
            <div key={plan.name} style={{ background: "#0B1014", border: `1px solid ${plan.color}22`, borderRadius: "14px", padding: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "13px", fontWeight: 800, color: plan.color }}>{plan.name}</span>
                <span style={{ fontFamily: "'DM Mono',monospace", fontSize: "12px", fontWeight: 700, color: plan.price === "Free" ? "#1AC96A" : "#EDF0F4" }}>{plan.price}</span>
              </div>
              <div style={{ fontSize: "11px", fontWeight: 600, color: plan.color, background: `${plan.color}10`, border: `1px solid ${plan.color}18`, borderRadius: "6px", padding: "5px 8px", marginBottom: "10px" }}>{plan.unlocks}</div>
              <p style={{ fontSize: "11px", color: "#526070", lineHeight: 1.6, margin: 0 }}>{plan.desc}</p>
            </div>
          ))}
        </div>
      </section> */}

      {/* ── Broker Partner Section ── */}
      <section style={{ borderTop: "1px solid rgba(255,255,255,0.055)", borderBottom: "1px solid rgba(255,255,255,0.055)", background: "#0B1014" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: isMobile ? "48px 16px" : "64px 48px", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "40px" : "64px", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "16px" }}>Broker Partners</div>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "26px" : "32px", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.15, marginBottom: "16px" }}>
              Ready to integrate<br />your broker platform?
            </h2>
            <p style={{ fontSize: "13px", color: "#8098A8", lineHeight: 1.8, maxWidth: "440px", marginBottom: "24px" }}>
              Vontra provides regulated brokers with a verified manager registry, co-branded assets, IB referral links, and a full partner portal — ready the day your agreement is signed.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "24px" }}>
              {[
                { title: "Webhook API", desc: "Real-time account events via POST callbacks." },
                { title: "Demo data", desc: "Pre-seeded profiles for broker pitch demos." },
                { title: "Co-branded pages", desc: "Registry embeds with your IB referral links." },
                { title: "Partner portal", desc: "Dedicated metrics dashboard and onboarding." },
              ].map((f) => (
                <div key={f.title} style={{ background: "#060809", border: "1px solid rgba(255,255,255,0.055)", borderRadius: "10px", padding: "13px" }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "12px", fontWeight: 700, marginBottom: "4px", color: "#EDF0F4" }}>{f.title}</div>
                  <p style={{ fontSize: "10px", color: "#526070", lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
                </div>
              ))}
            </div>
            <a
              href="mailto:stanleyavre@vontra.capital"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "11px 22px", borderRadius: "9px", border: "1px solid rgba(14,207,176,0.25)", background: "rgba(14,207,176,0.06)", color: "#0ECFB0", fontWeight: 700, fontSize: "13px", textDecoration: "none", fontFamily: "'DM Sans',sans-serif" }}
            >
              Contact Partner Team <ArrowRight size={13} />
            </a>
          </div>

          {/* Real photo on the right */}
          {!isMobile && (
            <div style={{ position: "relative", borderRadius: "20px", overflow: "hidden", height: "420px" }}>
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
                alt="Broker partnership"
                style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.6) brightness(0.6)" }}
                loading="lazy"
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(14,207,176,0.08) 0%, transparent 60%)" }} />
              <div style={{ position: "absolute", bottom: "24px", left: "24px", right: "24px" }}>
                <div style={{ background: "rgba(6,8,9,0.85)", backdropFilter: "blur(12px)", border: "1px solid rgba(14,207,176,0.15)", borderRadius: "12px", padding: "16px 20px" }}>
                  <div style={{ fontSize: "11px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "6px" }}>Regulatory-ready</div>
                  <div style={{ fontSize: "13px", color: "#EDF0F4", lineHeight: 1.5 }}>Built for FCA, CySEC, and FSCA-regulated brokers. KYC-compatible manager profiles from day one.</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Final CTA with background photo ── */}
      <section style={{ position: "relative", overflow: "hidden", padding: isMobile ? "64px 16px" : "96px 48px", textAlign: "center" }}>
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=75"
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%", filter: "saturate(0.3) brightness(0.15)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(14,207,176,0.04) 0%, #060809 70%)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "640px", margin: "0 auto" }}>
          <div style={{ fontSize: "11px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "16px" }}>Early Access</div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "28px" : "40px", fontWeight: 800, letterSpacing: "-1.5px", lineHeight: 1.15, marginBottom: "16px" }}>
            Be first on the Registry.
          </h2>
          <p style={{ fontSize: "14px", color: "#8098A8", lineHeight: 1.8, marginBottom: "32px", maxWidth: "480px", margin: "0 auto 32px" }}>
            Join the waitlist. Prepare your profile. Get ready to be discovered by investors.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("/waitlist")}
              style={{ padding: "15px 36px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, cursor: "pointer", border: "none", background: "#0ECFB0", color: "#060809", fontFamily: "'DM Sans',sans-serif", display: "inline-flex", alignItems: "center", gap: "8px" }}
            >
              Get Started <ArrowRight size={15} />
            </button>
            <button
              onClick={() => navigate("/waitlist")}
              style={{ padding: "15px 28px", borderRadius: "10px", fontSize: "15px", fontWeight: 600, cursor: "pointer", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "#A8B8C4", fontFamily: "'DM Sans',sans-serif" }}
            >
              Sign In
            </button>
          </div>
          <p style={{ fontSize: "11px", color: "#3A5060", marginTop: "14px" }}>Starter plan is free. No credit card required.</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
