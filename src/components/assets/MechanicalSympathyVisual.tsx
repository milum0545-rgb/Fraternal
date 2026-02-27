const MechanicalSympathyVisual = () => {
  const qualities = [
    { label: "Security", icon: "🛡", angle: -45 },
    { label: "Reliability", icon: "✓", angle: 45 },
    { label: "Performance", icon: "⚡", angle: 135 },
    { label: "Cost-Efficiency", icon: "📉", angle: -135 },
  ];

  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 460 240" className="w-full max-w-md" aria-label="Mechanical sympathy: right tech for the right problem">
        <defs>
          <linearGradient id="ms-match" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Problem box */}
        <rect x="30" y="80" width="110" height="70" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />
        <text x="85" y="108" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10" fontWeight="700">Business</text>
        <text x="85" y="122" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10" fontWeight="700">Problem</text>
        <text x="85" y="140" textAnchor="middle" fill="hsl(var(--primary))" fontSize="8">Well-defined</text>

        {/* Precision match arrow */}
        <line x1="145" y1="115" x2="195" y2="115" stroke="url(#ms-match)" strokeWidth="3" />
        {/* Technology hexagon center */}
        <circle cx="260" cy="115" r="40" fill="white" fillOpacity="0.06" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.5" />


        {/* Quality indicators */}
        {qualities.map((q) => {
          const rad = (q.angle * Math.PI) / 180;
          const cx = 260 + 90 * Math.cos(rad);
          const cy = 115 + 70 * Math.sin(rad);
          return (
            <g key={q.label}>
              <line x1={260 + 42 * Math.cos(rad)} y1={115 + 42 * Math.sin(rad)} x2={cx} y2={cy}
                stroke="hsl(var(--border))" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.5" />
              <circle cx={cx} cy={cy} r="18" fill="white" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.35" />
              <text x={cx} y={cy - 2} textAnchor="middle" fontSize="11">{q.icon}</text>
              <text x={cx} y={cy + 30} textAnchor="middle" fill="hsl(var(--primary))" fontSize="7.5" fontWeight="500">{q.label}</text>
            </g>
          );
        })}
        </svg>
      </div>
    </div>
  );
};

export default MechanicalSympathyVisual;
