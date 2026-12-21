import { useLocation } from "wouter";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { useIsMobile } from "../hooks/useIsMobile";

const plans = [
  {
    name: "Starter",
    price: "Free",
    desc: "List your track record and get discovered by investors — no cost, no commitment.",
    features: [
      "Registry listing",
      "Verified track record",
      "Investor discovery",
      "Monthly performance report",
      "Community access",
    ],
    cta: "Start for Free",
    featured: false,
    badge: null,
  },
  {
    name: "Growth",
    price: "$9/mo",
    desc: "Start receiving direct messages from investors interested in your fund.",
    features: [
      "Everything in Starter",
      "Receive investor messaging",
    ],
    cta: "Get Growth",
    featured: false,
    badge: null,
  },
  {
    name: "Pro",
    price: "$30/mo",
    desc: "Go on the offensive — reach out to investors who've already viewed your profile.",
    features: [
      "Everything in Growth",
      "Message investors who viewed your profile",
      "API data access",
    ],
    cta: "Get Pro",
    featured: true,
    badge: "Most Popular",
  },
  {
    name: "Expert",
    price: "$190/mo",
    desc: "Maximum visibility and network access for managers ready to scale AUM aggressively.",
    features: [
      "Everything in Pro",
      "Featured in investor emails",
      "Fund managers network",
      "Exclusive top manager monthly reports",
    ],
    cta: "Get Expert",
    featured: false,
    badge: null,
  },
];


export function BuildTrackRecord() {
  const [, navigate] = useLocation();
  const isMobile = useIsMobile();

  return (
    <div style={{ background: "#060809", minHeight: "100vh", color: "#EDF0F4" }}>
      <Nav />

      {/* Hero */}
      <div style={{ textAlign: "center", padding: isMobile ? "40px 16px 32px" : "56px 48px 44px", maxWidth: "700px", margin: "0 auto" }}>
        <div style={{ fontSize: "10px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "6px" }}>— Build Track Record</div>
        <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "28px" : "40px", fontWeight: 800, letterSpacing: "-1.5px", lineHeight: 1.1, marginBottom: "14px" }}>
          Your track record<br />is your fundraising engine
        </h1>
        <p style={{ fontSize: isMobile ? "14px" : "15px", color: "#A8B8C4", lineHeight: 1.8, fontWeight: 300 }}>
          Stop pitching investors with spreadsheets. Let your live, verified results do the work. <strong style={{ color: "#EDF0F4", fontWeight: 500 }}>Start with as little as $100 of your own capital.</strong>
        </p>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "12px", marginTop: "24px" }}>
          <button
            data-testid="btn-start-manager"
            onClick={() => navigate("/waitlist")}
            style={{ padding: "12px 22px", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer", border: "none", background: "#0ECFB0", color: "#060809", fontFamily: "'DM Sans',sans-serif" }}
          >
            Start Building →
          </button>
          <button
            onClick={() => navigate("/how-it-works")}
            style={{ padding: "12px 22px", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "#A8B8C4", fontFamily: "'DM Sans',sans-serif" }}
          >
            How It Works
          </button>
        </div>
      </div>

      {/* Plans grid */}
      <div style={{ maxWidth: "1160px", margin: "0 auto", padding: isMobile ? "0 16px 40px" : "0 48px 48px", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4,1fr)", gap: isMobile ? "10px" : "14px" }}>
        {plans.map((plan) => (
          <div
            key={plan.name}
            data-testid={`plan-${plan.name.toLowerCase()}`}
            style={{
              background: plan.featured ? "rgba(14,207,176,0.03)" : "#0B1014",
              border: plan.featured ? "1px solid rgba(14,207,176,0.3)" : "1px solid rgba(255,255,255,0.055)",
              borderRadius: "16px",
              padding: isMobile ? "18px 14px" : "24px 22px",
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {plan.badge && (
              <div style={{ position: "absolute", top: "-1px", left: "50%", transform: "translateX(-50%)", background: "#0ECFB0", color: "#060809", fontSize: "9px", fontWeight: 800, padding: "3px 10px", borderRadius: "0 0 8px 8px", letterSpacing: "0.5px", whiteSpace: "nowrap" }}>
                {plan.badge}
              </div>
            )}
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "12px", fontWeight: 700, color: plan.featured ? "#0ECFB0" : "#8098A8", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>{plan.name}</div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "22px" : "30px", fontWeight: 800, color: plan.featured ? "#14E8C6" : "#EDF0F4", letterSpacing: "-1px", lineHeight: 1, marginBottom: "4px" }}>
              {plan.price === "Free" ? "Free" : plan.price.replace("/mo", "")}
              {plan.price !== "Free" && <span style={{ fontSize: "12px", color: "#526070", fontFamily: "'DM Sans',sans-serif", fontWeight: 400, letterSpacing: 0 }}>/mo</span>}
            </div>
            <div style={{ fontSize: "11px", color: "#526070", lineHeight: 1.6, marginBottom: "14px", marginTop: "6px" }}>{plan.desc}</div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "7px", marginBottom: "16px" }}>
              {plan.features.map((f) => (
                <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: "7px", fontSize: "11px", color: f.startsWith("Everything") ? "#526070" : "#A8B8C4" }}>
                  <div style={{ width: "14px", height: "14px", borderRadius: "50%", background: f.startsWith("Everything") ? "rgba(255,255,255,0.04)" : "rgba(14,207,176,0.1)", border: f.startsWith("Everything") ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(14,207,176,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8px", color: f.startsWith("Everything") ? "#526070" : "#0ECFB0", flexShrink: 0, marginTop: "1px" }}>✓</div>
                  {f}
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate("/waitlist")}
              data-testid={`btn-plan-${plan.name.toLowerCase()}`}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "9px",
                fontSize: "12px",
                fontWeight: 700,
                cursor: "pointer",
                border: plan.featured ? "none" : "1px solid rgba(255,255,255,0.1)",
                background: plan.featured ? "#0ECFB0" : "transparent",
                color: plan.featured ? "#060809" : "#A8B8C4",
                fontFamily: "'DM Sans',sans-serif",
                marginTop: "auto",
              }}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      <p style={{ maxWidth: "900px", margin: "0 auto 36px", padding: isMobile ? "0 16px" : "0 48px", textAlign: "center", color: "#526070", fontSize: "11px", lineHeight: 1.7 }}>
        Plan names, prices and feature descriptions are indicative product information and may change. This website preview does not currently process subscriptions or provide live broker integrations.
      </p>

      {/* Broker Integrations — Coming Soon */}
      <div style={{ background: "#0B1014", borderTop: "1px solid rgba(255,255,255,0.055)", borderBottom: "1px solid rgba(255,255,255,0.055)", padding: isMobile ? "32px 16px" : "40px 48px" }}>
        <div style={{ maxWidth: "1060px", margin: "0 auto", textAlign: "center" }}>
          <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "18px" : "20px", fontWeight: 800, marginBottom: "8px" }}>Broker integrations</h3>
          <p style={{ fontSize: "13px", color: "#526070", lineHeight: 1.6, marginBottom: "20px" }}>We're building direct connections to regulated brokers. Verified performance data, read-only access.</p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(14,207,176,0.06)", border: "1px solid rgba(14,207,176,0.15)", borderRadius: "100px", padding: "8px 20px" }}>
            <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#0ECFB0", opacity: 0.7 }} />
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: "12px", fontWeight: 600, color: "#0ECFB0", letterSpacing: "0.5px" }}>Coming Soon</span>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
