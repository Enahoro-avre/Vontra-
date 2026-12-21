import { useState } from "react";
import { useLocation } from "wouter";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { label: "How It Works", path: "/how-it-works" },
  { label: "Build Track Record", path: "/build-track-record" },
  { label: "About", path: "/about" },
];

export function Nav() {
  const [location, navigate] = useLocation();
  const [open, setOpen] = useState(false);

  const go = (path: string) => {
    setOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <button
          className="brand"
          onClick={() => go("/")}
          aria-label="Vontra home"
        >
          <img
            src="/favicon.png"
            alt=""
            className="brand-mark"
            width={36}
            height={36}
          />
          <span>Vontra</span>
        </button>

        <div className="nav-links">
          {links.map((link) => (
            <button
              key={link.path}
              onClick={() => go(link.path)}
              className={`nav-link ${location === link.path ? "active" : ""}`}
              aria-current={location === link.path ? "page" : undefined}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button className="nav-cta" onClick={() => go("/waitlist")}>
            Join waitlist <ArrowUpRight size={15} />
          </button>
          <button
            className="mobile-menu-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mobile-nav-panel">
          {links.map((link) => (
            <button
              key={link.path}
              onClick={() => go(link.path)}
              className={`mobile-nav-link ${location === link.path ? "active" : ""}`}
            >
              {link.label}
            </button>
          ))}
          <button className="mobile-nav-cta" onClick={() => go("/waitlist")}>
            Join the waitlist <ArrowUpRight size={16} />
          </button>
        </div>
      )}

      <style>{`
        .site-header{position:sticky;top:0;z-index:300;background:rgba(6,8,9,.94);backdrop-filter:blur(18px);border-bottom:1px solid rgba(255,255,255,.07)}
        .site-nav{height:68px;max-width:1440px;margin:0 auto;padding:0 clamp(18px,4vw,56px);display:flex;align-items:center;justify-content:space-between;gap:24px}
        .brand{display:flex;align-items:center;gap:10px;border:0;background:none;color:#edf0f4;font-family:'Syne',sans-serif;font-size:21px;font-weight:800;letter-spacing:-.6px;cursor:pointer;padding:0}
        .brand-mark{width:31px;height:31px;border-radius:9px;background:#0ecfb0;color:#060809;display:grid;place-items:center;font-size:14px}
        .nav-links{display:flex;align-items:center;gap:5px}
        .nav-link{border:0;background:transparent;color:#8b9ba7;padding:10px 13px;border-radius:8px;font:500 13px 'DM Sans',sans-serif;cursor:pointer;transition:background .18s,color .18s}
        .nav-link:hover,.nav-link.active{background:rgba(255,255,255,.055);color:#edf0f4}
        .nav-actions{display:flex;align-items:center;gap:10px}
        .nav-cta,.mobile-nav-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 16px;border:0;border-radius:9px;background:#0ecfb0;color:#06100e;font:700 13px 'DM Sans',sans-serif;cursor:pointer;transition:transform .18s,background .18s}
        .nav-cta:hover,.mobile-nav-cta:hover{background:#14e8c6;transform:translateY(-1px)}
        .mobile-menu-toggle{display:none;width:40px;height:40px;border-radius:9px;border:1px solid rgba(255,255,255,.1);background:#0b1014;color:#edf0f4;align-items:center;justify-content:center;cursor:pointer}
        .mobile-nav-panel{display:none}
        @media(max-width:820px){
          .site-nav{height:62px}
          .nav-links{display:none}
          .nav-cta{display:none}
          .mobile-menu-toggle{display:flex}
          .mobile-nav-panel{display:grid;gap:5px;padding:12px 18px 18px;background:#0b1014;border-top:1px solid rgba(255,255,255,.06)}
          .mobile-nav-link{padding:13px 12px;text-align:left;border:0;border-radius:8px;background:transparent;color:#a8b8c4;font:500 14px 'DM Sans',sans-serif;cursor:pointer}
          .mobile-nav-link:hover,.mobile-nav-link.active{background:rgba(255,255,255,.055);color:#edf0f4}
          .mobile-nav-cta{margin-top:7px;width:100%;padding:13px}
        }
      `}</style>
    </header>
  );
}
