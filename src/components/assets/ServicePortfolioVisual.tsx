"use client";

import React from "react";

interface Service {
  title: string;
}

interface Props {
  services: Service[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

const ServicePortfolioVisual = ({
  services,
  activeIndex,
  setActiveIndex,
}: Props) => {
  const centerX = 260;
  const centerY = 260;
  const radius = 170; // distance from center

  // Auto-generate circular positions
  const getPosition = (index: number, total: number) => {
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  };

  return (
    <svg viewBox="0 0 520 520" className="w-full h-full">

      {/* Background */}
      <rect
        width="520"
        height="520"
        fill="hsl(var(--card))"
        rx="16"
      />

      {/* Center Circle */}
      <circle
        cx={centerX}
        cy={centerY}
        r="75"
        fill="hsl(var(--primary) / 0.1)"
        stroke="hsl(var(--primary))"
        strokeWidth="2"
      />

      <text
        x={centerX}
        y={centerY + 5}
        textAnchor="middle"
        fill="hsl(var(--primary))"
        fontSize="14"
        fontWeight="600"
      >
        Automation
      </text>

      {/* Outer Services */}
      {services.map((service, i) => {
        const pos = getPosition(i, services.length);
        const isActive = activeIndex === i;

        return (
          <g
            key={i}
            onClick={() => setActiveIndex(i)}
            style={{ cursor: "pointer" }}
          >
            {/* Connector Line */}
            <line
              x1={centerX}
              y1={centerY}
              x2={pos.x}
              y2={pos.y}
              stroke="hsl(var(--border))"
              strokeWidth="1"
            />

            {/* Circle */}
            <circle
              cx={pos.x}
              cy={pos.y}
              r="55"
              fill={
                isActive
                  ? "hsl(var(--primary))"
                  : "hsl(var(--muted))"
              }
              stroke="hsl(var(--border))"
              strokeWidth="2"
              style={{
                transition: "all 0.3s ease",
              }}
            />

            {/* Title */}
            <text
              x={pos.x}
              y={pos.y}
              textAnchor="middle"
              dy="4"
              fill={
                isActive
                  ? "#ffffff"
                  : "hsl(var(--foreground))"
              }
              fontSize="10"
              fontWeight="500"
            >
              {service.title.split(" ")[0]}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export default ServicePortfolioVisual;
