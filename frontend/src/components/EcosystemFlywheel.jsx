import React from "react";
import { motion } from "framer-motion";

// Animated ecosystem flywheel: center AI core orbited by Creators, Viewers, Advertisers
export default function EcosystemFlywheel() {
  const nodes = [
    { label: "CREATORS", angle: -90, color: "#f8fafc" },
    { label: "VIEWERS", angle: 30, color: "#f8fafc" },
    { label: "ADVERTISERS", angle: 150, color: "#f8fafc" },
  ];

  const R = 170; // orbit radius
  const cx = 250;
  const cy = 250;

  return (
    <div className="relative w-full aspect-square max-w-[520px] mx-auto">
      {/* outer glow */}
      <div className="absolute inset-8 rounded-full bg-orange-600/10 blur-3xl" />

      <svg
        viewBox="0 0 500 500"
        className="relative w-full h-full"
        data-testid="hero-flywheel-svg"
      >
        <defs>
          <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#ea580c" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0" />
            <stop offset="50%" stopColor="#ea580c" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Concentric grid rings */}
        {[60, 110, 170, 220].map((r, i) => (
          <circle
            key={r}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeDasharray={i % 2 === 0 ? "0" : "2 6"}
          />
        ))}

        {/* Cross hairs */}
        <line x1="20" y1={cy} x2="480" y2={cy} stroke="rgba(255,255,255,0.04)" />
        <line x1={cx} y1="20" x2={cx} y2="480" stroke="rgba(255,255,255,0.04)" />

        {/* Rotating orbit ring */}
        <g className="spin-slow" style={{ transformOrigin: "250px 250px" }}>
          <circle
            cx={cx}
            cy={cy}
            r={R}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="1.5"
            strokeDasharray="4 8"
          />
          <circle cx={cx + R} cy={cy} r="3" fill="#f97316" />
        </g>

        {/* Reverse orbit */}
        <g className="spin-rev" style={{ transformOrigin: "250px 250px" }}>
          <circle
            cx={cx}
            cy={cy}
            r={110}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="2 10"
          />
          <circle cx={cx} cy={cy - 110} r="2" fill="#ffffff" opacity="0.6" />
        </g>

        {/* Connector lines from center to nodes */}
        {nodes.map((n) => {
          const rad = (n.angle * Math.PI) / 180;
          const x = cx + Math.cos(rad) * R;
          const y = cy + Math.sin(rad) * R;
          return (
            <line
              key={n.label}
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke="rgba(234,88,12,0.35)"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
          );
        })}

        {/* Center AI core */}
        <circle cx={cx} cy={cy} r="80" fill="url(#coreGrad)" className="animate-pulse-glow" />
        <circle cx={cx} cy={cy} r="42" fill="#000000" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="42" fill="none" stroke="#ea580c" strokeWidth="1" strokeDasharray="80 200" className="orbit-dash" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="JetBrains Mono" letterSpacing="2">
          F3 · AI
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fill="#ea580c" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="3">
          CORE
        </text>

        {/* Orbital nodes */}
        {nodes.map((n, idx) => {
          const rad = (n.angle * Math.PI) / 180;
          const x = cx + Math.cos(rad) * R;
          const y = cy + Math.sin(rad) * R;
          return (
            <g key={n.label}>
              <circle cx={x} cy={y} r="22" fill="#0a0a0a" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
              <circle cx={x} cy={y} r="4" fill={n.color} />
              <text
                x={x}
                y={y + 42}
                textAnchor="middle"
                fill="#a1a1aa"
                fontSize="9"
                fontFamily="JetBrains Mono"
                letterSpacing="2"
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Floating data labels */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute -top-2 left-2 hidden md:flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-zinc-500"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
        Live ecosystem
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute -bottom-2 right-2 hidden md:block text-[10px] font-mono uppercase tracking-widest text-zinc-500"
      >
        04 · Connected nodes
      </motion.div>
    </div>
  );
}
