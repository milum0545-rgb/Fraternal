const DigitalTwinVisual = () => {
  return (
    <div className="flex justify-center py-12">
      <div className="border-border rounded-xl p-8">
        <svg
          viewBox="0 0 1400 1300"
          className="w-full max-w-6xl"
          aria-label="Fraternal Twin Business Automation Illustration"
        >
          {/* ===== BACKGROUND ===== */}
          <rect width="1400" height="1300" fill="#ffffff" rx="16" />

          {/* ===== LEFT: Human / Your People ===== */}
          <g id="human">
            {/* Human figure */}
            <circle cx="150" cy="700" r="80" fill="#000000" /> {/* head */}
            <rect x="110" y="780" width="80" height="180" rx="10" fill="#000000" /> {/* body */}
            <line x1="70" y1="820" x2="230" y2="820" stroke="#000000" strokeWidth="20" strokeLinecap="round" /> {/* arms */}
            <line x1="130" y1="960" x2="130" y2="1130" stroke="#000000" strokeWidth="20" strokeLinecap="round" /> {/* left leg */}
            <line x1="170" y1="960" x2="170" y2="1130" stroke="#000000" strokeWidth="20" strokeLinecap="round" /> {/* right leg */}

            {/* Floating tasks above human head */}
            {["Task 1", "Task 2", "Task 3"].map((task, i) => {
              const spacing = 140;
              const cx = 150 + (i - 1) * spacing; // horizontal spacing
              const cy = 700 - 180; // vertical gap above head
              return (
                <g key={task}>
                  <circle cx={cx} cy={cy} r="50" fill="#000000" />
                  <text x={cx} y={cy + 5} textAnchor="middle" fontSize="16" fill="#ffffff" fontWeight="600">{task}</text>
                  <line x1={cx} y1={cy + 50} x2="150" y2="700" stroke="#000000" strokeWidth="3" strokeDasharray="6,6" />
                </g>
              );
            })}

            {/* Label below human */}
            <text x="150" y="1170" textAnchor="middle" fontSize="28" fontWeight="600" fill="#000000">
              Your People
            </text>
          </g>

          {/* ===== CENTER: Automation Nodes ===== */}
          <g id="automation-flow">
            <defs>
              <marker id="arrow" markerWidth="16" markerHeight="16" refX="9" refY="5" orient="auto">
                <path d="M0,0 L0,10 L10,5 z" fill="#000000" />
              </marker>
            </defs>

            {[
              { label: "Automation", x: 400, y: 700 },
              { label: "Workflow", x: 550, y: 700 },
              { label: "AI Insights", x: 700, y: 700 },
            ].map((node, i, arr) => {
              const next = arr[i + 1];
              return (
                <g key={node.label}>
                  <circle cx={node.x} cy={node.y} r="40" fill="none" stroke="#000000" strokeWidth="3" />
                  <text x={node.x} y={node.y - 60} fontSize="16" fill="#000000" textAnchor="middle" fontWeight="600">{node.label}</text>
                  {next && (
                    <line
                      x1={node.x}
                      y1={node.y}
                      x2={next.x}
                      y2={next.y}
                      stroke="#000000"
                      strokeWidth="3"
                      strokeDasharray="6,6"
                      markerEnd="url(#arrow)"
                    />
                  )}
                </g>
              );
            })}

            {/* Line from human to first automation node */}
            <line x1="150" y1="700" x2="400" y2="700" stroke="#000000" strokeWidth="4" strokeDasharray="6,6" markerEnd="url(#arrow)" />
          </g>

          {/* ===== RIGHT: Fraternal Twin ===== */}
          <g id="digital-twin" transform="translate(950, 700)">
            {/* Twin figure */}
{/* Twin figure */}
<circle cx="0" cy="0" r="80" fill="url(#twinGradient)" /> {/* head */}
<rect x="-45" y="80" width="90" height="180" rx="12" fill="url(#twinGradient)" /> {/* body */}

{/* Arms */}
<line x1="-90" y1="120" x2="90" y2="120" stroke="url(#twinGradient)" strokeWidth="16" strokeLinecap="round" />

{/* Left leg */}
<line x1="-30" y1="260" x2="-30" y2="340" stroke="url(#twinGradient)" strokeWidth="16" strokeLinecap="round" />

{/* Right leg */}
<line x1="30" y1="260" x2="30" y2="340" stroke="url(#twinGradient)" strokeWidth="16" strokeLinecap="round" />


            {/* Twin thought bubbles above twin head (adjusted radius to fit text) */}
            {[
              { label: "Automates Workflows", x: -160 },
              { label: "Integrates Systems", x: 0 },
              { label: "Provides Insights", x: 160 },
            ].map((bubble) => {
              const cy = -160; // vertical gap above twin head
              const textLines = bubble.label.split(" "); // adjust radius based on text length
              const r = Math.max(50, textLines.join("").length * 3); // simple dynamic radius
              return (
                <g key={bubble.label}>
                  <circle cx={bubble.x} cy={cy} r={r} fill="#000000" />
                  <text x={bubble.x} y={cy - 5} fontSize="14" fill="#ffffff" textAnchor="middle" fontWeight="600">
                    {bubble.label}
                  </text>
                  <line x1={bubble.x} y1={cy + r} x2="0" y2="0" stroke="#000000" strokeWidth="3" strokeDasharray="6,6" />
                </g>
              );
            })}

            {/* Label below twin */}
            <text x="0" y="520" textAnchor="middle" fontSize="28" fontWeight="600" fill="#000000">
              Fraternal Twin System
            </text>
          </g>

          {/* ===== BOTTOM: Outcome ===== */}
          <g transform="translate(600, 1180)">
            <circle cx="0" cy="0" r="40" fill="none" stroke="#000000" strokeWidth="3" />
            <line x1="0" y1="0" x2="0" y2="-20" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="0" x2="18" y2="0" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
            <circle cx="0" cy="0" r="3" fill="#000000" />
            <text x="0" y="60" textAnchor="middle" fontSize="20" fontWeight="600" fill="#000000">
              Time Saved · Fewer Errors · Higher Productivity
            </text>
          </g>

          {/* ===== GRADIENT ===== */}
          <defs>
            <linearGradient id="twinGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default DigitalTwinVisual;
