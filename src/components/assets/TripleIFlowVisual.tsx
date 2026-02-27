const TripleIFlowVisual = () => {
  const phases = [
    { label: "Ideate", icon: "💡", x: 80 },
    { label: "Incubate", icon: "🧪", x: 250 },
    { label: "Industrialise", icon: "🚀", x: 420 },
  ];

  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 500 120" className="w-full max-w-xl" aria-label="Ideate Incubate Industrialise flow">
        {/* Connecting line */}
        <line x1="130" y1="50" x2="370" y2="50" stroke="hsl(var(--primary))" strokeWidth="2" strokeDasharray="6 4" opacity="0.4" />

        {/* Arrow heads between nodes */}
        <polygon points="185,45 195,50 185,55" fill="hsl(var(--primary))" opacity="0.6" />
        <polygon points="355,45 365,50 355,55" fill="hsl(var(--primary))" opacity="0.6" />

        {phases.map((phase) => (
          <g key={phase.label}>
            {/* Circle */}
            <circle cx={phase.x} cy={50} r="32" fill="hsl(var(--primary))" fillOpacity="0.1" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.5" />
            <circle cx={phase.x} cy={50} r="24" fill="hsl(var(--primary))" fillOpacity="0.05" />
            {/* Icon */}
            <text x={phase.x} y={48} textAnchor="middle" fontSize="18" dominantBaseline="middle">
              {phase.icon}
            </text>
            {/* Label */}
            <text x={phase.x} y={100} textAnchor="middle" fill="hsl(var(--foreground))" fontSize="13" fontWeight="600">
              {phase.label}
            </text>
          </g>
        ))}
        </svg>
      </div>
    </div>
  );
};

export default TripleIFlowVisual;
