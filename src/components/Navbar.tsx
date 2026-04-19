import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import kuralLogo from "@/assets/kural-logo.jpeg";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/discipline", label: "The Discipline" },
  {
    label: "Explore",
    dropdown: [
      { to: "/explore", label: "Observations" },
      { to: "/explore?tab=insights", label: "Published Insights" },
      { to: "/albums", label: "Photo Albums" },
    ],
  },
  {
    label: "Submit",
    dropdown: [
      { to: "/submit", label: "All Submission Streams" },
      { to: "/submit/seeing", label: "Seeing Society" },
      { to: "/submit/analyses", label: "Analyses & Interventions" },
      { to: "/submit/vernacular", label: "Criticulture" },
    ],
  },
  { to: "/writing", label: "Writing Room" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Connect" },
];

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  if (location.pathname === "/team-login") return null;

  const isActive = (to: string) => location.pathname === to;
  const isExploreActive = location.pathname === "/explore" || location.pathname === "/albums";
  const isSubmitActive = location.pathname.startsWith("/submit");

  const isDropdownActive = (link: typeof navLinks[0]) => {
    if (link.label === "Explore") return isExploreActive;
    if (link.label === "Submit") return isSubmitActive;
    return false;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center justify-between px-5 md:px-10 transition-all duration-300 border-b ${
        scrolled ? "bg-paper/95 backdrop-blur-md border-primary/10" : "bg-paper/94 backdrop-blur-sm border-primary/10"
      }`}
    >
      <Link to="/" className="flex items-center gap-2.5 no-underline">
        <img src={kuralLogo} alt="The Kural" className="h-9 w-auto object-contain" />
        <span className="font-ui font-semibold text-base text-foreground sr-only">The Kural</span>
      </Link>

      <div className="hidden lg:flex items-center gap-7">
        {navLinks.map((link) =>
          "dropdown" in link ? (
            <div key={link.label} className="relative group">
              <span
                className={`font-ui text-sm cursor-pointer transition-colors whitespace-nowrap flex items-center gap-1 ${
                  isDropdownActive(link) ? "text-primary font-semibold" : "text-ink-2 hover:text-primary font-normal"
                }`}
              >
                {link.label}
                <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="2">
                  <path d="M3 5l3 3 3-3" />
                </svg>
              </span>
              <div className="absolute top-full left-0 pt-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
                <div className="bg-white border border-primary/[0.13] rounded-lg shadow-lg min-w-[220px] py-2">
                  <div className="font-mono text-[9px] tracking-[2px] uppercase text-amber px-[18px] py-[10px]">
                    {link.label === "Explore" ? "Archive" : "Contribute"}
                  </div>
                  {link.dropdown!.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-[18px] py-[11px] font-ui text-[13px] text-ink-2 no-underline hover:bg-primary/5 hover:text-primary transition-all"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <Link
              key={link.to}
              to={link.to!}
              className={`font-ui text-sm no-underline transition-colors whitespace-nowrap ${
                isActive(link.to!) ? "text-primary font-semibold" : "text-ink-2 hover:text-primary font-normal"
              }`}
            >
              {link.label}
            </Link>
          )
        )}
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/team-login"
          className="font-mono text-[10px] text-ink-3 tracking-widest uppercase no-underline hover:text-primary"
        >
          ⚙ Team
        </Link>
        <Link
          to="/submit"
          className="bg-primary text-primary-foreground font-ui text-[13px] font-medium px-5 py-2.5 rounded hover:bg-coral transition-colors no-underline"
        >
          Contribute
        </Link>
        <button
          className="lg:hidden text-foreground bg-transparent border-none cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="absolute top-[68px] left-0 right-0 bg-paper/98 backdrop-blur-md border-b border-primary/10 lg:hidden flex flex-col py-4 px-6 gap-1 z-50">
          {navLinks.map((link) =>
            "dropdown" in link ? (
              <div key={link.label}>
                <div className="font-mono text-[9px] tracking-[2px] uppercase text-amber py-2 mt-2">{link.label}</div>
                {link.dropdown!.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="font-ui text-sm no-underline py-2 pl-3 block text-ink-2"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.to}
                to={link.to!}
                onClick={() => setMobileOpen(false)}
                className={`font-ui text-sm no-underline py-2 ${
                  isActive(link.to!) ? "text-primary font-semibold" : "text-ink-2"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
