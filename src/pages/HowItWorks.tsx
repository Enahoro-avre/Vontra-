import { useState } from "react";
import { useLocation } from "wouter";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { useIsMobile } from "../hooks/useIsMobile";
import { ArrowRight } from "lucide-react";

const investorSteps = [
  { title: "Browse verified managers", desc: "Filter by asset class, Vontra Score, risk tolerance, and fee structure." },
  { title: "Review track records", desc: "Review performance information and supporting documents submitted for verification." },
  { title: "Make an informed decision", desc: "Use verified information as one input in your own due diligence before deciding whether to engage with a manager." },
  { title: "Stay informed", desc: "Follow the manager’s published updates and ask questions before making any investment decision." },
];

const managerSteps = [
  { title: "Create your manager account", desc: "Basic information and password setup. Starter plan is free." },
  { title: "Verify your identity", desc: "The planned verification process begins with identity information and supporting documents. Account submission and review are not connected in this frontend preview." },
  { title: "Upload a broker statement", desc: "Provide a broker statement and supporting information for review. Verification and Registry publication will depend on the review process being operational." },
  { title: "Provide supporting records", desc: "Submit broker statements and other supporting documents for review. Direct broker connections are planned for a future release." },
  { title: "Go live on the Registry", desc: "Once the relevant checks and publication workflow are available, an approved profile can be prepared for the Registry." },
];

const pillars = [
  {
    tier: "Tier 1",
    name: "Identity & Existence",
    photo: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=480&q=80",
    desc: "The first layer focuses on identity and basic fund information. It establishes who is behind a profile and what is being presented for review.",
  },
  {
    tier: "Tier 2",
    name: "Broker History & Trade Evidence",
    photo: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=480&q=80",
    desc: "Broker statements and supporting trade evidence help reviewers assess a manager’s history. Direct broker connections are planned for a future release.",
  },
  {
    tier: "Tier 3",
    name: "Performance, AUM & Conduct",
    photo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=480&q=80",
    desc: "Additional evidence, performance history, and conduct information can contribute to a more complete profile. Scoring criteria should be published transparently as the product matures.",
  },
];

const faqs = [
  { q: "Is my capital safe?", a: "Vontra is a track-record and discovery platform, not a bank or custodian. Any investment arrangement is separate from the website and should be assessed independently. Never send funds to Vontra." },
  { q: "What's the minimum investment?", a: "This preview does not set or process investment minimums. Any minimum, eligibility requirement, or investment arrangement must be confirmed directly with the relevant manager and service provider." },
  { q: "How is performance data verified?", a: "Verification is based on supporting broker documentation and review processes. Direct read-only broker connections are planned; until they are available, do not assume data is being synced automatically." },
  { q: "How are manager fees charged?", a: "Fee structures vary by manager and must be disclosed before any investment decision. This website does not currently calculate, collect, or process management or performance fees." },
  { q: "Can I withdraw my investment?", a: "This website does not hold or process investor funds, so it cannot process withdrawals. Any withdrawal terms are set by the separate investment arrangement and its provider." },
  { q: "What countries are supported?", a: "Availability has not yet been enabled through this frontend preview. Access requirements and supported countries will be confirmed as the product launches." },
];

export function HowItWorks() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [, navigate] = useLocation();
  const isMobile = useIsMobile();
  const px = isMobile ? "16px" : "48px";

  return (
    <div style={{ background: "#060809", minHeight: "100vh", color: "#EDF0F4" }}>
      <Nav />

      {/* Hero with background photo */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&q=75"
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.3) brightness(0.15)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(6,8,9,0.5) 0%, #060809 100%)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "720px", margin: "0 auto", textAlign: "center", padding: isMobile ? "56px 16px 48px" : "72px 48px 60px" }}>
          <div style={{ fontSize: "10px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "6px" }}>— How It Works</div>
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "30px" : "40px", fontWeight: 800, letterSpacing: "-1.5px", marginBottom: "16px", lineHeight: 1.1 }}>Built on skin in the game,<br />not promises</h1>
          <p style={{ fontSize: isMobile ? "14px" : "15px", color: "#A8B8C4", lineHeight: 1.8, fontWeight: 300 }}>
            Vontra creates trust through verified track records. The goal is to make supporting evidence easier to review. Verification status should be read alongside the documents and methodology behind each record.
          </p>
        </div>
      </section>

      {/* Steps — For Investors + For Managers */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.055)", borderBottom: "1px solid rgba(255,255,255,0.055)" }}>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr" }}>
          {/* Investors */}
          <div style={{ borderRight: isMobile ? "none" : "1px solid rgba(255,255,255,0.055)", borderBottom: isMobile ? "1px solid rgba(255,255,255,0.055)" : "none" }}>
            <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80"
                alt="Investors"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%", filter: "saturate(0.5) brightness(0.5)" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 30%, #060809 100%)" }} />
              <div style={{ position: "absolute", bottom: "20px", left: px }}>
                <div style={{ fontSize: "10px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "6px" }}>For Investors</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "18px" : "22px", fontWeight: 800, letterSpacing: "-0.5px" }}>Find managers you can trust</div>
              </div>
            </div>
            <div style={{ padding: isMobile ? "24px 16px 32px" : "32px 48px 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {investorSteps.map((step, i) => (
                  <div key={i} style={{ display: "flex", gap: "14px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "rgba(14,207,176,0.1)", border: "1px solid rgba(14,207,176,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontSize: "13px", fontWeight: 800, color: "#0ECFB0", flexShrink: 0, marginTop: "1px" }}>
                      {i + 1}
                    </div>
                    <div>
                      <strong style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "4px", color: "#EDF0F4" }}>{step.title}</strong>
                      <p style={{ fontSize: "12px", color: "#8098A8", lineHeight: 1.65, margin: 0 }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Fund Managers */}
          <div>
            <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
                alt="Fund Managers"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", filter: "saturate(0.5) brightness(0.5)" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 30%, #060809 100%)" }} />
              <div style={{ position: "absolute", bottom: "20px", left: px }}>
                <div style={{ fontSize: "10px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "6px" }}>For Fund Managers</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "18px" : "22px", fontWeight: 800, letterSpacing: "-0.5px" }}>Let your results do the talking</div>
              </div>
            </div>
            <div style={{ padding: isMobile ? "24px 16px 32px" : "32px 48px 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {managerSteps.map((step, i) => (
                  <div key={i} style={{ display: "flex", gap: "14px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "rgba(14,207,176,0.1)", border: "1px solid rgba(14,207,176,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontSize: "13px", fontWeight: 800, color: "#0ECFB0", flexShrink: 0, marginTop: "1px" }}>
                      {i + 1}
                    </div>
                    <div>
                      <strong style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "4px", color: "#EDF0F4" }}>{step.title}</strong>
                      <p style={{ fontSize: "12px", color: "#8098A8", lineHeight: 1.65, margin: 0 }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vontra Score — photo cards */}
      <div style={{ background: "#0B1014", borderTop: "1px solid rgba(255,255,255,0.055)", borderBottom: "1px solid rgba(255,255,255,0.055)", padding: isMobile ? "40px 16px" : "56px 48px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "22px" : "24px", fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "8px", textAlign: "center" }}>How the Vontra Score works</h2>
          <p style={{ fontSize: "13px", color: "#A8B8C4", textAlign: "center", marginBottom: "36px" }}>The more verified you are, the higher your score. Top-ranked managers have completed every verification tier.</p>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: "16px" }}>
            {pillars.map((p) => (
              <div key={p.name} style={{ background: "#060809", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", overflow: "hidden" }}>
                <div style={{ position: "relative", height: "140px", overflow: "hidden" }}>
                  <img
                    src={p.photo}
                    alt={p.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.55, filter: "saturate(0.6)" }}
                    loading="lazy"
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 30%, #060809 100%)" }} />
                  <div style={{ position: "absolute", top: "12px", right: "14px", fontFamily: "'DM Mono',monospace", fontSize: "11px", fontWeight: 700, color: "#0ECFB0", background: "rgba(6,8,9,0.7)", backdropFilter: "blur(4px)", border: "1px solid rgba(14,207,176,0.25)", padding: "3px 9px", borderRadius: "100px" }}>{p.tier}</div>
                </div>
                <div style={{ padding: "16px 22px 22px" }}>
                  <div style={{ fontSize: "14px", fontWeight: 700, marginBottom: "8px", color: "#EDF0F4" }}>{p.name}</div>
                  <div style={{ fontSize: "12px", color: "#8098A8", lineHeight: 1.65 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: isMobile ? "40px 16px" : "56px 48px" }}>
        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "20px" : "22px", fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "24px", textAlign: "center" }}>Frequently asked questions</div>
        {faqs.map((faq, i) => (
          <div
            key={i}
            data-testid={`faq-item-${i}`}
            style={{ border: "1px solid rgba(255,255,255,0.055)", borderRadius: "11px", marginBottom: "10px", overflow: "hidden" }}
          >
            <div
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", transition: "background .15s", background: openFaq === i ? "rgba(14,207,176,0.03)" : "transparent" }}
              data-testid={`faq-toggle-${i}`}
            >
              <span>{faq.q}</span>
              <span style={{ fontSize: "16px", color: "#0ECFB0", flexShrink: 0, transition: "transform .2s", display: "inline-block", transform: openFaq === i ? "rotate(45deg)" : "none" }}>+</span>
            </div>
            {openFaq === i && (
              <div style={{ padding: "0 20px 16px", fontSize: "13px", color: "#A8B8C4", lineHeight: 1.7 }}>
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* CTA */}
      <section style={{ position: "relative", overflow: "hidden", padding: isMobile ? "56px 16px" : "72px 48px", textAlign: "center" }}>
        <img
          src="https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=1600&q=75"
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.3) brightness(0.12)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(14,207,176,0.05) 0%, #060809 65%)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "560px", margin: "0 auto" }}>
          <div style={{ fontSize: "11px", fontWeight: 700, color: "#0ECFB0", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "14px" }}>Get Early Access</div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? "26px" : "32px", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.2, marginBottom: "14px" }}>
            Ready to build your track record?
          </h2>
          <p style={{ fontSize: "14px", color: "#8098A8", lineHeight: 1.8, marginBottom: "28px" }}>Create an account to start preparing your profile and learn about the verification process.</p>
          <button
            onClick={() => navigate("/waitlist")}
            style={{ padding: "14px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, cursor: "pointer", border: "none", background: "#0ECFB0", color: "#060809", fontFamily: "'DM Sans',sans-serif", display: "inline-flex", alignItems: "center", gap: "8px" }}
          >
            Create Your Account <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
