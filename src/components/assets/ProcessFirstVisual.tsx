const ProcessFirstVisual = () => {
  const stages = [
    { label: "Operations", sub: "Mapping", icon: "📋" },
    { label: "Friction", sub: "Analysis", icon: "🔍" },
    { label: "Value", sub: "Identification", icon: "💎" },
    { label: "Technology", sub: "Enablement", icon: "⚙" },
  ];

  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 600 180" className="w-full max-w-xl" aria-label="Process-first approach infographic">
        <defs>
          <linearGradient id="pf-arrow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* Background flow arrow */}
        <rect x="40" y="60" width="520" height="50" rx="25" fill="url(#pf-arrow)" />

        {stages.map((s, i) => {
          const x = 90 + i * 140;
          return (
            <g key={s.label}>
              {/* Connector arrow */}
              {i < stages.length - 1 && (
                <polygon points={`${x + 45},85 ${x + 70},75 ${x + 70},95`} fill="hsl(var(--primary))" fillOpacity="0.3" />
              )}

              {/* Node circle */}
              <circle cx={x} cy="85" r="26" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity={0.3 + i * 0.2} />
              <text x={x} y="82" textAnchor="middle" fontSize="16">{s.icon}</text>
              <text x={x} y="97" textAnchor="middle" fill="hsl(var(--primary))" fontSize="7" fontWeight="700">{String(i + 1).padStart(2, '0')}</text>

              {/* Labels */}
              <text x={x} y="130" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="20" fontWeight="600">{s.label}</text>
            </g>
          );
        })}

        <text x="300" y="180" textAnchor="middle" fill="hsl(var(--primary))" fontSize="16" fontWeight="600" letterSpacing="2">BUSINESS WORKFLOW BEFORE TECHNOLOGY</text>
        </svg>
      </div>
    </div>
  );
};

export default ProcessFirstVisual;
