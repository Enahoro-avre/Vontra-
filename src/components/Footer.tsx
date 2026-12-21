import { useLocation } from "wouter";
import { ArrowUpRight, Mail } from "lucide-react";

const platformLinks = [
  { label: "How it works", path: "/how-it-works" },
  { label: "Build your track record", path: "/build-track-record" },
];
const companyLinks = [{ label: "About Vontra", path: "/about" }];

export function Footer() {
  const [, navigate] = useLocation();
  const go = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <div>
          <div className="footer-eyebrow">Make your work easier to evaluate</div>
          <h2>Let the evidence speak.</h2>
          <p>Build a clearer profile around your identity, experience and supporting track-record information.</p>
        </div>
        <button onClick={() => go("/waitlist")}>
          Join the waitlist <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="footer-main">
        <div className="footer-brand-column">
          <button className="footer-brand" onClick={() => go("/")} aria-label="Vontra home">
            <img
            src="/favicon.png"
            alt=""
            className="brand-mark"
            width={36}
            height={36}
          />
            <span>Vontra</span>
          </button>
          <p className="footer-tagline">
            A clearer way to present, review and discover investment track records.
          </p>
          <a className="footer-email" href="mailto:info@vontra.capital">
            <Mail size={15} /> Stanley@vontra.capital
          </a>
        </div>

        <div className="footer-column">
          <h3>Platform</h3>
          {platformLinks.map((link) => (
            <button key={link.path} onClick={() => go(link.path)}>{link.label}</button>
          ))}
          <button onClick={() => go("/waitlist")}>Join waitlist</button>
        </div>

        <div className="footer-column">
          <h3>Company</h3>
          {companyLinks.map((link) => (
            <button key={link.path} onClick={() => go(link.path)}>{link.label}</button>
          ))}
          <a href="mailto:info@vontra.capital">Contact</a>
        </div>

        <div className="footer-note">
          <span className="footer-note-label">A note on risk</span>
          <p>
            This is a website preview; account creation, subscriptions, broker connections and investment transactions are not active. Investing involves risk, including loss of capital. Past performance does not guarantee future results. Website information is general and is not investment advice.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Vontra Ltd. All rights reserved.</span>
        <span>Built around transparency. Designed for better-informed decisions.</span>
      </div>

      <style>{`
        .site-footer{border-top:1px solid rgba(255,255,255,.07);background:#070b0d;color:#edf0f4;padding:0 clamp(18px,4vw,56px)}
        .footer-cta{max-width:1328px;margin:0 auto;padding:42px 0;display:flex;align-items:center;justify-content:space-between;gap:28px;border-bottom:1px solid rgba(255,255,255,.07)}
        .footer-eyebrow{font:700 10px 'DM Sans',sans-serif;text-transform:uppercase;letter-spacing:1.8px;color:#0ecfb0;margin-bottom:10px}
        .footer-cta h2{font:800 clamp(23px,3vw,32px)/1.12 'Syne',sans-serif;letter-spacing:-1px;margin:0 0 9px}
        .footer-cta p{font:400 13px/1.7 'DM Sans',sans-serif;color:#8b9ba7;margin:0;max-width:560px}
        .footer-cta>button{flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 17px;border:0;border-radius:9px;background:#0ecfb0;color:#06100e;font:700 13px 'DM Sans',sans-serif;cursor:pointer}
        .footer-main{max-width:1328px;margin:0 auto;padding:42px 0;display:grid;grid-template-columns:1.5fr .8fr .8fr 1.5fr;gap:42px}
        .footer-brand{display:flex;align-items:center;gap:9px;padding:0;border:0;background:none;color:#edf0f4;font:800 20px 'Syne',sans-serif;cursor:pointer}
        .footer-brand-mark{width:29px;height:29px;border-radius:8px;background:#0ecfb0;color:#060809;display:grid;place-items:center;font-size:13px}
        .footer-tagline{max-width:280px;margin:16px 0;color:#8098a8;font:400 13px/1.7 'DM Sans',sans-serif}
        .footer-email{display:inline-flex;align-items:center;gap:8px;color:#a8b8c4;text-decoration:none;font:500 12px 'DM Sans',sans-serif}
        .footer-email:hover,.footer-column a:hover{color:#0ecfb0}
        .footer-column{display:flex;flex-direction:column;align-items:flex-start;gap:12px}
        .footer-column h3{margin:2px 0 5px;color:#edf0f4;font:700 12px 'DM Sans',sans-serif}
        .footer-column button,.footer-column a{padding:0;border:0;background:none;color:#8098a8;text-decoration:none;font:400 12px 'DM Sans',sans-serif;cursor:pointer}
        .footer-column button:hover{color:#0ecfb0}
        .footer-note{padding:17px 18px;border:1px solid rgba(255,255,255,.07);border-radius:12px;background:rgba(255,255,255,.02)}
        .footer-note-label{color:#0ecfb0;font:700 10px 'DM Sans',sans-serif;text-transform:uppercase;letter-spacing:1.3px}
        .footer-note p{margin:9px 0 0;color:#8098a8;font:400 11px/1.75 'DM Sans',sans-serif}
        .footer-bottom{max-width:1328px;margin:0 auto;padding:18px 0 22px;border-top:1px solid rgba(255,255,255,.07);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#526070;font:400 10px 'DM Sans',sans-serif}
        @media(max-width:900px){.footer-main{grid-template-columns:1.2fr 1fr 1fr;gap:28px}.footer-note{grid-column:1/-1}}
        @media(max-width:620px){.footer-cta{align-items:flex-start;flex-direction:column;padding:34px 0}.footer-cta>button{width:100%}.footer-main{grid-template-columns:1fr 1fr;gap:30px 22px;padding:32px 0}.footer-brand-column,.footer-note{grid-column:1/-1}.footer-bottom{flex-direction:column}}
      `}</style>
    </footer>
  );
}
