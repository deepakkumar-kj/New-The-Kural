import { Link } from "react-router-dom";
import SectionLabel from "../components/SectionLabel";

const Albums = () => (
  <div className="pt-[68px]">
    {/* Hero */}
    <div className="bg-dark py-[70px] px-6 md:px-[60px] relative overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1400&q=80"
        alt="Visual sociology"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="relative z-10">
        <SectionLabel className="text-amber">Seeing Society</SectionLabel>
        <h1 className="font-display font-bold text-5xl md:text-[60px] text-paper mb-3.5">Quarterly Photo Albums</h1>
        <p className="font-body italic text-lg text-paper/60 max-w-[600px]">
          Visual field notes from sociologists and community observers — curated, captioned, and collectively composed.
        </p>
      </div>
    </div>

    {/* Current Album */}
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-[540px]">
      <div className="relative overflow-hidden h-[280px] md:h-auto">
        <img
          src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=900&q=80"
          alt="Thresholds — current album"
          className="w-full h-full object-cover block"
        />
      </div>
      <div className="bg-paper px-8 md:px-[60px] py-[70px] flex flex-col justify-center">
        <span className="inline-block bg-primary/[0.12] text-primary font-mono text-[10px] tracking-[1.5px] uppercase px-3 py-1.5 rounded-sm mb-4 w-fit">
          Issue 01 · 2026 · Submissions Open
        </span>
        <h2 className="font-display font-semibold text-[48px] text-foreground leading-tight mb-5">"Thresholds"</h2>
        <p className="font-body text-[17px] text-ink-2 leading-[1.8] mb-6">
          Thresholds are among the most sociologically rich spaces in human life — they mark transitions between social worlds, between inside and outside, between belonging and exclusion. We invite you to photograph and document the thresholds that structure the social worlds you inhabit.
        </p>
        <SectionLabel>Deadline: to be announced by the editorial team</SectionLabel>
        <div className="flex gap-3.5 flex-wrap mt-4">
          <Link to="/submit/seeing" className="bg-coral text-paper font-ui text-[15px] font-medium px-8 py-3.5 rounded no-underline hover:bg-coral/80 transition-all">
            Submit Photographs →
          </Link>
        </div>
      </div>
    </div>

    {/* Past Albums placeholder */}
    <div className="px-6 md:px-[60px] py-[60px] bg-paper">
      <h3 className="font-display font-semibold text-[28px] text-foreground mb-8">Past Issues</h3>
      <div className="text-center py-12">
        <p className="font-body italic text-[17px] text-ink-3">Issue 01 is currently in progress. Past albums will appear here as the archive grows.</p>
      </div>
    </div>
  </div>
);

export default Albums;
