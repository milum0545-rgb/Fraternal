const ServiceFlowVisual = () => {
  const services = [
    { num: "01", label: "Strategy" },
    { num: "02", label: "Design" },
    { num: "03", label: "Automation" },
    { num: "04", label: "Analytics" },
    { num: "05", label: "AI Systems" },
    { num: "06", label: "Managed Services" },
  ];

  const cx = 250;
  const cy = 160;
  const r = 120;

  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden contents">
        <svg viewBox="0 0 500 320" className="w-full max-w-md" aria-label="Service portfolio flow">
        {/* Outer ring */}
        <circle cx={cx} cy={cy} r={r + 20} fill="none" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="4 3" />
        <circle cx={cx} cy={cy} r={r - 25} fill="hsl(var(--primary))" fillOpacity="0.03" />

        {/* Center label */}
        <text x={cx} y={cy - 6} textAnchor="middle" fill="hsl(var(--primary))" fontSize="12" fontWeight="600" opacity="0.8">
          END-TO-END
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10">
          Capability
        </text>

        {/* Service nodes around the circle */}
        {services.map((s, i) => {
          const angle = (i * 60 - 90) * (Math.PI / 180);
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          return (
            <g key={s.num}>
              {/* Connector line */}
              <line x1={cx} y1={cy} x2={x} y2={y} stroke="hsl(var(--border))" strokeWidth="1" opacity="0.4" />
              {/* Node */}
              <circle cx={x} cy={y} r="28" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.5" />
              <text x={x} y={y - 5} textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontWeight="700">
                {s.num}
              </text>
              <text x={x} y={y + 8} textAnchor="middle" fill="hsl(var(--foreground))" fontSize="8" fontWeight="500">
                {s.label}
              </text>
            </g>
          );
        })}
        </svg>
      </div>
    </div>
  );
};

export default ServiceFlowVisual;
