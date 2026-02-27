const MissionVisual = () => {
  const pillars = [
    { label: "Better Decisions", x: 100 },
    { label: "Optimise Operations", x: 250 },
    { label: "Accelerate Value", x: 400 },
  ];

  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden contents">
        <svg viewBox="0 0 500 140" className="w-full max-w-lg" aria-label="Mission pillars visual">
        {/* Base line */}
        <line x1="60" y1="60" x2="440" y2="60" stroke="hsl(var(--primary))" strokeWidth="2" opacity="0.3" />

        {pillars.map((p, i) => (
          <g key={p.label}>
            {/* Pillar */}
            <rect x={p.x - 30} y={40} width="60" height="40" rx="6" fill="hsl(var(--primary))" fillOpacity={0.1 + i * 0.05} stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.4" />
            {/* Diamond dot */}
            <circle cx={p.x} cy={80} r="5" fill="hsl(var(--primary))" />
            {/* Label */}
            <text x={p.x} y={35} textAnchor="middle" fill="#000000" fontSize="11" fontWeight="600">
              {p.label}
            </text>
            {/* Bottom label */}
            <text x={p.x} y={110} textAnchor="middle" fill="#000000" fontSize="12">
              {["Insight-driven", "Process-led", "Outcome-focused"][i]}
            </text>
          </g>
        ))}

        {/* Connecting arrows */}
        <polygon points="165,77 175,80 165,83" fill="hsl(var(--primary))" opacity="0.5" />
        <polygon points="335,77 345,80 335,83" fill="hsl(var(--primary))" opacity="0.5" />
        </svg>
      </div>
    </div>
  );
};

export default MissionVisual;
