const ExpertiseTimelineVisual = () => {
  const milestones = [
    { year: "2010", label: "Legacy Systems", sub: "Modernisation" },
    { year: "2014", label: "Application", sub: "Integration" },
    { year: "2018", label: "Advanced Data", sub: "Management" },
    { year: "2022", label: "Composable", sub: "Automation" },
    { year: "2024+", label: "Scalable AI", sub: "Platforms" },
  ];

  return (
    <div className="flex justify-center py-8">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 720 160" className="w-full max-w-3xl" aria-label="14+ years expertise timeline">
        <defs>
          <linearGradient id="tl-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.7" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Main timeline bar */}
        <rect x="60" y="68" width="600" height="4" rx="2" fill="url(#tl-line)" />

        {/* Arrow head */}
        <polygon points="660,70 670,70 665,60" fill="hsl(var(--primary))" opacity="0.8" />
        <polygon points="660,70 670,70 665,80" fill="hsl(var(--primary))" opacity="0.8" />

        {milestones.map((m, i) => {
          const x = 80 + i * 140;
          return (
            <g key={m.year}>
              {/* Node */}
              <circle cx={x} cy="70" r="8" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="2" strokeOpacity={0.4 + i * 0.15} />
              <circle cx={x} cy="70" r="3" fill="hsl(var(--primary))" fillOpacity={0.3 + i * 0.18} />

              {/* Year label */}
              <text x={x} y="105" textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontWeight="700">{m.year}</text>

              {/* Description */}
              <text x={x} y="32" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="9" fontWeight="600">{m.label}</text>
              <text x={x} y="44" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="8">{m.sub}</text>

              {/* Tick */}
              <line x1={x} y1="50" x2={x} y2="62" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.5" />
            </g>
          );
        })}

        <text x="360" y="145" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontWeight="600" letterSpacing="2">14+ YEARS OF ENGINEERING EXCELLENCE</text>
        </svg>
        <div className="mt-4 flex justify-center text-sm text-white">Expertise Timeline</div>
      </div>
    </div>
  );
};

export default ExpertiseTimelineVisual;
