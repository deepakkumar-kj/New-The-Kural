import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionLabel from "../components/SectionLabel";
import RuledLine from "../components/RuledLine";
import ConstellationVisualization from "../components/ConstellationVisualization";
import chennaiStreet from "@/assets/chennai-street.jpeg";

/* ───── HERO ───── */
const Hero = () => {
  const [typed, setTyped] = useState("");
  const full = "Between Voice and Silence";

  useEffect(() => {
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setTyped(full.slice(0, ++i));
        if (i >= full.length) clearInterval(interval);
      }, 28);
      return () => clearInterval(interval);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="h-screen relative flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${chennaiStreet})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-dark/60 to-primary/40" />
      <div className="grain-overlay absolute inset-0" />

      <motion.div
        className="relative z-10 text-center max-w-[760px] px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="inline-flex items-center gap-2 border border-amber/55 px-4 py-[7px] rounded-full mb-7">
          <div className="w-[7px] h-[7px] bg-amber rounded-full animate-pulse-dot" />
          <span className="font-mono text-[10px] tracking-[2px] uppercase text-amber">
            Open Platform · Peer-Reviewed · Ethically Built
          </span>
        </div>

        <h1 className="font-display font-bold text-5xl md:text-[82px] leading-none text-paper mb-6">
          <span className="text-coral">{typed}</span>
          <span className="animate-pulse">|</span>
        </h1>

        <p className="font-body text-lg md:text-[19px] text-paper/[0.92] leading-[1.75] max-w-[580px] mx-auto mb-9">
          The Kural is a space for writing that moves beyond the limits of formal academic expression — bringing together structured and unstructured thought, and making research travel to a wider public without losing its critical depth.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/submit" className="bg-coral text-paper font-ui text-[15px] font-medium px-8 py-3.5 rounded no-underline hover:bg-[#a83e2b] transition-all hover:-translate-y-0.5">
            Start Contributing
          </Link>
          <Link to="/explore" className="border-[1.5px] border-paper/60 text-paper font-ui text-[15px] font-medium px-[30px] py-3 rounded no-underline hover:bg-paper/10 transition-all">
            Explore the Lab
          </Link>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center cursor-pointer">
        <span className="font-mono text-[10px] tracking-[2px] uppercase text-paper/60 block mb-2">Scroll to enter the field</span>
        <div className="w-5 h-5 border-r-[1.5px] border-b-[1.5px] border-paper/50 rotate-45 mx-auto animate-bounce-arrow" />
      </div>
    </section>
  );
};

/* ───── TICKER ───── */
const Ticker = () => {
  const items = [
    '"The examined life, collectively documented."',
    "0 observations submitted so far — and growing",
    'Quarterly Album: "Thresholds" — Submissions Open',
    '"Sociology begins where certainty ends." — C. Wright Mills',
    "Writing Room: open to all curious minds",
    "The field is everywhere. Your notebook is the first step.",
    '"Things are not what they seem." — Peter Berger',
    "Submit your field observations and join the collective archive",
    '"No social fact is purely individual." — Émile Durkheim',
  ];
  const doubled = [...items, ...items];

  return (
    <div className="h-[50px] bg-primary overflow-hidden flex items-center">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="font-mono text-xs text-amber px-10">
            {item}<span className="text-amber mx-2">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
};

/* ───── HOW IT WORKS ───── */
const steps = [
  {
    num: "1", title: "Observe",
    text: "Using structured templates rooted in proven sociological methods — Goffman's interaction rituals, Bourdieu's field theory — you document what you see with rigor and honesty. 15–25 minutes per observation.",
    link: "/submit", linkText: "See observation types →",
    icon: <><circle cx="12" cy="12" r="4" /><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" /></>,
  },
  {
    num: "2", title: "Contribute",
    text: "Your observation joins a searchable, growing archive. Reviewed by peers, linked with thematically related submissions from contributors worldwide. Patterns emerge. Your voice becomes part of a larger conversation.",
    link: "/explore", linkText: "How peer review works →",
    icon: <><circle cx="9" cy="12" r="3.5" /><circle cx="15" cy="12" r="3.5" /><path d="M12 8.5v7" /></>,
  },
  {
    num: "3", title: "Impact",
    text: "Aggregated observations generate insights, published essays, and policy recommendations. Contributors are credited by name in every derived publication. Collective scholarship with individual recognition.",
    link: "/explore", linkText: "View published insights →",
    icon: <><circle cx="12" cy="12" r="2" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="10" /></>,
  },
];

const HowItWorks = () => (
  <section className="bg-paper py-[100px] px-6 md:px-[60px] grid-paper-bg">
    <div className="text-center max-w-[620px] mx-auto mb-[72px]">
      <SectionLabel>The Process</SectionLabel>
      <h2 className="font-display font-semibold text-[42px] text-foreground leading-[1.15]">
        From Observation to Understanding
      </h2>
      <p className="font-body text-[17px] text-ink-2 leading-[1.8] mt-4">
        Every piece of sociological knowledge starts with someone noticing something. We built this platform to collect those noticings, connect them, and transform them into scholarship that belongs to everyone.
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-[1100px] mx-auto relative">
      <div className="hidden md:block absolute top-[52px] left-[calc(33.3%+20px)] right-[calc(33.3%+20px)] h-0 border-t-[1.5px] border-dashed border-amber/40" />
      {steps.map((step) => (
        <motion.div
          key={step.num}
          className="bg-paper-2 border border-primary/[0.13] rounded-md p-10 relative overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: Number(step.num) * 0.08 }}
        >
          <div className="absolute -top-2.5 right-4 font-display font-bold text-[110px] text-primary/5 leading-none pointer-events-none">
            {step.num}
          </div>
          <div className="w-[52px] h-[52px] bg-primary/[0.08] rounded-full flex items-center justify-center mb-5">
            <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-primary fill-none" strokeWidth="1.5">
              {step.icon}
            </svg>
          </div>
          <div className="font-ui font-semibold text-xl text-foreground mb-3">{step.title}</div>
          <p className="font-body text-base text-ink-2 leading-[1.75] mb-[18px]">{step.text}</p>
          <Link to={step.link} className="font-ui text-[13px] font-medium text-primary no-underline hover:text-coral transition-colors">
            {step.linkText}
          </Link>
        </motion.div>
      ))}
    </div>
  </section>
);

/* ───── STATS ───── */
const CountUp = ({ target, label, sub }: { target: number; label: string; sub: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 1800;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <span className="font-display font-bold text-[56px] text-amber leading-none block">{count}</span>
      <span className="font-mono text-[11px] tracking-[2px] uppercase text-paper/50 mt-2 block">{label}</span>
      <span className="font-ui text-xs text-paper/35 mt-1 block">{sub}</span>
    </div>
  );
};

const SAMPLE_OBS = [
  { title: "Informal Economy at the City Margin", type: "Criticulture", loc: "Delhi, India", date: "Mar 2026", excerpt: "The sabzi mandi operates on a temporal logic that academic economics cannot fully capture — credit flows through caste networks, price is negotiated through relationship." },
  { title: "The Performativity of the Morning Commute", type: "Seeing Society", loc: "Mumbai, India", date: "Feb 2026", excerpt: "On the suburban train, the body becomes an instrument of social navigation. Who stands where, who makes eye contact — all encodes a complex social hierarchy." },
  { title: "Surveillance and the Domestic Worker", type: "Analyses & Interventions", loc: "Bengaluru, India", date: "Jan 2026", excerpt: "The proliferation of home CCTV cameras in middle-class households has produced a new form of domestic labor surveillance that reshapes trust and precarity." },
];

const StatsSection = () => (
  <section className="bg-dark py-20 px-6 md:px-[60px]">
    <div className="text-center mb-12">
      <SectionLabel className="text-amber">The Lab, Right Now</SectionLabel>
      <h2 className="font-display font-semibold text-[38px] text-paper">Live data from our community</h2>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-[1100px] mx-auto mb-[60px]">
      <CountUp target={0} label="Observations Submitted" sub="across multiple research themes" />
      <CountUp target={0} label="Verified Contributors" sub="a collective in progress" />
      <CountUp target={0} label="Published Insights" sub="growing with each submission" />
      <CountUp target={0} label="Photo Albums Published" sub="quarterly visual field notes" />
    </div>
    <div className="max-w-[1100px] mx-auto">
      <div className="font-display font-semibold text-[30px] text-paper text-center mb-2">Arriving From the Field</div>
      <div className="font-body text-[15px] italic text-paper/55 text-center mb-8">Recent submissions from our contributors</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SAMPLE_OBS.map((item, i) => (
          <Link key={i} to="/explore" className="bg-dark-2 border-l-[3px] border-l-amber p-5 rounded-r no-underline hover:-translate-y-0.5 transition-transform">
            <div className="font-mono text-[10px] text-amber tracking-wider mb-1.5">{item.loc} · {item.date}</div>
            <div className="font-ui font-medium text-[15px] text-paper mb-2">{item.title}</div>
            <span className="inline-block bg-primary/30 text-[#90c0be] font-mono text-[9px] tracking-wider px-2 py-0.5 rounded-sm mb-2">{item.type}</span>
            <div className="font-body text-[13px] italic text-paper/55 leading-relaxed">{item.excerpt.substring(0, 120)}...</div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

/* ───── ALBUM FEATURE ───── */
const AlbumFeature = () => (
  <section className="grid grid-cols-1 md:grid-cols-2 min-h-[520px]">
    <div className="relative overflow-hidden h-[300px] md:h-auto">
      <img
        src="https://images.unsplash.com/photo-1502101872923-d48509bff386?w=900&q=80"
        alt="Thresholds — doorways, borders, moments of passage"
        className="w-full h-full object-cover block"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-dark/30 to-transparent pointer-events-none" />
    </div>
    <div className="bg-paper px-8 md:px-[60px] py-[70px] flex flex-col justify-center">
      <SectionLabel>Quarterly Photo Album · Call for Submissions</SectionLabel>
      <div className="font-display text-[52px] font-semibold leading-[1.05] text-foreground mb-[22px]">
        "Thresholds"<br />
        <span className="text-[22px] text-ink-2 font-normal">Issue 01 · 2026</span>
      </div>
      <RuledLine />
      <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-6">
        Every three months, the Lab publishes a curated visual essay built entirely from photographs submitted by our community. Each issue carries a sociological theme. Submit up to 3 photographs from your field, accompanied by a 100-word field note. All contributors receive academic citation upon publication.
      </p>
      <div className="mb-6">
        <SectionLabel>Submissions open — deadline to be announced</SectionLabel>
      </div>
      <div className="flex gap-3.5 flex-wrap">
        <Link to="/submit/seeing" className="bg-coral text-paper font-ui text-[15px] font-medium px-8 py-3.5 rounded no-underline hover:bg-[#a83e2b] transition-all hover:-translate-y-0.5">
          Submit Your Photographs →
        </Link>
        <Link to="/albums" className="border-[1.5px] border-primary text-primary font-ui text-[15px] font-medium px-[30px] py-3 rounded no-underline hover:bg-primary hover:text-primary-foreground transition-all">
          Browse All Albums
        </Link>
      </div>
    </div>
  </section>
);

/* ───── WRITING INVITE ───── */
const WritingInvite = () => (
  <section className="bg-dark py-[100px] px-6 md:px-10 text-center">
    <SectionLabel className="text-amber">For New Researchers &amp; Students</SectionLabel>
    <p className="font-display text-[38px] italic font-normal text-paper/90 leading-[1.4] max-w-[680px] mx-auto mb-5">
      "You don't need a PhD to see sociologically. You need a notebook and the permission to take your own observations seriously."
    </p>
    <RuledLine className="mx-auto !bg-amber !w-12" />
    <p className="font-body text-[17px] text-paper/60 max-w-[560px] mx-auto mb-9 leading-[1.8] mt-6">
      A non-prescriptive, generous guide to thinking and writing sociologically. Built for new researchers and anyone who suspects the world is more legible than they have been taught to believe.
    </p>
    <Link to="/writing" className="border-[1.5px] border-coral text-coral font-ui text-[15px] font-medium px-[30px] py-3 rounded no-underline hover:bg-coral hover:text-paper transition-all">
      Enter the Writing Room →
    </Link>
  </section>
);

/* ───── ABOUT TEASER ───── */
const AboutTeaser = () => (
  <section className="py-[90px] px-6 md:px-[60px] bg-paper">
    <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-[72px] max-w-[1100px] mx-auto items-center">
      <div className="relative h-[380px] hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80"
          alt="Researchers collaborating"
          className="absolute w-[260px] h-[200px] object-cover rounded-sm shadow-xl top-5 left-0 -rotate-[1.5deg]"
          loading="lazy"
        />
        <img
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&q=80"
          alt="Research library"
          className="absolute w-[200px] h-[160px] object-cover rounded-sm shadow-xl top-0 right-0 rotate-[1.8deg]"
          loading="lazy"
        />
        <img
          src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=550&q=80"
          alt="Writing field notes"
          className="absolute w-[230px] h-[170px] object-cover rounded-sm shadow-xl bottom-2.5 left-[50px] -rotate-[0.8deg]"
          loading="lazy"
        />
      </div>
      <div>
        <SectionLabel>About The Kural</SectionLabel>
        <h2 className="font-display font-semibold text-[42px] text-foreground leading-[1.15] mb-5">
          Making thought<br />travel.
        </h2>
        <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-7">
          The Kural is a space for writing that moves beyond the limits of formal academic expression. It brings together structured and unstructured forms of thought, creating room for ideas that often remain confined to conferences, classrooms, or personal archives. We invite scholars to revisit their work, foreground key concepts, and express in ways that remain accessible, reflective, and analytically sharp — creating a space where what exists can also be heard.
        </p>
        <div className="flex gap-4 flex-wrap">
          <Link to="/about" className="bg-primary text-primary-foreground font-ui text-[15px] font-medium px-8 py-3.5 rounded no-underline hover:bg-coral transition-all hover:-translate-y-0.5">
            Read Our Story →
          </Link>
          <Link to="/discipline" className="border-[1.5px] border-primary text-primary font-ui text-[15px] font-medium px-[30px] py-3 rounded no-underline hover:bg-primary hover:text-primary-foreground transition-all">
            The Discipline
          </Link>
        </div>
      </div>
    </div>
  </section>
);

/* ───── INDEX PAGE ───── */
const Index = () => (
  <div>
    <Hero />
    <Ticker />
    <HowItWorks />
    <StatsSection />
    <ConstellationVisualization />
    <AlbumFeature />
    <WritingInvite />
    <AboutTeaser />
  </div>
);

export default Index;
