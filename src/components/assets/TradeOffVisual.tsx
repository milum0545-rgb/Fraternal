const TradeOffVisual = () => {
  const items = [
    { label: "Buy", score: 35, color: "hsl(var(--destructive))" },
    { label: "Build", score: 45, color: "hsl(var(--destructive))" },
    { label: "Partner", score: 90, color: "hsl(var(--primary))" },
  ];

  return (
    <div className="flex justify-center py-8">
      <div className="border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 500 200" className="w-full max-w-lg" aria-label="Buy Build Partner comparison">
        {items.map((item, i) => {
          const y = 30 + i * 60;
          const barW = (item.score / 100) * 300;
          return (
            <g key={item.label}>
              {/* Label */}
              <text x="80" y={y + 20} textAnchor="end" fill="hsl(var(--foreground))" fontSize="14" fontWeight="600">
                {item.label}
              </text>
              {/* Track */}
              <rect x="95" y={y + 6} width="300" height="24" rx="12" fill="hsl(var(--border))" opacity="0.3" />
              {/* Bar */}
              <rect x="95" y={y + 6} width={barW} height="24" rx="12" fill={item.color} opacity="0.7" />
              {/* Score */}
              <text x={95 + barW + 10} y={y + 22} fill="hsl(var(--muted-foreground))" fontSize="12" fontWeight="500">
                {item.score}%
              </text>
            </g>
          );
        })}
        {/* Axis label */}
        <text x="245" y="195" textAnchor="middle" fill="hsl(var(--primary))" fontSize="12">
          Speed · Flexibility · Expertise · ROI
        </text>
        </svg>
      </div>
    </div>
  );
};

export default TradeOffVisual;
