const OurMissionVisual = () => {
  return (
    <svg
      width="100%"
      height="auto"
      viewBox="0 0 1400 700"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-md"
    >
      <defs>
        <radialGradient id="circleGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c9eef4" />
          <stop offset="100%" stopColor="#a8dce5" />
        </radialGradient>

        <marker
          id="arrow"
          markerWidth="12"
          markerHeight="12"
          refX="10"
          refY="6"
          orient="auto"
        >
          <polygon points="0,0 12,6 0,12" fill="#9adbe8" />
        </marker>
      </defs>

      {/* Connector line */}
      <line
        x1="260"
        y1="350"
        x2="1140"
        y2="350"
        stroke="#9adbe8"
        strokeWidth="4"
        markerEnd="url(#arrow)"
      />

      {/* Mid arrows */}
      <polygon points="480,338 500,350 480,362" fill="#9adbe8" />
      <polygon points="880,338 900,350 880,362" fill="#9adbe8" />

      {/* Circles */}
      <circle cx="300" cy="350" r="120" fill="url(#circleGrad)" />
      <circle cx="700" cy="350" r="120" fill="url(#circleGrad)" />
      <circle cx="1100" cy="350" r="120" fill="url(#circleGrad)" />

      {/* ================= ICON 1: LIGHT BULB (FIXED + CENTERED) ================= */}
      <g fill="#0e3b4f">
        {/* Bulb head */}
        <circle cx="300" cy="325" r="45" />

        {/* Neck */}
        <rect x="285" y="360" width="30" height="22" rx="6" />

        {/* Base */}
        <rect x="287" y="382" width="26" height="28" rx="4" />

        {/* Base grooves */}
        <line
          x1="292"
          y1="392"
          x2="308"
          y2="392"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <line
          x1="292"
          y1="400"
          x2="308"
          y2="400"
          stroke="#ffffff"
          strokeWidth="2"
        />
      </g>

      {/* ================= ICON 2: CHECKLIST ================= */}
      <g stroke="#0e3b4f" strokeWidth="4" fill="none">
        <rect x="660" y="305" width="80" height="110" rx="12" />
        <rect x="685" y="285" width="30" height="25" rx="6" fill="#0e3b4f" />

        <polyline points="675,340 685,350 700,330" />
        <line x1="710" y1="340" x2="730" y2="340" />

        <polyline points="675,370 685,380 700,360" />
        <line x1="710" y1="370" x2="730" y2="370" />

        <polyline points="675,400 685,410 700,390" />
        <line x1="710" y1="400" x2="730" y2="400" />
      </g>

      {/* ================= ICON 3: GROWTH CHART ================= */}
      <g fill="#0e3b4f" stroke="#0e3b4f">
        <rect x="1060" y="365" width="20" height="35" />
        <rect x="1090" y="345" width="20" height="55" />
        <rect x="1120" y="320" width="20" height="80" />

        <polyline
          points="1060,315 1100,285 1140,265"
          fill="none"
          strokeWidth="5"
        />
        <polygon points="1140,255 1160,265 1140,275" />
      </g>

      {/* Titles */}
      <text
        x="300"
        y="150"
        textAnchor="middle"
        fontSize="42"
        fontFamily="Arial"
        fill="#000"
      >
        Better Decisions
      </text>

      <text
        x="700"
        y="150"
        textAnchor="middle"
        fontSize="42"
        fontFamily="Arial"
        fill="#000"
      >
        Optimise Operations
      </text>

      <text
        x="1100"
        y="150"
        textAnchor="middle"
        fontSize="42"
        fontFamily="Arial"
        fill="#000"
      >
        Accelerate Value
      </text>

      {/* Subtitles */}
      <text
        x="300"
        y="520"
        textAnchor="middle"
        fontSize="38"
        fontFamily="Arial"
        fill="#000"
      >
        Insight-driven
      </text>

      <text
        x="700"
        y="520"
        textAnchor="middle"
        fontSize="38"
        fontFamily="Arial"
        fill="#000"
      >
        Process-led
      </text>

      <text
        x="1100"
        y="520"
        textAnchor="middle"
        fontSize="38"
        fontFamily="Arial"
        fill="#000"
      >
        Outcome-focused
      </text>
    </svg>
  );
};

export default OurMissionVisual;
