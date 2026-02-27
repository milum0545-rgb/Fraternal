const AutomationLadderVisual = () => {
  const levels = [
    { label: "Agentic", sublabel: "Reimagining Operations", color: "hsl(var(--primary))", opacity: 1 },
    { label: "Integrated", sublabel: "Autopilot", color: "hsl(var(--primary))", opacity: 0.8 },
    { label: "Injected", sublabel: "Removing Bottlenecks", color: "hsl(var(--primary))", opacity: 0.6 },
    { label: "Insight", sublabel: "Seeing Ahead", color: "hsl(var(--primary))", opacity: 0.4 },
  ];

  return (
    <div className="flex justify-center">
      <div className="bg-white  border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 500 320" className="w-full max-w-lg -mt-8" aria-label="Automation Ladder visual">
        <rect x="0" y="0" width="500" height="320" fill="#ffffff" />
        {/* Ladder rails */}
        <line x1="120" y1="30" x2="120" y2="300" stroke="hsl(var(--border))" strokeWidth="3" />
        <line x1="380" y1="30" x2="380" y2="300" stroke="hsl(var(--border))" strokeWidth="3" />

        {/* Ladder rungs and labels */}
        {levels.map((level, i) => {
          const y = 60 + i * 70;
          return (
            <g key={level.label}>
              {/* Rung background */}
              <rect
                x="120"
                y={y - 20}
                width="260"
                height="40"
                rx="6"
                fill={level.color}
                opacity={level.opacity * 0.15}
                stroke={level.color}
                strokeWidth="1"
                strokeOpacity={level.opacity * 0.5}
              />
              {/* Rung line */}
              <line x1="120" y1={y} x2="380" y2={y} stroke={level.color} strokeWidth="2" strokeOpacity={level.opacity} />
              {/* Level number */}
              <text x="90" y={y + 5} textAnchor="middle" fill="#000000" fontSize="14" fontWeight="700" opacity={level.opacity}>
                0{4 - i}
              </text>
              {/* Label */}
              <text x="250" y={y - 2} textAnchor="middle" fill="#000000" fontSize="15" fontWeight="600">
                {level.label}
              </text>
              <text x="250" y={y + 14} textAnchor="middle" fill="#374151" fontSize="11">
                {level.sublabel}
              </text>
            </g>
          );
        })}

        {/* Arrow pointing up */}
        <polygon points="410,60 420,90 400,90" fill="#000000" opacity="0.7" />
        <text x="410" y="110" textAnchor="middle" fill="#000000" fontSize="10" fontWeight="600" opacity="0.7">
          MATURITY
        </text>
        </svg>
        <div className="mt-4 flex justify-center text-sm text-black">Automation Ladder</div>
      </div>
    </div>
  );
};

export default AutomationLadderVisual;
