"use client";

export default function SvgDefs() {
  return (
    <defs>

      {/* Blue */}

      <linearGradient
        id="blueGradient"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#2563EB" />
      </linearGradient>

      {/* Green */}

      <linearGradient
        id="greenGradient"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#42E8C7" />
        <stop offset="100%" stopColor="#11B998" />
      </linearGradient>

      {/* Orange */}

      <linearGradient
        id="orangeGradient"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#FFD564" />
        <stop offset="100%" stopColor="#FFB300" />
      </linearGradient>

      {/* Red */}

      <linearGradient
        id="redGradient"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#FF8080" />
        <stop offset="100%" stopColor="#F04438" />
      </linearGradient>

      {/* Premium Shadow */}

      <filter
        id="shadow"
        x="-50%"
        y="-50%"
        width="200%"
        height="200%"
      >
        <feDropShadow
          dx="0"
          dy="10"
          stdDeviation="14"
          floodOpacity="0.16"
          floodColor="#000"
        />
      </filter>

    </defs>
  );
}