import React from 'react';
import { motion } from 'framer-motion';

export const HorizonVisual: React.FC = () => {
  return (
    <div className="relative w-full aspect-square max-w-[560px] mx-auto select-none pointer-events-none">
      {/* Primary Radial Atmospheric Horizon Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/30 via-brand-cyan/20 to-transparent rounded-full filter blur-3xl opacity-70 animate-pulse-subtle" />

      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 drop-shadow-[0_0_35px_rgba(0,194,255,0.25)]"
      >
        <defs>
          {/* Earth Horizon Sphere Gradient */}
          <radialGradient id="earth-horizon-grad" cx="50%" cy="85%" r="65%">
            <stop offset="0%" stopColor="#1E6BFF" stopOpacity="0.4" />
            <stop offset="40%" stopColor="#0B1F3A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#040B14" stopOpacity="0.95" />
          </radialGradient>

          {/* Horizon Arc Glow */}
          <linearGradient id="horizon-arc-glow" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0B1F3A" stopOpacity="0.1" />
            <stop offset="30%" stopColor="#1E6BFF" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#00C2FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#00E6D2" stopOpacity="0.9" />
          </linearGradient>

          {/* Orbital Path Gradient */}
          <linearGradient id="orbit-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00C2FF" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#1E6BFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#00E6D2" stopOpacity="0.5" />
          </linearGradient>

          <linearGradient id="orbit-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00E6D2" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1E6BFF" stopOpacity="0.1" />
          </linearGradient>

          {/* Core Beam Glow */}
          <radialGradient id="center-node-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00C2FF" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#1E6BFF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer Planetary Glow Shield */}
        <circle cx="300" cy="300" r="260" stroke="rgba(30, 107, 255, 0.15)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="300" cy="300" r="230" stroke="rgba(0, 194, 255, 0.2)" strokeWidth="1" />

        {/* Earth Horizon Curvature Base */}
        <ellipse cx="300" cy="480" rx="250" ry="180" fill="url(#earth-horizon-grad)" stroke="url(#horizon-arc-glow)" strokeWidth="2.5" />

        {/* Atmospheric Latitude/Longitude Lines (Global Tech Grid) */}
        <path d="M70 450 Q 300 360 530 450" stroke="rgba(0, 194, 255, 0.3)" strokeWidth="1.2" strokeDasharray="3 3" />
        <path d="M100 480 Q 300 400 500 480" stroke="rgba(30, 107, 255, 0.4)" strokeWidth="1" />
        <path d="M140 510 Q 300 440 460 510" stroke="rgba(0, 230, 210, 0.25)" strokeWidth="1" strokeDasharray="2 4" />

        <path d="M220 375 C 240 430 250 490 260 560" stroke="rgba(0, 194, 255, 0.25)" strokeWidth="1" strokeDasharray="2 2" />
        <path d="M300 360 C 300 420 300 480 300 560" stroke="rgba(0, 194, 255, 0.35)" strokeWidth="1.2" />
        <path d="M380 375 C 360 430 350 490 340 560" stroke="rgba(0, 194, 255, 0.25)" strokeWidth="1" strokeDasharray="2 2" />

        {/* Futuristic High-Altitude Orbital Ring 1 */}
        <ellipse
          cx="300"
          cy="260"
          rx="220"
          ry="90"
          transform="rotate(-18 300 260)"
          fill="none"
          stroke="url(#orbit-grad-1)"
          strokeWidth="1.8"
          strokeDasharray="6 4"
        />

        {/* High-Altitude Orbital Ring 2 */}
        <ellipse
          cx="300"
          cy="290"
          rx="200"
          ry="75"
          transform="rotate(22 300 290)"
          fill="none"
          stroke="url(#orbit-grad-2)"
          strokeWidth="1.5"
        />

        {/* Global Network Hub Nodes on Horizon Surface */}
        {/* Node 1 */}
        <circle cx="210" cy="405" r="4" fill="#00C2FF" />
        <circle cx="210" cy="405" r="9" stroke="#00C2FF" strokeWidth="1" opacity="0.6" />
        
        {/* Node 2 - Central Command */}
        <circle cx="300" cy="360" r="5.5" fill="#00E6D2" />
        <circle cx="300" cy="360" r="14" stroke="#00E6D2" strokeWidth="1.2" opacity="0.7" />
        <circle cx="300" cy="360" r="22" stroke="#00C2FF" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />

        {/* Node 3 */}
        <circle cx="390" cy="410" r="4" fill="#1E6BFF" />
        <circle cx="390" cy="410" r="8" stroke="#1E6BFF" strokeWidth="1" opacity="0.6" />

        {/* Node 4 (Left Horizon Crest) */}
        <circle cx="130" cy="445" r="3" fill="#00E6D2" />

        {/* Node 5 (Right Horizon Crest) */}
        <circle cx="470" cy="450" r="3.5" fill="#00C2FF" />

        {/* Digital Network Interconnection Lines */}
        <path d="M130 445 L210 405 L300 360 L390 410 L470 450" stroke="url(#horizon-arc-glow)" strokeWidth="1.5" fill="none" opacity="0.85" />
        <path d="M210 405 Q 300 420 390 410" stroke="rgba(0, 230, 210, 0.4)" strokeWidth="1" fill="none" strokeDasharray="3 2" />

        {/* Elevated Orbiting Satellite Relays */}
        {/* Satellite Alpha */}
        <g transform="translate(180, 195)">
          <circle cx="0" cy="0" r="4" fill="#00E6D2" />
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#00E6D2" strokeWidth="1.5" />
          <line x1="0" y1="0" x2="30" y2="165" stroke="rgba(0, 230, 210, 0.35)" strokeWidth="1" strokeDasharray="2 3" />
        </g>

        {/* Satellite Beta */}
        <g transform="translate(420, 215)">
          <circle cx="0" cy="0" r="4.5" fill="#00C2FF" />
          <line x1="-9" y1="0" x2="9" y2="0" stroke="#00C2FF" strokeWidth="1.5" />
          <line x1="0" y1="0" x2="-120" y2="145" stroke="rgba(0, 194, 255, 0.35)" strokeWidth="1" strokeDasharray="2 3" />
        </g>

        {/* Orbit Apex Node */}
        <g transform="translate(320, 150)">
          <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="7" stroke="#00C2FF" strokeWidth="1" opacity="0.8" />
        </g>
      </svg>

      {/* Floating Modern DF Geometric Telemetry Badge */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-4 -left-4 sm:bottom-4 sm:left-4 z-20 bg-navy-900/90 border border-brand-cyan/40 backdrop-blur-xl p-3.5 rounded-xl shadow-lg shadow-black/40 flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-lg bg-brand-blue/20 border border-brand-cyan/50 flex items-center justify-center text-brand-cyan">
          <svg className="w-5 h-5 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold font-sans">
            Engineering Focus
          </div>
          <div className="text-sm font-heading font-bold text-white flex items-center gap-2">
            <span>Modern Architecture</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
          </div>
        </div>
      </motion.div>

      {/* Secondary Top Right Telemetry Metric */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -top-4 -right-2 sm:top-6 sm:right-4 z-20 bg-navy-900/90 border border-brand-blue/40 backdrop-blur-xl p-3.5 rounded-xl shadow-lg shadow-black/40 flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-lg bg-teal-500/20 border border-teal-400/50 flex items-center justify-center text-brand-teal">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
            <path d="M2 12h20" />
          </svg>
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold font-sans">
            Enterprise Architecture
          </div>
          <div className="text-sm font-heading font-bold text-brand-cyan">
            Future-Proof Stack
          </div>
        </div>
      </motion.div>
    </div>
  );
};
