import { useState } from "react";

const prompts = [
  { tag: "Space & Power", text: "Who is invisible in this space right now, and why?" },
  { tag: "Space & Power", text: "Which bodies are moving freely here, and which are moving carefully?" },
  { tag: "Institutions", text: "What does this process do to the people who experience it?" },
  { tag: "Institutions", text: "Who has the power to define what counts as normal here?" },
  { tag: "Technology", text: "When you scroll this feed, what version of the world is being curated for you?" },
  { tag: "Economy & Labor", text: "Whose unpaid work makes this paid work possible?" },
  { tag: "Identity", text: "What does it cost to belong here?" },
  { tag: "Bodies", text: "What are people doing with their hands right now, and what does that tell you?" },
];

const rooms = [
  {
    num: "Room 1", title: "What Counts as Sociology?", desc: "On broadening the discipline's self-understanding",
    content: "This platform rests on a simple and deliberately expansive claim: sociology is the systematic study of how human beings live together — and it begins not in the university seminar room but in the moment someone asks, with genuine curiosity, 'Why is it like this?'"
  },
  {
    num: "Room 2", title: "How to Write a Field Note", desc: "A practical guide to sociological observation",
    content: "A field note is not a diary entry. It is a structured record of what you observed, where you observed it, when, and — critically — what you think it means sociologically. The best field notes use a three-layer framework: descriptive, analytical, and reflexive."
  },
  {
    num: "Room 3", title: "The Ethics of Looking", desc: "On observation, consent, and power dynamics in everyday research",
    content: "Every act of observation involves a relationship of power. The observer holds the pen. The observed does not choose to be documented. Any honest sociological practice must reckon with this imbalance — not by pretending it doesn't exist, but by being transparent about it."
  },
  {
    num: "Room 4", title: "You Are Allowed to Doubt", desc: "On uncertainty, imposter syndrome, and the epistemology of not knowing",
    content: "Not knowing is the beginning of sociological thinking, not the end. The researcher who is certain of what they will find before entering the field is not doing sociology — they are doing confirmation. Your standpoint is not a flaw."
  },
  {
    num: "Room 5", title: "Prompts for Sociological Thinking", desc: "A library of open questions to make you see differently",
    content: "prompts"
  },
];

const WritingRoom = () => {
  const [openRoom, setOpenRoom] = useState<number | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const copyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="pt-[68px]">
      {/* Hero */}
      <div
        className="min-h-[360px] flex items-end p-8 md:p-[60px] relative bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80')" }}
      >
        <div className="absolute inset-0 bg-dark/70" />
        <div className="relative z-10">
          <h1 className="font-display font-bold text-5xl md:text-[60px] text-paper mb-3">The Writing Room</h1>
          <p className="font-body italic text-lg text-paper/70 max-w-[560px]">
            Five rooms for thinking, writing, and developing your sociological voice. Enter any room. Stay as long as you need.
          </p>
        </div>
      </div>

      {/* Paper */}
      <div className="bg-[#F5EDD8] min-h-screen py-[70px] px-6 md:px-[60px]">
        <div className="max-w-[760px] mx-auto">
          {rooms.map((room, i) => (
            <div key={i} className="border border-primary/[0.13] rounded mb-3 overflow-hidden">
              <div
                className="bg-paper-2 px-7 py-[22px] cursor-pointer flex justify-between items-center hover:bg-primary/[0.04] transition-colors"
                onClick={() => setOpenRoom(openRoom === i ? null : i)}
              >
                <div>
                  <span className="font-mono text-[10px] text-amber tracking-[2px] uppercase block mb-1">{room.num}</span>
                  <div className="font-display font-semibold text-2xl text-foreground">{room.title}</div>
                  <div className="font-body italic text-sm text-ink-2">{room.desc}</div>
                </div>
                <span className={`text-lg text-primary transition-transform flex-shrink-0 ${openRoom === i ? "rotate-180" : ""}`}>▾</span>
              </div>
              <div className={`accordion-body-content ${openRoom === i ? "open" : ""}`}>
                <div className="p-7 bg-paper">
                  {room.content === "prompts" ? (
                    <>
                      <p className="font-body text-[15px] text-ink-2 leading-[1.8] mb-6">These are not exercises. They are invitations. Pick one, carry it with you for a day, and see what it opens up.</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {prompts.map((p, pi) => (
                          <div key={pi} className="bg-paper-2 border border-primary/[0.13] rounded p-5">
                            <div className="font-mono text-[9px] tracking-[1.5px] uppercase text-amber mb-2">{p.tag}</div>
                            <div className="font-body italic text-[15px] text-foreground leading-relaxed mb-3">"{p.text}"</div>
                            <button
                              className="font-mono text-[10px] text-primary tracking-wider uppercase cursor-pointer bg-transparent border-none hover:text-coral transition-colors"
                              onClick={() => copyText(p.text, pi)}
                            >
                              {copiedIdx === pi ? "✓ Copied" : "Copy prompt"}
                            </button>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="font-body text-[17px] text-ink-2 leading-[1.9]">{room.content}</p>
                  )}
                </div>
              </div>
            </div>
          ))}

          <div className="text-center py-12">
            <p className="font-body italic text-xl text-ink-2 leading-relaxed">
              "This room belongs to everyone who has ever felt like they weren't enough to be a researcher. You are. Come in."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WritingRoom;
