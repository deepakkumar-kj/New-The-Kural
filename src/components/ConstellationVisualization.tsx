import { useEffect, useRef, useState } from "react";
import SectionLabel from "./SectionLabel";
import { Link } from "react-router-dom";

const nodes = [
  { x: 120, y: 180, r: 6, label: "Informal Economy at City Margin", type: "Vernacular", color: "amber" },
  { x: 220, y: 80, r: 5, label: "Morning Commute Performativity", type: "Seeing Society", color: "teal" },
  { x: 350, y: 200, r: 8, label: "Domestic Surveillance", type: "Analyses", color: "coral" },
  { x: 460, y: 100, r: 5, label: "Language & Gatekeeping", type: "Analyses", color: "coral" },
  { x: 580, y: 250, r: 6, label: "WhatsApp & Intimacy", type: "Seeing Society", color: "teal" },
  { x: 700, y: 120, r: 7, label: "The Queue as Social Fact", type: "Vernacular", color: "amber" },
  { x: 820, y: 200, r: 5, label: "Platform Labor Precarity", type: "Analyses", color: "coral" },
  { x: 940, y: 100, r: 6, label: "Urban Space & Power", type: "Seeing Society", color: "teal" },
  { x: 180, y: 300, r: 4, label: "Caste in Marketplace", type: "Vernacular", color: "amber" },
  { x: 420, y: 320, r: 5, label: "Climate Grief Rituals", type: "Analyses", color: "coral" },
  { x: 650, y: 330, r: 6, label: "Digital Double Consciousness", type: "Analyses", color: "coral" },
  { x: 870, y: 320, r: 4, label: "Food & Class Identity", type: "Vernacular", color: "amber" },
  { x: 280, y: 150, r: 4, label: "Commuter Eye Contact", type: "Seeing Society", color: "teal" },
  { x: 770, y: 280, r: 5, label: "Surveillance & Trust", type: "Analyses", color: "coral" },
  { x: 530, y: 170, r: 4, label: "WhatsApp Obligation", type: "Seeing Society", color: "teal" },
];

const edges = [
  [0, 1], [0, 8], [1, 2], [1, 12], [2, 3], [2, 13], [3, 4], [3, 14],
  [4, 5], [4, 14], [5, 6], [5, 11], [6, 7], [6, 13], [7, 11],
  [8, 9], [9, 10], [10, 11], [10, 13], [12, 14], [2, 9], [0, 12], [5, 14],
];

const colorMap: Record<string, string> = {
  amber: "hsl(36, 37%, 47%)",
  teal: "hsl(178, 36%, 27%)",
  coral: "hsl(10, 56%, 51%)",
};

const glowMap: Record<string, string> = {
  amber: "181,135,58",
  teal: "44,95,93",
  coral: "201,79,58",
};

const ConstellationVisualization = () => {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; label: string; type: string } | null>(null);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated starfield background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };
    resize();

    const stars = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      r: Math.random() * 1.2 + 0.3,
      speed: Math.random() * 0.3 + 0.1,
      phase: Math.random() * Math.PI * 2,
    }));

    let frame: number;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      stars.forEach((s) => {
        const alpha = 0.3 + 0.4 * Math.sin(t * 0.001 * s.speed + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(181,135,58,${alpha})`;
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Animated node glow
  useEffect(() => {
    if (!svgRef.current) return;
    const glows = svgRef.current.querySelectorAll(".c-glow");
    const animations: number[] = [];

    glows.forEach((gEl, i) => {
      let t = Math.random() * Math.PI * 2;
      const node = nodes[i];
      const animate = () => {
        t += 0.015;
        const s = 0.5 + 0.5 * Math.sin(t);
        gEl.setAttribute("opacity", String(0.15 + s * 0.5));
        gEl.setAttribute("r", String(node.r + 4 + s * 5));
        animations.push(requestAnimationFrame(animate));
      };
      animations.push(requestAnimationFrame(animate));
    });

    return () => animations.forEach(cancelAnimationFrame);
  }, []);

  // Get connected edges for a hovered node
  const getConnectedEdges = (nodeIdx: number) =>
    edges.filter(([a, b]) => a === nodeIdx || b === nodeIdx);

  return (
    <section className="bg-dark py-20 px-6 md:px-[60px] relative overflow-hidden">
      <div className="text-center max-w-[620px] mx-auto mb-9 relative z-10">
        <SectionLabel className="text-amber">The Constellation of Observations</SectionLabel>
        <h2 className="font-display font-semibold text-4xl text-paper">
          Every Point of Light Is a Field Observation
        </h2>
        <p className="font-body italic text-[17px] text-paper/60 mt-3">
          Every line is a theoretical connection. Together, they form a living map of collective sociological knowledge.
        </p>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mb-6 relative z-10">
        {[
          { color: "bg-amber", label: "Criticulture" },
          { color: "bg-primary", label: "Seeing Society" },
          { color: "bg-coral", label: "Analyses & Interventions" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
            <span className="font-mono text-[9px] tracking-[1.5px] uppercase text-paper/40">{item.label}</span>
          </div>
        ))}
      </div>

      <Link
        to="/explore"
        className="block max-w-[1100px] mx-auto relative h-[420px] rounded-lg border border-primary/20 overflow-hidden cursor-pointer no-underline"
      >
        {/* Starfield canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(60_5%_11%/0.8)_100%)]" />

        <svg
          ref={svgRef}
          viewBox="0 0 1100 400"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full relative z-[1]"
          onMouseLeave={() => { setTooltip(null); setHoveredNode(null); }}
        >
          {/* Edge lines */}
          {edges.map(([a, b], i) => {
            const isHighlighted = hoveredNode !== null && (a === hoveredNode || b === hoveredNode);
            const isDimmed = hoveredNode !== null && !isHighlighted;
            return (
              <line
                key={i}
                x1={nodes[a].x} y1={nodes[a].y}
                x2={nodes[b].x} y2={nodes[b].y}
                stroke={isHighlighted ? "rgba(181,135,58,.6)" : "rgba(44,95,93,.2)"}
                strokeWidth={isHighlighted ? "1.5" : "0.8"}
                opacity={isDimmed ? 0.08 : 1}
                style={{ transition: "all 0.3s ease" }}
              />
            );
          })}

          {/* Nodes */}
          {nodes.map((n, i) => {
            const isHovered = hoveredNode === i;
            const isConnected = hoveredNode !== null && getConnectedEdges(hoveredNode).some(([a, b]) => a === i || b === i);
            const isDimmed = hoveredNode !== null && !isHovered && !isConnected;
            return (
              <g
                key={i}
                className="cursor-pointer"
                onMouseEnter={() => { setTooltip({ x: n.x, y: n.y, label: n.label, type: n.type }); setHoveredNode(i); }}
                onMouseLeave={() => { setTooltip(null); setHoveredNode(null); }}
                style={{ transition: "opacity 0.3s ease" }}
                opacity={isDimmed ? 0.2 : 1}
              >
                {/* Outer glow ring */}
                <circle
                  className="c-glow"
                  cx={n.x} cy={n.y} r={n.r + 5}
                  fill={`rgba(${glowMap[n.color]},.12)`}
                  opacity="0.15"
                />
                {/* Core circle */}
                <circle
                  cx={n.x} cy={n.y}
                  r={isHovered ? n.r + 2 : n.r}
                  fill={colorMap[n.color]}
                  opacity="0.9"
                  style={{ transition: "r 0.2s ease" }}
                />
                {/* Inner bright point */}
                <circle
                  cx={n.x} cy={n.y}
                  r={n.r * 0.35}
                  fill="white"
                  opacity={isHovered ? 0.8 : 0.4}
                />
              </g>
            );
          })}
        </svg>

        {/* Tooltip */}
        {tooltip && (
          <div
            className="absolute bg-dark-2/95 backdrop-blur-sm border border-amber/30 rounded-md px-4 py-3 pointer-events-none z-10 max-w-[260px] shadow-lg"
            style={{ left: Math.min(tooltip.x + 15, 820), top: Math.max(tooltip.y - 50, 10) }}
          >
            <div className="font-ui text-[13px] font-semibold text-paper mb-1">{tooltip.label}</div>
            <div className="font-mono text-[9px] text-amber tracking-wider uppercase">{tooltip.type}</div>
          </div>
        )}

        {/* Bottom CTA bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark via-dark/80 to-transparent p-8 text-center z-[2]">
          <span className="font-ui text-sm font-medium text-paper inline-flex items-center gap-2">
            <span className="border-b border-coral pb-0.5">Explore the full constellation →</span>
          </span>
        </div>
      </Link>
    </section>
  );
};

export default ConstellationVisualization;
