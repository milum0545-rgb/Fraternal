const GlobalPresenceVisual = () => {
  const regions = [
    { label: "APAC", x: 530, y: 140, dotX: 540, dotY: 120 },
    { label: "MIDDLE EAST", x: 400, y: 120, dotX: 410, dotY: 105 },
    { label: "UNITED STATES", x: 160, y: 110, dotX: 170, dotY: 95 },
  ];

  return (
    <div className="flex justify-center py-8">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 700 280" className="w-full max-w-2xl" aria-label="Global presence map showing APAC, US, and Middle East">
        <defs>
          <radialGradient id="gp-pulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Simplified world outline — abstract continental masses */}
        {/* Americas */}
        <ellipse cx="160" cy="130" rx="80" ry="60" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="0.8" opacity="0.5" />
        {/* Europe/Africa */}
        <ellipse cx="330" cy="140" rx="50" ry="70" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="0.8" opacity="0.5" />
        {/* Middle East / Central Asia */}
        <ellipse cx="410" cy="115" rx="40" ry="40" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="0.8" opacity="0.5" />
        {/* Asia Pacific */}
        <ellipse cx="540" cy="130" rx="75" ry="55" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="0.8" opacity="0.5" />
        {/* Australia */}
        <ellipse cx="570" cy="200" rx="35" ry="22" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="0.8" opacity="0.5" />

        {/* Grid lines */}
        {[60, 110, 160, 210].map(y => (
          <line key={y} x1="40" y1={y} x2="660" y2={y} stroke="hsl(var(--border))" strokeWidth="0.3" opacity="0.3" />
        ))}
        {[120, 240, 360, 480, 600].map(x => (
          <line key={x} x1={x} y1="40" x2={x} y2="230" stroke="hsl(var(--border))" strokeWidth="0.3" opacity="0.3" />
        ))}

        {/* Region markers */}
        {regions.map((r) => (
          <g key={r.label}>
            <circle cx={r.dotX} cy={r.dotY} r="18" fill="url(#gp-pulse)">
              <animate attributeName="r" values="14;22;14" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx={r.dotX} cy={r.dotY} r="5" fill="hsl(var(--primary))" />
            <rect x={r.x - 40} y={r.y} width="80" height="22" rx="4" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.4" />
            <text x={r.x} y={r.y + 15} textAnchor="middle" fill="hsl(var(--primary))" fontSize="8" fontWeight="700" letterSpacing="1">{r.label}</text>
          </g>
        ))}

        {/* Stats */}
        <text x="350" y="260" textAnchor="middle" fill="hsl(var(--primary))" fontSize="14" fontWeight="700">200+ Specialists</text>
        <text x="350" y="275" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" letterSpacing="1">DISTRIBUTED GLOBALLY</text>
        </svg>
        <div className="mt-4 flex justify-center text-sm text-white">Global Presence</div>
      </div>
    </div>
  );
};

export default GlobalPresenceVisual;
