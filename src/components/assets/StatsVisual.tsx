import React from "react";

const StatsVisual = () => {
  const stats = [
    {
      pct: 20,
      color: "#F56565", // red
      value: "20%",
      label: "Cost of Inefficiency",
    },
    {
      pct: 30,
      color: "#48BB78", // green
      value: "15-30%",
      label: "Productivity Premium",
    },
    {
      pct: 70,
      color: "#F6AD55", // orange
      value: "$70bn",
      label: "Automation Market",
    },
  ];

  const radius = 50;
  const stroke = 10;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex justify-center gap-8 py-4">
      {stats.map((stat) => {
        const dash = (stat.pct / 100) * circumference;
        const gap = circumference - dash;

        return (
          <div key={stat.label} className="flex flex-col items-center">
            <svg width={120} height={120}>
              {/* Background circle */}
              <circle
                cx={60}
                cy={60}
                r={radius}
                fill="none"
                stroke="#E5E7EB"
                strokeWidth={stroke}
              />
              {/* Progress circle */}
              <circle
                cx={60}
                cy={60}
                r={radius}
                fill="none"
                stroke={stat.color}
                strokeWidth={stroke}
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={circumference / 4} 
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
              <text
                x="60"
                y="65"
                textAnchor="middle"
                fontSize="16"
                fontWeight="700"
                fill={stat.color}
              >
                {stat.value}
              </text>
            </svg>
            <div className="text-center mt-2">
              <div className="font-semibold text-xs">{stat.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsVisual;
