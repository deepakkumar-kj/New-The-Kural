import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import SectionLabel from "../components/SectionLabel";

const SAMPLE_OBS = [
  { title: "Informal Economy at the City Margin", type: "Criticulture", loc: "Delhi, India", date: "Mar 2026", excerpt: "The sabzi mandi operates on a temporal logic that academic economics cannot fully capture — credit flows through caste networks, price is negotiated through relationship, not supply and demand alone.", tags: ["economy", "vernacular", "urban"] },
  { title: "The Performativity of the Morning Commute", type: "Seeing Society", loc: "Mumbai, India", date: "Feb 2026", excerpt: "On the suburban train, the body becomes an instrument of social navigation. Who stands where, who makes eye contact, who offers a seat — all of this encodes a complex social hierarchy.", tags: ["spatial", "bodies", "urban"] },
  { title: "Surveillance and the Domestic Worker", type: "Analyses & Interventions", loc: "Bengaluru, India", date: "Jan 2026", excerpt: "The proliferation of home CCTV cameras in middle-class households has produced a new form of domestic labor surveillance that reshapes the terms of trust and precarity.", tags: ["analyses", "labor", "surveillance"] },
  { title: "Language as Gatekeeping in Higher Education", type: "Analyses & Interventions", loc: "Delhi, India", date: "Mar 2026", excerpt: "English-medium instruction in Indian universities functions as a mechanism of class reproduction that systematically disadvantages first-generation students.", tags: ["analyses", "education", "language"] },
  { title: "WhatsApp and the Architecture of Intimacy", type: "Seeing Society", loc: "Kolkata, India", date: "Feb 2026", excerpt: "Family WhatsApp groups produce a new form of mediated obligation — the expectation of presence, the performance of family, carried at all times in the pocket.", tags: ["digital", "family", "technology"] },
  { title: "The Queue as Social Fact", type: "Criticulture", loc: "Chennai, India", date: "Jan 2026", excerpt: "The queue at the ration shop follows rules no one has written down but everyone knows. Seniority, gender, and caste all determine position — while everyone pretends it is only arrival time.", tags: ["spatial", "vernacular", "power"] },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Field Observations", value: "field" },
  { label: "Seeing Society", value: "seeing" },
  { label: "Analyses", value: "analyses" },
  { label: "Vernacular", value: "vernacular" },
];

const Explore = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") === "insights" ? "insights" : searchParams.get("tab") === "albums" ? "albums" : "observations";
  
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"observations" | "insights" | "albums">(initialTab);

  const filtered = SAMPLE_OBS.filter((o) => {
    const matchesFilter = filter === "all" || o.type.toLowerCase().includes(filter) || o.tags.some(t => t.includes(filter));
    const matchesSearch = !search || o.title.toLowerCase().includes(search.toLowerCase()) || o.excerpt.toLowerCase().includes(search.toLowerCase()) || o.loc.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-[68px]">
      {/* Hero */}
      <div className="bg-dark py-[60px] px-6 md:px-[60px]">
        <h1 className="font-display font-semibold text-5xl text-paper mb-3">Explore the Lab</h1>
        <p className="font-body italic text-[17px] text-paper/60">Searchable archive of sociological contributions</p>
        <div className="flex gap-3 mt-7 max-w-[680px]">
          <input
            className="flex-1 bg-dark-2 border border-paper/[0.12] rounded px-[18px] py-3 font-body text-[15px] text-paper placeholder:text-paper/35 focus:outline-none focus:border-primary"
            placeholder="Search observations, topics, locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="bg-primary text-paper font-ui font-medium text-sm px-6 py-3 rounded border-none cursor-pointer hover:bg-coral transition-colors">
            Search
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2.5 px-6 md:px-[60px] py-5 bg-dark border-t border-paper/[0.06] flex-wrap">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`font-ui text-xs font-medium px-3.5 py-1.5 rounded-full border cursor-pointer transition-all ${
              filter === f.value
                ? "bg-primary border-primary text-paper"
                : "bg-transparent border-paper/15 text-paper/60 hover:bg-primary hover:border-primary hover:text-paper"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Tabs - 3 tabs matching the uploaded file */}
      <div className="flex px-6 md:px-[60px] bg-paper-2 border-b-2 border-primary/[0.13]">
        {(["observations", "insights", "albums"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`font-ui text-sm font-medium py-4 px-6 border-b-2 -mb-[2px] transition-all cursor-pointer bg-transparent ${
              tab === t ? "text-primary border-primary" : "text-ink-3 border-transparent hover:text-primary"
            }`}
          >
            {t === "observations" ? "Observations" : t === "insights" ? "Published Insights" : "Photo Albums"}
          </button>
        ))}
      </div>

      {/* Constellation Header */}
      {tab === "observations" && (
        <div className="px-6 md:px-[60px] py-10 bg-paper-2 border-b border-primary/[0.08]">
          <div className="max-w-[1200px]">
            <SectionLabel>Constellation View</SectionLabel>
            <h3 className="font-display font-semibold text-2xl text-foreground mb-2">
              A Non-Linear Archive
            </h3>
            <p className="font-body text-[15px] text-ink-2 leading-relaxed max-w-[640px]">
              Observations connect across themes, time, and experience — forming constellations of meaning rather than linear sequences. Explore the fragments below.
            </p>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-6 md:p-[60px] max-w-[1200px]">
        {tab === "observations" && (
          <>
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filtered.map((o, i) => (
                  <div
                    key={i}
                    className="bg-paper-2 border border-primary/[0.13] rounded overflow-hidden transition-all hover:-translate-y-[3px] hover:shadow-lg cursor-pointer"
                  >
                    <div className="p-[22px]">
                      <div className="font-mono text-[9px] tracking-[2px] uppercase text-amber mb-2">{o.type}</div>
                      <div className="font-display font-semibold text-xl text-foreground leading-tight mb-2.5">{o.title}</div>
                      <div className="font-body text-sm italic text-ink-2 leading-relaxed mb-3.5">{o.excerpt}</div>
                      <div className="flex gap-3 items-center">
                        <span className="font-mono text-[10px] text-ink-3">📍 {o.loc}</span>
                        <span className="font-mono text-[10px] text-ink-3 ml-auto">{o.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="font-body italic text-[17px] text-ink-3">No observations match your search.</p>
              </div>
            )}
          </>
        )}

        {tab === "insights" && (
          <div>
            <div className="bg-paper-2 border border-primary/[0.13] rounded p-7 mb-5">
              <h3 className="font-display font-semibold text-2xl text-foreground mb-2">Published insights will appear here</h3>
              <p className="font-body text-[15px] text-ink-2 leading-[1.75]">
                As observations accumulate and patterns emerge, the editorial team will publish synthesized insights, essays, and policy recommendations. Check back soon.
              </p>
            </div>
          </div>
        )}

        {tab === "albums" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              <div className="bg-dark rounded overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform">
                <img
                  src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80"
                  alt="Thresholds"
                  className="w-full h-[180px] object-cover opacity-75 hover:opacity-100 transition-opacity"
                />
                <div className="p-[18px]">
                  <div className="font-display text-xl font-semibold text-paper mb-1">"Thresholds"</div>
                  <div className="font-mono text-[9px] text-amber tracking-wider">Issue 01 · 2026</div>
                </div>
              </div>
            </div>
            <div className="text-center py-12 mt-6">
              <p className="font-body italic text-[17px] text-ink-3">More albums will appear as the archive grows.</p>
              <Link to="/submit/seeing" className="font-ui text-sm font-medium text-primary no-underline hover:text-coral transition-colors mt-3 inline-block">
                Submit to the Photo Album →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
