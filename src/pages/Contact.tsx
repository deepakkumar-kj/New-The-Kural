import { useState } from "react";
import SectionLabel from "../components/SectionLabel";

const socialLinks = [
  { name: "Instagram", handle: "@thekural.in", href: "https://www.instagram.com/thekural.in?igsh=MXV3a2duYWt2YWlqOQ==", icon: <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none" /></> },
  { name: "X (Twitter)", handle: "@the_kural", href: "https://x.com/the_kural?s=21", icon: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231z" stroke="none" fill="#fff" /> },
  { name: "Bluesky", handle: "@thekural.bsky.social", href: "https://bsky.app/profile/thekural.bsky.social", icon: <path d="M6 4c2.5 1 4.5 3.5 6 7 1.5-3.5 3.5-6 6-7 2 0 3 1.5 3 3.5 0 3-2 5-4 5.5 2 .5 4 2 4 5 0 2-1 3-3 3-2.5 0-4.5-2.5-6-6-1.5 3.5-3.5 6-6 6-2 0-3-1-3-3 0-3 2-4.5 4-5-2-.5-4-2.5-4-5.5C3 5.5 4 4 6 4z" fill="#fff" stroke="none" /> },
  { name: "Substack", handle: "@thekural", href: "https://substack.com/@thekural?r=bud19&utm_medium=ios&utm_source=stories&shareImageVariant=blur", icon: <path d="M4 5h16v2.5H4zM4 9.5h16V12H4zM4 14h16l-8 6-8-6z" fill="#fff" stroke="none" /> },
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-[68px]">
      {/* Hero */}
      <div className="bg-dark py-[70px] px-6 md:px-[60px]">
        <SectionLabel className="text-amber">Connect With Us</SectionLabel>
        <h1 className="font-display font-bold text-5xl md:text-[60px] text-paper mb-4 leading-none">Get in Touch</h1>
        <p className="font-body italic text-lg text-paper/60 max-w-[560px] leading-[1.7]">
          For submissions, queries, collaborations, institutional partnerships, or simply to tell us about your work — we want to hear from you.
        </p>
      </div>

      {/* Content */}
      <div className="py-[72px] px-6 md:px-[60px] bg-paper">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 max-w-[1000px] mx-auto">
          <div>
            <SectionLabel>Follow Our Work</SectionLabel>
            <h2 className="font-display font-semibold text-[32px] text-foreground mb-6">Connect on Social Media</h2>
            <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-8">
              Follow us for new observations, calls for submissions, sociological prompts, and updates from the field.
            </p>
            <div className="flex flex-col gap-3.5">
              {socialLinks.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 p-3.5 bg-paper-2 border border-primary/[0.13] rounded no-underline hover:border-primary hover:bg-primary/[0.05] hover:translate-x-1 transition-all">
                  <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 fill-none stroke-paper" strokeWidth="1.8" viewBox="0 0 24 24">{s.icon}</svg>
                  </div>
                  <div>
                    <div className="font-ui font-semibold text-sm text-foreground">{s.name}</div>
                    <div className="font-mono text-[11px] text-ink-3">{s.handle}</div>
                  </div>
                </a>
              ))}
            </div>
            <div className="mt-8 p-5 bg-paper-2 border border-primary/[0.13] rounded">
              <SectionLabel>Primary Contact</SectionLabel>
              <a href="mailto:info@thekural.in" className="font-mono text-sm text-primary no-underline">info@thekural.in</a>
              <p className="font-body text-[13px] text-ink-3 mt-2 leading-relaxed">For submissions, collaborations, institutional partnerships, and media enquiries. We typically respond within 5 working days.</p>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-[32px] text-foreground mb-2">Send a Message</h3>
            <div className="font-mono text-sm text-primary mb-8">Or write directly to info@thekural.in</div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input required className="w-full bg-white border border-primary/20 rounded px-4 py-3.5 font-body text-[15px] text-foreground focus:outline-none focus:border-primary placeholder:text-ink-3" placeholder="Your Name *" />
              <input required type="email" className="w-full bg-white border border-primary/20 rounded px-4 py-3.5 font-body text-[15px] text-foreground focus:outline-none focus:border-primary placeholder:text-ink-3" placeholder="Your Email *" />
              <input className="w-full bg-white border border-primary/20 rounded px-4 py-3.5 font-body text-[15px] text-foreground focus:outline-none focus:border-primary placeholder:text-ink-3" placeholder="Subject" />
              <textarea className="w-full bg-white border border-primary/20 rounded px-4 py-3.5 font-body text-[15px] text-foreground focus:outline-none focus:border-primary placeholder:text-ink-3 min-h-[120px] resize-y" placeholder="Your message..." />
              <button type="submit" className="bg-primary text-primary-foreground font-ui text-[15px] font-medium px-8 py-3.5 rounded border-none cursor-pointer hover:bg-coral transition-all w-full">
                Send Message →
              </button>
            </form>
            {submitted && (
              <div className="bg-[rgba(58,125,90,0.12)] border border-[rgba(58,125,90,0.3)] rounded p-3.5 mt-4 text-center">
                <p className="font-ui text-sm text-[#6dbf8c]">✓ Message received. We'll respond within 5 working days.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
