const ComposableArchVisual = () => {
  const blocks = [
    { label: "Auth", x: 60, y: 40 },
    { label: "Data", x: 170, y: 40 },
    { label: "Logic", x: 280, y: 40 },
    { label: "API", x: 115, y: 120 },
    { label: "UI", x: 225, y: 120 },
    { label: "AI", x: 335, y: 120 },
  ];

  const connections = [
    [0, 3], [0, 4], [1, 3], [1, 4], [2, 4], [2, 5], [3, 5], [1, 5],
  ];

  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 440 220" className="w-full max-w-md" aria-label="Composable and future-proof modular architecture">
        {/* Interface connections */}
        {connections.map(([a, b], i) => (
          <line key={i} x1={blocks[a].x + 35} y1={blocks[a].y + 25}
            x2={blocks[b].x + 35} y2={blocks[b].y + 25}
            stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3" />
        ))}

        {/* Modular blocks */}
        {blocks.map((b, i) => (
          <g key={b.label}>
            <rect x={b.x} y={b.y} width="70" height="50" rx="6"
              fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="1.5"
              strokeOpacity={0.35 + i * 0.08} />
            {/* Inner chip */}
            <rect x={b.x + 8} y={b.y + 8} width="54" height="18" rx="3"
              fill="hsl(var(--primary))" fillOpacity="0.06" />
            <text x={b.x + 35} y={b.y + 21} textAnchor="middle" fill="hsl(var(--primary))" fontSize="9" fontWeight="700">{b.label}</text>
            <text x={b.x + 35} y={b.y + 42} textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="7">Module</text>
          </g>
        ))}

        {/* Labels */}
        <text x="220" y="200" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="8" fontWeight="600" letterSpacing="2">LOOSELY COUPLED · EASY TO CHANGE · SCALABLE</text>
        </svg>
        <div className="mt-4 flex justify-center text-sm text-white">Composable Architecture</div>
      </div>
    </div>
  );
};

export default ComposableArchVisual;
