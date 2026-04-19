import { Link } from "react-router-dom";
import SectionLabel from "../components/SectionLabel";

const About = () => (
  <div className="pt-[68px]">
    {/* Hero */}
    <div className="h-[420px] relative flex items-end p-8 md:p-[60px]">
      <img
        src="https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=1400&q=80"
        alt="Community of researchers"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-dark/65" />
      <div className="relative z-10 max-w-[700px]">
        <h1 className="font-display font-bold text-5xl md:text-[72px] text-paper leading-[0.98]">About The Kural</h1>
        <p className="font-body italic text-xl text-paper/75 mt-4">
          A space where what exists can also be heard.
        </p>
      </div>
    </div>

    {/* Content */}
    <div className="max-w-[820px] mx-auto px-6 md:px-10 py-20">
      <SectionLabel>Why We Exist</SectionLabel>
      <h2 className="font-display font-semibold text-[36px] text-foreground leading-tight mb-7">
        "The Kural is an attempt to make thought travel — to create a space where what exists can also be heard."
      </h2>
      <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-5">
        The Kural is a space for writing that moves beyond the limits of formal academic expression. It brings together structured and unstructured forms of thought, creating room for ideas that often remain confined to conferences, classrooms, or personal archives.
      </p>
      <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-5">
        We are interested in what happens when research is reworked for a wider public without losing its critical depth. The Kural invites scholars to revisit their work, foreground key concepts, and express in ways that remain accessible, reflective, and analytically sharp.
      </p>
      <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-12">
        At its core, The Kural is an attempt to make thought travel. To create a space where what exists can also be heard.
      </p>

      <div className="w-14 h-0.5 bg-primary my-8" />

      {/* Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-14">
        {[
          { title: "Our Mission", text: "To democratize sociological knowledge production by creating infrastructure for collective, community-based field research that is open, rigorously credited, and genuinely accessible." },
          { title: "Our Vision", text: "A world where sociological insight informs every major social and policy decision — not just the ones that universities have resources to study." },
          { title: "Our Commitment", text: "Every number on this platform is a real number. Every contributor is credited. Every observation is treated as the work of a careful mind." },
        ].map((card) => (
          <div key={card.title} className="p-8 border border-primary/[0.13] rounded bg-paper-2">
            <h3 className="font-display text-[22px] font-semibold text-primary mb-3">{card.title}</h3>
            <p className="font-body text-[15px] text-ink-2 leading-[1.75]">{card.text}</p>
          </div>
        ))}
      </div>

      {/* Values */}
      <SectionLabel>Core Values</SectionLabel>
      <h3 className="font-display font-semibold text-[28px] text-foreground mb-6">What We Stand For</h3>
      <ul className="list-none space-y-0">
        {[
          "Methodological rigor without institutional gatekeeping — careful observation does not require a university affiliation",
          "Collective credit and transparent attribution — your name stays on your work, always",
          "Situational and contextual honesty — we do not pretend observations are neutral",
          "Open access as an ethical commitment — knowledge produced from communities should be accessible to those communities",
          "Diversity of field sites and standpoints — the margins of scholarship are often its most important sites",
          "Honest counting — the statistics on this platform reflect real contributions, not aspirations",
        ].map((v, i) => (
          <li key={i} className="font-body text-base text-ink-2 leading-[1.7] py-2.5 border-b border-primary/[0.13] pl-5 relative">
            <span className="absolute left-0 top-3.5 text-amber text-[8px]">◆</span>
            {v}
          </li>
        ))}
      </ul>

      {/* Team */}
      <SectionLabel className="mt-14">The Team</SectionLabel>
      <h3 className="font-display font-semibold text-[28px] text-foreground mb-2">Who We Are</h3>
      <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-9">
        The Kural is a project created by writers and researchers committed to the idea that ideas are too important to remain confined to conferences, classrooms, or personal archives.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { init: "F", name: "Founder & Director", role: "Project Lead", focus: "Committed to making sociological inquiry a shared practice." },
          { init: "E", name: "Editorial Team", role: "Peer Review & Curation", focus: "Ensuring every submission is reviewed with care." },
          { init: "C", name: "Community Coordinators", role: "Outreach & Support", focus: "Supporting contributors from diverse backgrounds." },
        ].map((t) => (
          <div key={t.init} className="text-center p-7 bg-paper-2 border border-primary/[0.13] rounded">
            <div className="w-20 h-20 rounded-full bg-primary mx-auto mb-4 flex items-center justify-center font-display text-[28px] text-paper font-semibold">
              {t.init}
            </div>
            <div className="font-ui font-semibold text-base text-foreground mb-1">{t.name}</div>
            <div className="font-mono text-[10px] tracking-[1.5px] uppercase text-amber mb-2">{t.role}</div>
            <div className="font-body text-[13px] italic text-ink-3">{t.focus}</div>
          </div>
        ))}
      </div>

      {/* Quote */}
      <div className="bg-primary/[0.06] border border-primary/[0.13] rounded-md p-8 mt-12 text-center">
        <p className="font-display italic text-2xl text-foreground leading-[1.5] max-w-[600px] mx-auto mb-5">
          "We are building a space where what exists can also be heard. The thought that was lost does not have to keep being lost."
        </p>
        <div className="font-mono text-[10px] text-amber tracking-[2px] uppercase">— The Kural</div>
      </div>
    </div>
  </div>
);

export default About;
