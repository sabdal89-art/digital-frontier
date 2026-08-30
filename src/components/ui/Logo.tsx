import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  showTagline = false,
  size = 'md' 
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  const taglineSizes = {
    sm: 'text-[9px]',
    md: 'text-[11px]',
    lg: 'text-xs',
  };

  return (
    <Link 
      to="/" 
      className={`inline-flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 rounded-lg p-1 transition-all duration-300 ${className}`}
      aria-label="Digital Frontier Home"
    >
      {/* Abstract Geometric DF Symbol */}
      <div className={`relative flex-shrink-0 ${iconSizes[size]} transition-transform duration-300 group-hover:scale-105`}>
        <svg 
          viewBox="0 0 48 48" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(0,194,255,0.4)]"
        >
          <defs>
            <linearGradient id="df-blue-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E6D2" />
              <stop offset="50%" stopColor="#00C2FF" />
              <stop offset="100%" stopColor="#1E6BFF" />
            </linearGradient>
            <linearGradient id="df-cyan-accent" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00C2FF" />
              <stop offset="100%" stopColor="#00E6D2" />
            </linearGradient>
            <linearGradient id="df-bg-box" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0F294C" />
              <stop offset="100%" stopColor="#071526" />
            </linearGradient>
          </defs>

          {/* Background Rounded Shield / Geometric Frame */}
          <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#df-bg-box)" stroke="rgba(30, 107, 255, 0.4)" strokeWidth="1.5" />
          
          {/* Abstract Geometric 'D' outer loop */}
          <path 
            d="M12 12H23C29.6274 12 35 17.3726 35 24C35 30.6274 29.6274 36 23 36H12V12Z" 
            stroke="url(#df-blue-cyan)" 
            strokeWidth="3.2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />

          {/* Abstract 'F' speed bars - forward movement */}
          <path 
            d="M20 19H34" 
            stroke="url(#df-cyan-accent)" 
            strokeWidth="3" 
            strokeLinecap="round" 
          />
          <path 
            d="M20 27H29" 
            stroke="url(#df-blue-cyan)" 
            strokeWidth="3" 
            strokeLinecap="round" 
          />

          {/* Forward Horizon / Node Point */}
          <circle cx="36" cy="19" r="2" fill="#00E6D2" />
          <polygon points="32,27 35,25 35,29" fill="#00C2FF" />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-heading font-extrabold tracking-tight text-white ${textSizes[size]}`}>
            DIGITAL
          </span>
          <span className={`font-heading font-extrabold tracking-tight bg-gradient-to-r from-brand-cyan to-brand-blue bg-clip-text text-transparent ${textSizes[size]}`}>
            FRONTIER
          </span>
        </div>
        {showTagline && (
          <span className={`text-slate-400 font-sans tracking-wider uppercase font-medium mt-1 ${taglineSizes[size]}`}>
            Building the Future, Today.
          </span>
        )}
      </div>
    </Link>
  );
};
