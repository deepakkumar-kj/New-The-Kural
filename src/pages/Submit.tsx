import { Link } from "react-router-dom";
import SectionLabel from "../components/SectionLabel";
import RuledLine from "../components/RuledLine";

const streams = [
  {
    num: "1",
    label: "Visual Field Notes",
    title: "Seeing Society",
    subtitle: "Quarterly Visual Essay",
    desc: "A curated photographic exploration of social life, published quarterly. Each issue carries a sociological theme. Submit up to 3 photographs accompanied by 100-word field notes.",
    guidelines: [
      "Photographs must be original and taken by the contributor",
      "Each photo requires a 100-word contextual field note",
      "Current theme: 'Thresholds' — doorways, borders, checkpoints, moments of passage",
      "Contributors receive full academic citation upon publication",
    ],
    wordLimit: "100 words per field note",
    status: "Call for Submissions: Open",
    statusClass: "bg-primary/[0.12] text-primary",
    deadline: "June 30, 2026",
    bionote: "50–80 words (name, affiliation, research interests)",
  },
  {
    num: "2",
    label: "Academic Writing",
    title: "Analyses & Interventions",
    subtitle: "Peer Reviewed",
    subtitleExtra: "Professional Scholarly Submissions",
    desc: "Rigorous, peer-reviewed analytical essays, research notes, and policy interventions grounded in sociological observation. For researchers, academics, and advanced students seeking publication-quality output.",
    guidelines: [
      "Submissions undergo double-blind peer review",
      "Must include methodology, ethical statement, and references",
      "Original research and analysis only — no previously published work",
      "Contributors retain full intellectual property rights",
    ],
    wordLimit: "3,000–7,000 words",
    status: "Open Year-Round",
    statusClass: "bg-amber/20 text-amber",
    deadline: "Rolling submissions",
    bionote: "50–80 words (name, affiliation, research interests)",
  },
  {
    num: "3",
    label: "Living Knowledge",
    title: "Criticulture",
    subtitle: "Everyday Knowledge Systems",
    desc: "Document and interpret everyday knowledge systems, local practices, and lived epistemologies. From grandmother's weather predictions to marketplace negotiation rituals — the knowledge that lives outside textbooks.",
    guidelines: [
      "Entries must contextualise the practice within its social setting",
      "Include the geographic and cultural context",
      "Respect the knowledge-holders — credit and consent are mandatory",
      "Multimedia submissions welcome (text, audio transcripts, photographs)",
    ],
    wordLimit: "1,500–4,000 words",
    status: "Open Year-Round",
    statusClass: "bg-amber/20 text-amber",
    deadline: "Rolling submissions",
    bionote: "50–80 words (name, affiliation, research interests)",
  },
];

const generalGuidelines = [
  "All submissions must be original and unpublished",
  "Include a bionote (50–80 words) with your submission",
  "Ethical consent must be obtained for all human subjects",
  "Anonymise all identifiable information in observations",
  "Submissions accepted in English (other languages considered)",
  "Peer review decisions within 4–6 weeks (professional track)",
  "Contributors retain intellectual property rights",
  "Questions? Reach us at info@thekural.in",
];

const Submit = () => (
  <div className="pt-[68px] bg-dark min-h-screen">
    {/* Header */}
    <div className="text-center py-16 px-6">
      <SectionLabel className="text-amber">Contribute</SectionLabel>
      <h1 className="font-display font-semibold text-5xl md:text-[56px] text-paper mb-4">
        What Would You Like to Submit?
      </h1>
      <p className="font-body text-lg text-paper/60 max-w-[600px] mx-auto">
        Three distinct streams, three different forms of sociological knowledge. Choose the one that fits your work.
      </p>
    </div>

    {/* Streams — vertical scroll cards */}
    <div className="max-w-[820px] mx-auto px-6 space-y-12 pb-16">
      {streams.map((s) => (
        <div
          key={s.num}
          className="bg-dark-2 border border-paper/[0.08] rounded-lg p-8 md:p-10 relative overflow-hidden"
        >
          {/* Big background number */}
          <div className="absolute -top-4 right-6 font-display font-bold text-[140px] text-paper/[0.03] leading-none pointer-events-none select-none">
            {s.num}
          </div>

          <div className="font-mono text-[9px] tracking-[2px] uppercase text-amber mb-3">
            {s.label}
          </div>
          <h2 className="font-display font-semibold text-[36px] md:text-[42px] text-paper mb-1">
            {s.title}
          </h2>
          <div className="font-body italic text-base text-paper/50 mb-1">
            {s.subtitle}
          </div>
          {"subtitleExtra" in s && (
            <div className="font-body text-sm text-paper/40 mb-4">
              {s.subtitleExtra}
            </div>
          )}
          {!("subtitleExtra" in s) && <div className="mb-4" />}

          <RuledLine className="!bg-paper/10 mb-6" />

          <p className="font-body text-[15px] text-paper/55 leading-[1.8] mb-6">
            {s.desc}
          </p>

          {/* Guidelines */}
          <div className="mb-6">
            <h4 className="font-ui font-semibold text-sm text-paper/70 uppercase tracking-wider mb-3">
              Guidelines
            </h4>
            <ul className="space-y-2">
              {s.guidelines.map((g, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber mt-1.5 text-xs">·</span>
                  <span className="font-body text-[14px] text-paper/50 leading-relaxed">{g}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-dark-3 rounded p-3">
              <div className="font-mono text-[9px] tracking-[1.5px] uppercase text-amber/70 mb-1">Word Limit</div>
              <div className="font-ui text-[13px] text-paper/70">{s.wordLimit}</div>
            </div>
            <div className="bg-dark-3 rounded p-3">
              <div className="font-mono text-[9px] tracking-[1.5px] uppercase text-amber/70 mb-1">Status</div>
              <div className={`inline-block font-mono text-[10px] tracking-[1px] uppercase px-2 py-0.5 rounded-sm ${s.statusClass}`}>
                {s.status}
              </div>
            </div>
            <div className="bg-dark-3 rounded p-3">
              <div className="font-mono text-[9px] tracking-[1.5px] uppercase text-amber/70 mb-1">Deadline</div>
              <div className="font-ui text-[13px] text-paper/70">{s.deadline}</div>
            </div>
            <div className="bg-dark-3 rounded p-3">
              <div className="font-mono text-[9px] tracking-[1.5px] uppercase text-amber/70 mb-1">Bionote Requirement</div>
              <div className="font-ui text-[13px] text-paper/70">{s.bionote}</div>
            </div>
          </div>

          {/* Submit via email */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-ui text-sm text-paper/40">Submit via Email</span>
            <a
              href="mailto:info@thekural.in"
              className="inline-flex items-center gap-2 bg-coral text-paper font-ui text-[13px] font-medium px-5 py-2.5 rounded no-underline hover:bg-coral/80 transition-all"
            >
              Send to: info@thekural.in
            </a>
          </div>
        </div>
      ))}
    </div>

    {/* General Guidelines */}
    <div className="max-w-[820px] mx-auto px-6 pb-20">
      <div className="bg-dark-2 border border-paper/[0.08] rounded-lg p-8 md:p-10">
        <h3 className="font-display font-semibold text-[28px] text-paper mb-5">
          General Submission Guidelines
        </h3>
        <ul className="space-y-2.5">
          {generalGuidelines.map((g, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="text-amber mt-1 text-xs">•</span>
              <span className="font-body text-[14px] text-paper/55 leading-relaxed">{g}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

export default Submit;
