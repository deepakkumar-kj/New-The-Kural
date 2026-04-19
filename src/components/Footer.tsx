import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import kuralLogo from "@/assets/kural-logo.jpeg";

const SOCIALS = [
  { key: "twitter", label: "Twitter / X", href: "https://x.com/the_kural?s=21" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/thekural.in?igsh=MXV3a2duYWt2YWlqOQ==" },
  { key: "bluesky", label: "Bluesky", href: "https://bsky.app/profile/thekural.bsky.social" },
  { key: "substack", label: "Substack", href: "https://substack.com/@thekural?r=bud19&utm_medium=ios&utm_source=stories&shareImageVariant=blur" },
];

const Footer = () => {
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (["/team-login", "/team-dashboard"].includes(location.pathname)) return null;

  const handleSubscribe = () => {
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-dark border-t border-amber/15 pt-[70px] pb-8 px-6 md:px-[60px]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-[1200px] mx-auto mb-12">
        <div>
          <div className="flex items-center gap-2.5 mb-2.5 bg-paper rounded p-2 w-fit">
            <img src={kuralLogo} alt="The Kural" className="h-9 w-auto object-contain" />
          </div>
          <div className="font-body italic text-[13px] text-paper/40 mb-3.5">Voices &amp; Perceptions</div>
          <div className="font-body text-[13px] text-paper/35 leading-[1.7] mb-[18px]">
            A space for writing that moves beyond the limits of formal academic expression — where research is reworked for a wider public without losing its critical depth.
          </div>
          <div className="flex gap-3 flex-wrap">
            {SOCIALS.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="w-8 h-8 rounded-full bg-paper/[0.07] flex items-center justify-center hover:bg-primary transition-colors group"
              >
                <svg className="w-3.5 h-3.5 stroke-paper/60 group-hover:stroke-paper fill-none" strokeWidth="1.8" viewBox="0 0 24 24">
                  {s.key === "twitter" && <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231z" stroke="none" fill="currentColor" />}
                  {s.key === "instagram" && <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" /></>}
                  {s.key === "bluesky" && <path d="M6 4c2.5 1 4.5 3.5 6 7 1.5-3.5 3.5-6 6-7 2 0 3 1.5 3 3.5 0 3-2 5-4 5.5 2 .5 4 2 4 5 0 2-1 3-3 3-2.5 0-4.5-2.5-6-6-1.5 3.5-3.5 6-6 6-2 0-3-1-3-3 0-3 2-4.5 4-5-2-.5-4-2.5-4-5.5C3 5.5 4 4 6 4z" fill="currentColor" stroke="none" />}
                  {s.key === "substack" && <path d="M4 5h16v2.5H4zM4 9.5h16V12H4zM4 14h16l-8 6-8-6z" fill="currentColor" stroke="none" />}
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <span className="font-mono text-[9px] tracking-[2px] uppercase text-amber block mb-4">Explore</span>
          <ul className="list-none space-y-2.5">
            {[
              { to: "/", label: "Home" },
              { to: "/discipline", label: "The Discipline" },
              { to: "/about", label: "About the Project" },
              { to: "/explore", label: "Research Observations" },
              { to: "/albums", label: "Photo Albums" },
              { to: "/writing", label: "Writing Room" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="font-ui text-[13px] text-paper/45 no-underline hover:text-paper transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className="font-mono text-[9px] tracking-[2px] uppercase text-amber block mb-4">Contribute</span>
          <ul className="list-none space-y-2.5">
            {[
              { to: "/submit/seeing", label: "Seeing Society" },
              { to: "/submit/analyses", label: "Analyses & Interventions" },
              { to: "/submit/vernacular", label: "Criticulture" },
              { to: "/contact", label: "Contact Us" },
              { to: "/team-login", label: "Team Login" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="font-ui text-[13px] text-paper/45 no-underline hover:text-paper transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className="font-mono text-[9px] tracking-[2px] uppercase text-amber block mb-4">Stay Connected</span>
          <div className="font-ui text-[13px] text-paper/45 mb-3">Get updates on new calls for submissions and published work.</div>
          <div className="flex gap-2 mb-4">
            <input
              className="flex-1 bg-paper/[0.06] border border-paper/10 rounded px-3 py-2.5 font-ui text-[13px] text-paper focus:outline-none focus:border-primary placeholder:text-paper/35"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              onClick={handleSubscribe}
              className="bg-coral text-paper font-ui text-xs font-medium px-3.5 py-2.5 rounded border-none cursor-pointer hover:bg-coral/80 transition-colors"
            >
              Subscribe
            </button>
          </div>
          {subscribed && (
            <div className="font-ui text-xs text-green-400 mb-3">✓ Subscribed. Thank you.</div>
          )}
          <div className="font-mono text-[11px] text-amber">info@thekural.in</div>
        </div>
      </div>

      <div className="border-t border-paper/[0.06] pt-6 max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        <span className="font-mono text-[10px] text-paper/25 tracking-[0.5px]">© 2026 The Kural · Open Access · Non-Commercial</span>
        <span className="font-mono text-[10px] text-paper/25">Made with rigor and care.</span>
        <span className="font-mono text-[10px] text-paper/25">Ethics · Open Access · Attribution</span>
      </div>
    </footer>
  );
};

export default Footer;
