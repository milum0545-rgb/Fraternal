import React from 'react';

const AIHeroBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      {/* SVG for animated elements */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1920 1080"
      >
        <defs>
          {/* Gradient definitions */}
          <linearGradient id="dataLineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4BF3B" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#D9A624" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#F4BF3B" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <radialGradient id="nodeGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4BF3B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F4BF3B" stopOpacity="0.2" />
          </radialGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="strongGlow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Animated grid pattern */}
        <g className="animated-grid" opacity="0.15">
          <path
            d="M 0 200 L 1920 200 M 0 400 L 1920 400 M 0 600 L 1920 600 M 0 800 L 1920 800"
            stroke="#F4BF3B"
            strokeWidth="1"
          />
          <path
            d="M 200 0 L 200 1080 M 400 0 L 400 1080 M 600 0 L 600 1080 M 800 0 L 800 1080 M 1000 0 L 1000 1080 M 1200 0 L 1200 1080 M 1400 0 L 1400 1080 M 1600 0 L 1600 1080 M 1800 0 L 1800 1080"
            stroke="#F4BF3B"
            strokeWidth="1"
          />
        </g>

        {/* Data flow lines */}
        <g className="data-lines">
          {/* Line 1 - Top left to bottom right */}
          <path
            d="M -100 200 Q 400 300, 800 400 T 2000 600"
            stroke="url(#dataLineGradient)"
            strokeWidth="2"
            fill="none"
            className="animate-flow"
            filter="url(#glow)"
          />

          {/* Line 2 - Left to right */}
          <path
            d="M 0 500 Q 500 450, 1000 480 T 1920 520"
            stroke="url(#dataLineGradient)"
            strokeWidth="2"
            fill="none"
            className="animate-flow-delay1"
            filter="url(#glow)"
          />

          {/* Line 3 - Diagonal */}
          <path
            d="M 1920 100 Q 1400 300, 960 450 Q 500 600, 0 750"
            stroke="url(#dataLineGradient)"
            strokeWidth="2"
            fill="none"
            className="animate-flow-delay2"
            filter="url(#glow)"
          />

          {/* Line 4 - Bottom flowing */}
          <path
            d="M -50 800 Q 400 750, 800 800 Q 1200 850, 1920 820"
            stroke="url(#dataLineGradient)"
            strokeWidth="2"
            fill="none"
            className="animate-flow-delay3"
            filter="url(#glow)"
          />
        </g>

        {/* Network nodes with connections */}
        <g className="network-nodes">
          {/* Node 1 */}
          <circle cx="300" cy="250" r="8" fill="#F4BF3B" filter="url(#strongGlow)" className="animate-pulse" />
          <circle cx="300" cy="250" r="15" fill="none" stroke="#F4BF3B" opacity="0.4" className="animate-pulse-ring" />

          {/* Node 2 */}
          <circle cx="800" cy="400" r="8" fill="#F4BF3B" filter="url(#strongGlow)" className="animate-pulse" style={{ animationDelay: "0.3s" }} />
          <circle cx="800" cy="400" r="15" fill="none" stroke="#F4BF3B" opacity="0.4" className="animate-pulse-ring" style={{ animationDelay: "0.3s" }} />

          {/* Node 3 */}
          <circle cx="1500" cy="300" r="8" fill="#F4BF3B" filter="url(#strongGlow)" className="animate-pulse" style={{ animationDelay: "0.6s" }} />
          <circle cx="1500" cy="300" r="15" fill="none" stroke="#F4BF3B" opacity="0.4" className="animate-pulse-ring" style={{ animationDelay: "0.6s" }} />

          {/* Node 4 */}
          <circle cx="600" cy="750" r="8" fill="#F4BF3B" filter="url(#strongGlow)" className="animate-pulse" style={{ animationDelay: "0.9s" }} />
          <circle cx="600" cy="750" r="15" fill="none" stroke="#F4BF3B" opacity="0.4" className="animate-pulse-ring" style={{ animationDelay: "0.9s" }} />

          {/* Node 5 */}
          <circle cx="1300" cy="650" r="8" fill="#F4BF3B" filter="url(#strongGlow)" className="animate-pulse" style={{ animationDelay: "0.45s" }} />
          <circle cx="1300" cy="650" r="15" fill="none" stroke="#F4BF3B" opacity="0.4" className="animate-pulse-ring" style={{ animationDelay: "0.45s" }} />

          {/* Connection lines between nodes */}
          <line x1="300" y1="250" x2="800" y2="400" stroke="#F4BF3B" strokeWidth="1" opacity="0.3" />
          <line x1="800" y1="400" x2="1500" y2="300" stroke="#F4BF3B" strokeWidth="1" opacity="0.3" />
          <line x1="600" y1="750" x2="1300" y2="650" stroke="#F4BF3B" strokeWidth="1" opacity="0.3" />
          <line x1="800" y1="400" x2="600" y2="750" stroke="#F4BF3B" strokeWidth="1" opacity="0.2" />
        </g>

        {/* Automation pipeline elements */}
        <g className="automation-elements" opacity="0.25">
          {/* Pipeline 1 */}
          <rect x="200" y="500" width="30" height="30" fill="none" stroke="#F4BF3B" rx="4" />
          <rect x="280" y="500" width="30" height="30" fill="none" stroke="#F4BF3B" rx="4" />
          <rect x="360" y="500" width="30" height="30" fill="none" stroke="#F4BF3B" rx="4" />
          <line x1="230" y1="515" x2="280" y2="515" stroke="#F4BF3B" strokeWidth="1" />
          <line x1="310" y1="515" x2="360" y2="515" stroke="#F4BF3B" strokeWidth="1" />

          {/* Pipeline 2 */}
          <rect x="1400" y="650" width="30" height="30" fill="none" stroke="#F4BF3B" rx="4" opacity="0.6" />
          <rect x="1480" y="650" width="30" height="30" fill="none" stroke="#F4BF3B" rx="4" opacity="0.6" />
          <rect x="1560" y="650" width="30" height="30" fill="none" stroke="#F4BF3B" rx="4" opacity="0.6" />
          <line x1="1430" y1="665" x2="1480" y2="665" stroke="#F4BF3B" strokeWidth="1" opacity="0.6" />
          <line x1="1510" y1="665" x2="1560" y2="665" stroke="#F4BF3B" strokeWidth="1" opacity="0.6" />
        </g>

        {/* Floating accent circles */}
        <g className="floating-accents">
          <circle cx="150" cy="150" r="40" fill="none" stroke="#F4BF3B" strokeWidth="1.5" opacity="0.2" className="animate-float" />
          <circle cx="1750" cy="900" r="50" fill="none" stroke="#F4BF3B" strokeWidth="1.5" opacity="0.2" className="animate-float-delay" />
          <circle cx="960" cy="1000" r="35" fill="none" stroke="#F4BF3B" strokeWidth="1.5" opacity="0.15" className="animate-float-delay2" />
        </g>
      </svg>

      {/* CSS-based animated particles overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
      </div>
    </div>
  );
};

export default AIHeroBackground;
