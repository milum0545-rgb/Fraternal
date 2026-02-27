const ResponsibleAIVisual = () => {
  const pillars = [
    { label: "Data Privacy", icon: "🔒", x: 70 },
    { label: "Sovereignty", icon: "🏛", x: 190 },
    { label: "Compliance", icon: "📜", x: 310 },
    { label: "Ethical AI", icon: "⚖", x: 430 },
  ];

  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 520 220" className="w-full max-w-lg" aria-label="Responsible AI governance framework">
        <defs>
          <linearGradient id="rai-pipe" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Shield backdrop */}
        <path d="M260,20 L360,50 L360,120 Q360,180 260,200 Q160,180 160,120 L160,50 Z"
          fill="hsl(var(--primary))" fillOpacity="0.03" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.2" />

        {/* Secure data pipeline */}
        <rect x="50" y="95" width="420" height="18" rx="9" fill="url(#rai-pipe)" />
        <text x="260" y="108" textAnchor="middle" fill="hsl(var(--primary))" fontSize="7" fontWeight="600" letterSpacing="1">SECURE DATA FLOW</text>

        {/* Animated data dots */}
        {[0, 1, 2].map(i => (
          <circle key={i} r="3" fill="hsl(var(--primary))" fillOpacity="0.6">
            <animateMotion dur={`${3 + i * 0.5}s`} repeatCount="indefinite" path={`M${70 + i * 40},104 L${450 - i * 40},104`} />
          </circle>
        ))}

        {/* Pillar nodes */}
        {pillars.map((p) => (
          <g key={p.label}>
            <line x1={p.x} y1="70" x2={p.x} y2="95" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.5" />
            <circle cx={p.x} cy="55" r="22" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.4" />
            <text x={p.x} y="58" textAnchor="middle" fontSize="14">{p.icon}</text>
            <text x={p.x} y="150" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="8.5" fontWeight="600">{p.label}</text>

            {/* Bottom connector */}
            <line x1={p.x} y1="113" x2={p.x} y2="140" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.5" />
          </g>
        ))}

        {/* AI indicator */}
        <text x="260" y="220" textAnchor="middle" fill="hsl(var(--primary))" fontSize="12" fontWeight="600" letterSpacing="2">AI GOVERNANCE FRAMEWORK</text>
        </svg>
      </div>
    </div>
  );
};

export default ResponsibleAIVisual;
