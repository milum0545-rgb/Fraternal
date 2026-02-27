const EngagementPhasesVisual = () => {
  const phases = [
    { num: "1", label: "Discover" },
    { num: "2", label: "Design" },
    { num: "3", label: "Architect" },
    { num: "4", label: "Implement" },
    { num: "5", label: "Optimise" },
  ];

  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 560 100" className="w-full max-w-2xl" aria-label="Engagement phases timeline">
        {/* Timeline line */}
        <line x1="50" y1="40" x2="510" y2="40" stroke="hsl(var(--border))" strokeWidth="2" />

        {phases.map((p, i) => {
          const x = 50 + i * 115;
          return (
            <g key={p.num}>
              {/* Progress fill */}
              {i > 0 && (
                <line x1={x - 115} y1="40" x2={x} y2="40" stroke="hsl(var(--primary))" strokeWidth="2" opacity={1 - i * 0.15} />
              )}
              {/* Node */}
              <circle cx={x} cy={40} r="18" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="2" strokeOpacity={1 - i * 0.12} />
              <text x={x} y={44} textAnchor="middle" fill="hsl(var(--primary))" fontSize="13" fontWeight="700">
                {p.num}
              </text>
              {/* Label */}
              <text x={x} y={78} textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontWeight="500">
                {p.label}
              </text>
            </g>
          );
        })}
        </svg>
        <div className="mt-4 flex justify-center text-sm text-white">Engagement Phases</div>
      </div>
    </div>
  );
};

export default EngagementPhasesVisual;
