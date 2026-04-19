import { Link } from "react-router-dom";
import SectionLabel from "../components/SectionLabel";

const thinkers = [
  { name: "Karl Marx", years: "1818–1883", q: "Who owns the means of production, and what does that do to human relationships?", now: "The gig economy, zero-hours contracts, platform capitalism.", tag: "Conflict Theory" },
  { name: "Émile Durkheim", years: "1858–1917", q: "What holds society together — and what happens when it breaks apart?", now: "Social isolation, algorithmic anomie, pandemic disconnection.", tag: "Structural Functionalism" },
  { name: "Max Weber", years: "1864–1920", q: "How does rationalization reshape the human experience of meaning?", now: "Bureaucracy, algorithmic management, the disenchantment of digital work.", tag: "Social Action Theory" },
  { name: "W.E.B. Du Bois", years: "1868–1963", q: "What does it mean to live inside a system not built for you?", now: "Structural racism, double consciousness in digital spaces.", tag: "Critical Race Sociology" },
  { name: "Georg Simmel", years: "1858–1918", q: "How does the form of social interaction shape its content?", now: "Network sociology, the sociology of strangers, digital social forms.", tag: "Formal Sociology" },
  { name: "Erving Goffman", years: "1922–1982", q: "How do we perform ourselves for one another — and why?", now: "Social media self-presentation, impression management.", tag: "Symbolic Interactionism" },
];

const reasons = [
  { title: "The Fracturing of Shared Social Reality", text: "We live in an era of epistemic fragmentation. People occupy entirely different information environments, inhabit different social facts, and increasingly lack shared frameworks for evaluating evidence." },
  { title: "Inequality in the Platform Economy", text: "The algorithmic management of labor — Uber, Deliveroo, freelance platforms — represents a new form of class relation that classical economics cannot adequately describe. Sociology can." },
  { title: "Decolonizing Knowledge Systems", text: "Whose observations count as valid research? Whose methods are treated as rigorous? Building a genuinely inclusive platform is a sociological intervention, not just an administrative one." },
  { title: "Climate Grief as a Sociological Phenomenon", text: "How societies respond to ecological collapse — through denial, activism, adaptation, or mourning — is fundamentally a sociological question." },
  { title: "The Sociology of Digital Intimacy", text: "Loneliness, parasocial bonds, algorithmic relationships, the performance of authenticity online: these are among the defining social experiences of the 2020s." },
];

const Discipline = () => (
  <div className="pt-[68px]">
    {/* Hero */}
    <div className="h-[440px] relative flex items-end p-8 md:p-[60px] overflow-hidden">
      <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1400&q=80" alt="City from above" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-dark/[0.68]" />
      <div className="relative z-10">
        <h1 className="font-display font-bold text-5xl md:text-[72px] text-paper leading-[0.98]">"To Study Society<br />Is to Study Ourselves."</h1>
        <p className="font-body italic text-xl text-paper/75 mt-4">An introduction to sociology — its history, its urgency, and its invitation to see the world as it actually is.</p>
      </div>
    </div>

    {/* Chapter 1 */}
    <div className="py-20 px-6 md:px-[60px] grid-paper-bg">
      <div className="max-w-[760px] mx-auto">
        <div className="font-mono text-[10px] tracking-[2px] uppercase text-amber mb-4">Chapter 1</div>
        <h2 className="font-display font-semibold text-[38px] text-foreground mb-7">What Is Sociology, Really?</h2>
        <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-5">
          Picture a moment: you are on public transport and you notice something. The seats next to certain kinds of people remain empty longer than others. That noticing — systematic, curious, honest — is the beginning of sociology.
        </p>
        <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-5">
          Sociology is the disciplined study of how society works: how it produces inequality, how it sustains itself through institutions and rituals, how individuals are shaped by — and occasionally reshape — the social worlds they inhabit.
        </p>
        <blockquote className="font-display italic text-[22px] text-coral border-l-[3px] border-coral pl-6 my-9 leading-[1.5]">
          "The first wisdom of sociology is this: things are not what they seem." — Peter Berger
        </blockquote>
      </div>
    </div>

    {/* Chapter 2 - Thinkers */}
    <div className="py-20 px-6 md:px-[60px] bg-paper-2">
      <div className="max-w-[1000px] mx-auto">
        <div className="font-mono text-[10px] tracking-[2px] uppercase text-amber mb-4">Chapter 2</div>
        <h2 className="font-display font-semibold text-[38px] text-foreground mb-3">The Founders and Their Questions</h2>
        <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-10">Six thinkers who asked the questions that built a discipline.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {thinkers.map((t) => (
            <div key={t.name} className="bg-paper-2 border border-primary/[0.13] p-6 rounded">
              <div className="font-display font-semibold text-xl text-primary mb-1">{t.name}</div>
              <div className="font-mono text-[10px] text-amber mb-3">{t.years}</div>
              <p className="font-body italic text-[15px] text-foreground leading-relaxed mb-2.5">"{t.q}"</p>
              <div className="font-ui text-xs text-ink-2 mb-2.5">Why now: {t.now}</div>
              <span className="inline-block bg-primary/10 text-primary font-mono text-[9px] tracking-wider px-2.5 py-1 rounded-sm">{t.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Chapter 3 - Why Now */}
    <div className="bg-dark py-20 px-6 md:px-[60px]">
      <div className="max-w-[900px] mx-auto">
        <div className="font-mono text-[10px] tracking-[2px] uppercase text-amber mb-4">Chapter 3</div>
        <h2 className="font-display font-semibold text-[38px] text-paper mb-12">Why Sociology Now? Five Urgent Reasons</h2>
        {reasons.map((r, i) => (
          <div key={i} className="max-w-[760px] mx-auto mb-12 pl-12 relative">
            <div className="absolute left-0 top-0 font-display font-bold text-[52px] text-primary/[0.12] leading-none">{i + 1}</div>
            <h3 className="font-ui font-semibold text-xl text-amber mb-3">{r.title}</h3>
            <p className="font-body text-base text-paper/65 leading-[1.8]">{r.text}</p>
          </div>
        ))}
      </div>
    </div>

    {/* CTA */}
    <div className="bg-dark py-[100px] px-6 md:px-[60px] text-center border-t border-paper/[0.06]">
      <h2 className="font-display italic text-[44px] text-paper leading-[1.3] max-w-[660px] mx-auto mb-8">
        "You already see sociologically. You just haven't been given permission to trust what you see."
      </h2>
      <p className="font-body text-[17px] text-paper/60 max-w-[520px] mx-auto mb-9 leading-[1.8]">
        Sociology is not the preserve of academics with institutional access. It begins in the noticing.
      </p>
      <div className="flex gap-4 justify-center flex-wrap">
        <Link to="/submit" className="bg-coral text-paper font-ui text-[15px] font-medium px-8 py-3.5 rounded no-underline hover:bg-coral/80 transition-all hover:-translate-y-0.5">
          Join the Lab →
        </Link>
        <Link to="/explore" className="border-[1.5px] border-paper/30 text-paper/70 font-ui text-[15px] font-medium px-[30px] py-3 rounded no-underline hover:bg-paper/10 transition-all">
          View the Archive
        </Link>
      </div>
    </div>
  </div>
);

export default Discipline;
