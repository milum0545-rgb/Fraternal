const CaseForChangeVisual = () => {
  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden contents">
        <svg viewBox="0 0 500 200" className="w-full max-w-md" aria-label="Case for change infographic">
        {/* Central node */}
        <circle cx="250" cy="100" r="40" fill="hsl(var(--primary))" fillOpacity="0.08" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.4" />
        <text x="250" y="95" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10" fontWeight="600">
          MODERN
        </text>
        <text x="250" y="110" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10" fontWeight="600">
          ENTERPRISE
        </text>

        {/* Pain points radiating outward */}
        {[
          { label: "Manual Work", angle: -135, emoji: "⚠" },
          { label: "Disconnected Systems", angle: -45, emoji: "🔗" },
          { label: "Idle Data", angle: 135, emoji: "📊" },
          { label: "Inefficient Processes", angle: 45, emoji: "⚡" },
        ].map((item) => {
          const rad = (item.angle * Math.PI) / 180;
          const ox = 250 + 110 * Math.cos(rad);
          const oy = 100 + 70 * Math.sin(rad);
          const mx = 250 + 50 * Math.cos(rad);
          const my = 100 + 32 * Math.sin(rad);
          return (
            <g key={item.label}>
              <line x1={mx} y1={my} x2={ox} y2={oy} stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
              <circle cx={ox} cy={oy} r="22" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
              <text x={ox} y={oy - 2} textAnchor="middle" fontSize="12" dominantBaseline="middle">
                {item.emoji}
              </text>
              <text x={ox} y={oy + 36} textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontWeight="500">
                {item.label}
              </text>
            </g>
          );
        })}
        </svg>
        <div className="mt-4 text-center text-sm text-muted-foreground">Case for Change</div>
      </div>
    </div>
  );
};

export default CaseForChangeVisual;
