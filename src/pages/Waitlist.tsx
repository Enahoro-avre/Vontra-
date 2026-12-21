import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, LoaderCircle, Mail, ShieldCheck, Sparkles, X } from "lucide-react";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID || "xdeagjll";

export function Waitlist() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const normalizedEmail = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      setError("Enter a valid email address to join the waitlist.");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: normalizedEmail, source: "Vontra website waitlist" }),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.errors?.[0]?.message || "We couldn't submit your email. Please try again.");
      }
      setStatus("success");
    } catch (submissionError) {
      setStatus("error");
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <div className="waitlist-page">
      <Nav />
      <main className="waitlist-main">
        <div className="waitlist-glow waitlist-glow-one" />
        <div className="waitlist-glow waitlist-glow-two" />
        <div className="waitlist-layout">
          <section className="waitlist-copy">
            <button className="back-home" onClick={() => navigate("/")}><ArrowLeft size={15} /> Back to home</button>
            <div className="waitlist-eyebrow"><span className="live-dot" /> EARLY ACCESS · VONTRA REGISTRY</div>
            <h1>Your track record<br />deserves to be <span>seen.</span></h1>
            <p className="waitlist-lede">Be among the first to experience a more transparent way to showcase verified financial track records and connect with a wider investor audience.</p>
            <div className="waitlist-benefits">
              <div><span><Check size={15} /></span><p><strong>Early access</strong> — get notified when Vontra opens its doors.</p></div>
              <div><span><Check size={15} /></span><p><strong>Product updates</strong> — follow the features taking shape.</p></div>
              <div><span><Check size={15} /></span><p><strong>First to know</strong> — receive launch announcements directly.</p></div>
            </div>
            <div className="waitlist-trust"><ShieldCheck size={16} /> Your email stays private. No spam, just meaningful updates.</div>
          </section>

          <section className="waitlist-panel">
            <div className="waitlist-photo" role="img" aria-label="Modern financial district skyline at dusk">
              <div className="photo-overlay" />
              <div className="photo-caption"><span className="photo-icon"><Sparkles size={16} /></span><div><strong>A clearer picture of performance.</strong><small>Trust built on evidence, not promises.</small></div></div>
            </div>
            <div className="waitlist-form-wrap">
              <div className="form-kicker">THE NEXT CHAPTER STARTS HERE</div>
              <h2>Get on the list.</h2>
              <p className="form-description">Leave your email and we'll let you know when early access is available.</p>
              <form onSubmit={handleSubmit} className="waitlist-form" noValidate>
                <label htmlFor="waitlist-email">Email address</label>
                <div className="email-input-wrap"><Mail size={18} /><input id="waitlist-email" type="email" name="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(event) => { setEmail(event.target.value); if (status === "error") setStatus("idle"); }} required /></div>
                {status === "error" && <p className="form-error" role="alert">{error}</p>}
                <button className="waitlist-submit" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? <><LoaderCircle className="spin" size={17} /> Joining...</> : <>Join the waitlist <ArrowUpRight size={17} /></>}
                </button>
              </form>
              <p className="privacy-note"><ShieldCheck size={14} /> By joining, you agree to receive occasional Vontra launch updates.</p>
              <div className="waitlist-footnote"><span /> No payment required <span /> No commitment <span /> Unsubscribe anytime</div>
            </div>
          </section>
        </div>
      </main>
      <Footer />

      {status === "success" && (
        <div className="success-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) { setStatus("idle"); setEmail(""); } }}>
          <section className="success-modal" role="dialog" aria-modal="true" aria-labelledby="success-title">
            <button className="success-close" onClick={() => { setStatus("idle"); setEmail(""); }} aria-label="Close confirmation"><X size={18} /></button>
            <div className="success-icon"><CheckCircle2 size={34} /></div>
            <div className="success-kicker">YOU'RE ON THE LIST</div>
            <h2 id="success-title">Email received.</h2>
            <p>Thanks for your interest in Vontra. Your email has been submitted successfully. We'll be in touch when there's news to share.</p>
            <div className="submitted-email"><Mail size={16} /> {email}</div>
            <button className="success-done" onClick={() => { setStatus("idle"); setEmail(""); }}>Back to Vontra <ArrowUpRight size={16} /></button>
          </section>
        </div>
      )}

      <style>{`
        .waitlist-page{min-height:100vh;background:#060809;color:#edf0f4;font-family:'DM Sans',sans-serif;overflow:hidden}
        .waitlist-main{position:relative;padding:54px clamp(18px,5vw,76px) 82px;isolation:isolate}
        .waitlist-glow{position:absolute;z-index:-1;pointer-events:none;border-radius:50%;filter:blur(90px);opacity:.16}
        .waitlist-glow-one{width:480px;height:480px;background:#0ecfb0;top:30px;left:-300px}.waitlist-glow-two{width:380px;height:380px;background:#1c6b9b;right:-220px;bottom:0}
        .waitlist-layout{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:1fr minmax(390px,.86fr);gap:clamp(44px,7vw,110px);align-items:center;min-height:640px}
        .back-home{display:inline-flex;align-items:center;gap:8px;border:0;background:transparent;color:#8295a1;padding:0;margin-bottom:48px;font:500 13px 'DM Sans',sans-serif;cursor:pointer;transition:color .2s}.back-home:hover{color:#0ecfb0}
        .waitlist-eyebrow{display:flex;align-items:center;gap:9px;color:#0ecfb0;font-size:10px;font-weight:800;letter-spacing:1.8px;margin-bottom:22px}.live-dot{width:7px;height:7px;border-radius:50%;background:#0ecfb0;box-shadow:0 0 14px #0ecfb0}
        .waitlist-copy h1{font:800 clamp(42px,5.6vw,68px)/1.04 'Syne',sans-serif;letter-spacing:-3px;margin:0 0 24px}.waitlist-copy h1 span{color:#0ecfb0}
        .waitlist-lede{max-width:510px;color:#9babb6;font-size:15px;line-height:1.9;margin:0 0 32px;font-weight:300}
        .waitlist-benefits{display:grid;gap:17px}.waitlist-benefits>div{display:flex;align-items:flex-start;gap:12px;color:#9babb6;font-size:13px;line-height:1.65}.waitlist-benefits span{width:23px;height:23px;flex:none;display:grid;place-items:center;border:1px solid rgba(14,207,176,.25);background:rgba(14,207,176,.08);border-radius:50%;color:#0ecfb0}.waitlist-benefits p{margin:1px 0 0}.waitlist-benefits strong{color:#e5edf0;font-weight:700}
        .waitlist-trust{display:flex;align-items:center;gap:9px;color:#637783;font-size:11px;margin-top:38px}.waitlist-trust svg{color:#0ecfb0}
        .waitlist-panel{background:#0b1014;border:1px solid rgba(255,255,255,.085);border-radius:20px;overflow:hidden;box-shadow:0 30px 100px rgba(0,0,0,.34)}
        .waitlist-photo{height:205px;position:relative;background-image:url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=85');background-size:cover;background-position:center 48%}.photo-overlay{position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,10,12,.68),rgba(4,10,12,.05)),linear-gradient(0deg,rgba(6,8,9,.72),transparent 75%)}
        .photo-caption{position:absolute;left:24px;right:24px;bottom:20px;display:flex;align-items:center;gap:12px}.photo-icon{width:36px;height:36px;display:grid;place-items:center;border-radius:10px;background:rgba(14,207,176,.16);border:1px solid rgba(14,207,176,.3);color:#37e5c7}.photo-caption strong,.photo-caption small{display:block}.photo-caption strong{font:700 13px 'Syne',sans-serif;color:#f0f5f5}.photo-caption small{font-size:11px;color:#b2c0c5;margin-top:4px}
        .waitlist-form-wrap{padding:32px clamp(23px,4vw,40px) 30px}.form-kicker{font-size:9px;font-weight:800;letter-spacing:1.8px;color:#0ecfb0;margin-bottom:11px}.waitlist-form-wrap h2{font:800 30px 'Syne',sans-serif;letter-spacing:-.8px;margin:0 0 8px}.form-description{font-size:13px;color:#8496a2;line-height:1.7;margin:0 0 25px}.waitlist-form{display:grid;gap:10px}.waitlist-form label{font-size:11px;color:#c2cdd2;font-weight:700}.email-input-wrap{height:51px;display:flex;align-items:center;gap:11px;padding:0 14px;border:1px solid rgba(255,255,255,.12);border-radius:9px;background:#101820;color:#657984;transition:border .2s,box-shadow .2s}.email-input-wrap:focus-within{border-color:#0ecfb0;box-shadow:0 0 0 3px rgba(14,207,176,.09)}.email-input-wrap input{width:100%;height:100%;border:0;outline:0;background:transparent;color:#edf0f4;font:14px 'DM Sans',sans-serif}.email-input-wrap input::placeholder{color:#586976}
        .waitlist-submit{height:51px;display:flex;align-items:center;justify-content:center;gap:9px;margin-top:6px;border:0;border-radius:9px;background:#0ecfb0;color:#06100e;font:800 13px 'DM Sans',sans-serif;cursor:pointer;transition:transform .2s,background .2s}.waitlist-submit:hover:not(:disabled){background:#20e4c4;transform:translateY(-1px)}.waitlist-submit:disabled{opacity:.65;cursor:wait}.spin{animation:waitlist-spin 1s linear infinite}@keyframes waitlist-spin{to{transform:rotate(360deg)}}
        .form-error{margin:0;color:#ff7d88;font-size:11px;line-height:1.5}.privacy-note{display:flex;align-items:center;gap:7px;color:#687c87;font-size:10px;line-height:1.6;margin:17px 0 20px}.privacy-note svg{color:#0ecfb0;flex:none}.waitlist-footnote{display:flex;justify-content:center;align-items:center;gap:9px;flex-wrap:wrap;color:#637783;font-size:9px}.waitlist-footnote span{width:3px;height:3px;border-radius:50%;background:#0ecfb0}
        .success-backdrop{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:20px;background:rgba(0,5,7,.78);backdrop-filter:blur(12px);animation:success-fade .2s ease-out}@keyframes success-fade{from{opacity:0}to{opacity:1}}.success-modal{position:relative;width:min(100%,430px);padding:42px 34px 34px;text-align:center;border:1px solid rgba(14,207,176,.22);border-radius:20px;background:linear-gradient(145deg,#101b1d,#0a1014 65%);box-shadow:0 30px 100px rgba(0,0,0,.55)}.success-close{position:absolute;right:15px;top:15px;width:32px;height:32px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.1);border-radius:8px;background:transparent;color:#8295a1;cursor:pointer}.success-icon{width:66px;height:66px;margin:0 auto 21px;display:grid;place-items:center;border-radius:50%;background:rgba(14,207,176,.12);color:#0ecfb0;border:1px solid rgba(14,207,176,.25)}.success-kicker{color:#0ecfb0;font-size:9px;font-weight:800;letter-spacing:2px}.success-modal h2{font:800 30px 'Syne',sans-serif;margin:10px 0}.success-modal>p{color:#9aabb5;font-size:13px;line-height:1.8;margin:0 auto 20px;max-width:330px}.submitted-email{display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border:1px solid rgba(255,255,255,.08);border-radius:9px;background:rgba(255,255,255,.03);color:#d9e4e7;font-size:12px;overflow-wrap:anywhere}.submitted-email svg{color:#0ecfb0;flex:none}.success-done{width:100%;height:47px;margin-top:20px;display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:9px;background:#0ecfb0;color:#06100e;font:800 12px 'DM Sans',sans-serif;cursor:pointer}
        @media(max-width:900px){.waitlist-layout{grid-template-columns:1fr;max-width:620px;gap:36px;min-height:0}.waitlist-main{padding-top:35px}.back-home{margin-bottom:35px}.waitlist-copy h1{font-size:clamp(42px,9vw,62px)}}
        @media(max-width:520px){.waitlist-main{padding:28px 16px 55px}.waitlist-copy h1{letter-spacing:-2px}.waitlist-lede{font-size:14px}.waitlist-photo{height:165px}.waitlist-form-wrap{padding:26px 20px}.waitlist-footnote{gap:6px}.success-modal{padding:38px 22px 24px}}
      `}</style>
    </div>
  );
}
