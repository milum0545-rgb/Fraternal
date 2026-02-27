const GetStartedVisual = () => {
  const steps = [
    { label: "You Bring\nChallenges", emoji: "📋" },
    { label: "We Assess\nFeasibility", emoji: "🔍" },
    { label: "You Walk Away\nwith a Roadmap", emoji: "🗺️" },
  ];

  return (
    <div className="flex justify-center py-6">
      <div className="bg-card border border-border rounded-lg p-8 overflow-hidden">
        <svg viewBox="0 0 500 110" className="w-full max-w-lg" aria-label="Get started process flow">
        {/* Connecting arrows */}
        <line x1="130" y1="40" x2="200" y2="40" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.4" />
        <polygon points="195,36 205,40 195,44" fill="hsl(var(--primary))" opacity="0.5" />
        <line x1="310" y1="40" x2="370" y2="40" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.4" />
        <polygon points="365,36 375,40 365,44" fill="hsl(var(--primary))" opacity="0.5" />

        {steps.map((step, i) => {
          const x = 80 + i * 170;
          return (
            <g key={i}>
              <rect x={x - 45} y={10} width="90" height="60" rx="10" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity={0.3 + i * 0.15} />
              <text x={x} y={36} textAnchor="middle" fontSize="18">{step.emoji}</text>
              {step.label.split("\n").map((line, li) => (
                <text key={li} x={x} y={86 + li * 14} textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontWeight="500">
                  {line}
                </text>
              ))}
            </g>
          );
        })}
        </svg>
        <div className="mt-4 flex justify-center text-sm text-white">How To Get Started</div>
      </div>
    </div>
  );
};

export default GetStartedVisual;
