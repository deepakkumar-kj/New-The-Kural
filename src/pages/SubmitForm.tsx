import { useState } from "react";
import { useParams, Link } from "react-router-dom";

const streamConfig = {
  seeing: {
    label: "Submission Stream 1 · Visual Field Notes",
    title: "Seeing Society",
    subtitle: "Quarterly Photo Album — Visual Sociology",
    desc: "Photographs submitted to Seeing Society are documentary evidence of social life — not aesthetic objects, though they may be beautiful. Each photograph must be accompanied by a brief field note situating it sociologically.",
    guidelines: [
      ["Photographs per submission", "Up to 3"],
      ["Field note per photograph", "80–120 words"],
      ["Bio note required", "50–80 words"],
      ["Image format", "JPEG or PNG, min 1200px wide"],
      ["Submission email", "info@thekural.in"],
      ["Current theme", "Thresholds"],
      ["Status", "Open for Submissions"],
    ],
  },
  analyses: {
    label: "Submission Stream 2 · Academic Writing",
    title: "Analyses & Interventions",
    subtitle: "Professional Writings, Research Essays & Policy Arguments",
    desc: "We accept theoretically grounded analyses, ethnographic essays, policy interventions, and scholarly arguments that engage with sociological questions.",
    guidelines: [
      ["Word limit", "2,500–8,000 words"],
      ["Abstract required", "150–200 words"],
      ["Bio note", "80–120 words"],
      ["Citation style", "Chicago Author-Date preferred"],
      ["Peer review", "Double-blind, 2 reviewers"],
      ["Review timeline", "6–8 weeks from submission"],
      ["Submission email", "info@thekural.in"],
    ],
  },
  vernacular: {
    label: "Submission Stream 3 · Living Knowledge",
    title: "The Criticulture",
    subtitle: "Everyday Epistemologies & Local Knowledge",
    desc: "Document and interpret everyday knowledge systems, local practices, oral traditions, indigenous epistemologies, and lived ways of understanding the social world.",
    guidelines: [
      ["Format", "Written account, 500–2,000 words"],
      ["Contextual note", "100–200 words"],
      ["Bio note", "50–80 words"],
      ["Language", "English preferred; translations accepted"],
      ["Submission email", "info@thekural.in"],
      ["Stream", "Always Open"],
    ],
  },
};

const SubmitForm = () => {
  const { stream } = useParams<{ stream: string }>();
  const config = streamConfig[stream as keyof typeof streamConfig] || streamConfig.seeing;
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 7000);
  };

  return (
    <div className="pt-[68px] bg-dark min-h-screen">
      <div className="max-w-[720px] mx-auto px-6 py-16">
        <Link to="/submit" className="font-ui text-sm text-paper/40 no-underline hover:text-paper/70 mb-8 block">← Back to Submissions</Link>
        <div className="font-mono text-[10px] tracking-[2.5px] uppercase text-amber mb-4">{config.label}</div>
        <h1 className="font-display font-semibold text-5xl text-paper mb-2">{config.title}</h1>
        <p className="font-body italic text-lg text-paper/55 mb-6">{config.subtitle}</p>
        <p className="font-body text-[15px] text-paper/50 leading-[1.8] mb-8">{config.desc}</p>

        {/* Guidelines */}
        <div className="bg-dark-2 border border-paper/[0.08] rounded-md p-6 mb-10">
          <h4 className="font-ui font-semibold text-sm text-paper/70 uppercase tracking-wider mb-4">Submission Guidelines</h4>
          {config.guidelines.map(([label, value]) => (
            <div key={label} className="flex justify-between py-2 border-b border-paper/[0.06] last:border-none">
              <span className="font-ui text-[13px] text-paper/45">{label}</span>
              <span className="font-mono text-[12px] text-amber">{value}</span>
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="font-mono text-[10px] text-amber tracking-[1.5px] uppercase block mb-1.5">Your Full Name *</label>
            <input required className="w-full bg-dark-2 border border-paper/10 rounded px-4 py-3 font-body text-[15px] text-paper focus:outline-none focus:border-primary placeholder:text-paper/30" placeholder="As it should appear in the publication" />
          </div>
          <div>
            <label className="font-mono text-[10px] text-amber tracking-[1.5px] uppercase block mb-1.5">Institution / Affiliation</label>
            <input className="w-full bg-dark-2 border border-paper/10 rounded px-4 py-3 font-body text-[15px] text-paper focus:outline-none focus:border-primary placeholder:text-paper/30" placeholder="University, NGO, Independent Researcher, etc." />
          </div>
          <div>
            <label className="font-mono text-[10px] text-amber tracking-[1.5px] uppercase block mb-1.5">Email Address *</label>
            <input required type="email" className="w-full bg-dark-2 border border-paper/10 rounded px-4 py-3 font-body text-[15px] text-paper focus:outline-none focus:border-primary placeholder:text-paper/30" placeholder="For correspondence only — not published" />
          </div>
          <div>
            <label className="font-mono text-[10px] text-amber tracking-[1.5px] uppercase block mb-1.5">Submission Title *</label>
            <input required className="w-full bg-dark-2 border border-paper/10 rounded px-4 py-3 font-body text-[15px] text-paper focus:outline-none focus:border-primary placeholder:text-paper/30" placeholder="Title of your submission" />
          </div>
          <div>
            <label className="font-mono text-[10px] text-amber tracking-[1.5px] uppercase block mb-1.5">Your Submission *</label>
            <textarea required className="w-full bg-dark-2 border border-paper/10 rounded px-4 py-3 font-body text-[15px] text-paper focus:outline-none focus:border-primary placeholder:text-paper/30 min-h-[160px] resize-y" placeholder="Write or paste your submission text here..." />
          </div>
          <div>
            <label className="font-mono text-[10px] text-amber tracking-[1.5px] uppercase block mb-1.5">Bio Note *</label>
            <textarea required className="w-full bg-dark-2 border border-paper/10 rounded px-4 py-3 font-body text-[15px] text-paper focus:outline-none focus:border-primary placeholder:text-paper/30 min-h-[90px] resize-y" placeholder="A brief description of who you are and your research interests." />
          </div>
          <div className="bg-primary/10 border border-primary/20 rounded p-5">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" required className="mt-1 accent-primary" />
              <span className="font-body text-sm text-paper/65">I confirm this is my original work. I consent to publication with full attribution to my name. I understand the editorial team will make final selection decisions.</span>
            </label>
          </div>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="font-mono text-[11px] text-paper/30">
              Also send files to:<br />
              <a href="mailto:info@thekural.in" className="text-amber no-underline">info@thekural.in</a>
            </div>
            <button type="submit" className="bg-coral text-paper font-ui text-[15px] font-medium px-8 py-3.5 rounded border-none cursor-pointer hover:bg-coral/80 transition-all">
              Submit →
            </button>
          </div>
        </form>

        {submitted && (
          <div className="bg-green-900/30 border border-green-500/30 rounded p-5 mt-6 text-center">
            <p className="font-ui text-[15px] text-green-300">✓ Your submission has been received. We'll acknowledge by email within 5 working days.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubmitForm;
