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
      {/* Official Geometric DF Ribbon Symbol */}
      <div className={`relative flex-shrink-0 ${iconSizes[size]} transition-transform duration-300 group-hover:scale-105`}>
        <img 
          src="/brand/logo-symbol-transparent.png" 
          alt="Digital Frontier Logo" 
          className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(0,194,255,0.45)]"
        />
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
