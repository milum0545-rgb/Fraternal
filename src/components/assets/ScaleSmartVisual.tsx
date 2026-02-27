const ScaleSmartVisual = () => {
  const stages = [
    { label: "Pilot", sub: "Solution", w: 60, h: 50 },
    { label: "Measurable", sub: "Impact", w: 80, h: 65 },
    { label: "Enterprise", sub: "Scale", w: 100, h: 80 },
  ];

  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 500 180" className="w-full max-w-md" aria-label="Start small, prove value, scale smart diagram">
        {stages.map((s, i) => {
          const x = 80 + i * 150;
          const y = 130 - s.h;
          return (
            <g key={s.label}>
              {/* Growing block */}
              <rect x={x - s.w / 2} y={y} width={s.w} height={s.h} rx="6"
                fill="hsl(var(--primary))" fillOpacity={0.06 + i * 0.06}
                stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity={0.3 + i * 0.2} />

              {/* Inner modules for composability feel */}
              {Array.from({ length: i + 1 }).map((_, j) => (
                <rect key={j} x={x - s.w / 2 + 6 + j * (s.w / (i + 1) - 4)}
                  y={y + 8} width={s.w / (i + 1) - 8} height={s.h - 30} rx="3"
                  fill="hsl(var(--primary))" fillOpacity={0.08 + j * 0.04}
                  stroke="hsl(var(--border))" strokeWidth="0.5" />
              ))}

              {/* Arrow connector */}
              {i < stages.length - 1 && (
                <g>
                  <line x1={x + s.w / 2 + 8} y1="100" x2={x + 150 - stages[i + 1].w / 2 - 8} y2="100"
                    stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="4 3" />
                  <polygon points={`${x + 150 - stages[i + 1].w / 2 - 8},95 ${x + 150 - stages[i + 1].w / 2},100 ${x + 150 - stages[i + 1].w / 2 - 8},105`}
                    fill="hsl(var(--primary))" fillOpacity="0.5" />
                </g>
              )}

              {/* Labels */}
              <text x={x} y="150" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="9" fontWeight="600">{s.label}</text>
              <text x={x} y="162" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="8">{s.sub}</text>
            </g>
          );
        })}
        </svg>
      </div>
    </div>
  );
};

export default ScaleSmartVisual;
