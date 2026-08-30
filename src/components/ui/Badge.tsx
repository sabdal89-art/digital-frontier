import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'blue' | 'teal' | 'outline' | 'slate';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'cyan',
  size = 'md',
  icon,
  className = '',
}) => {
  const variantStyles = {
    cyan: 'bg-cyan-950/60 text-brand-cyan border-brand-cyan/30 shadow-[0_0_10px_rgba(0,194,255,0.15)]',
    blue: 'bg-blue-950/60 text-blue-300 border-brand-blue/30 shadow-[0_0_10px_rgba(30,107,255,0.15)]',
    teal: 'bg-teal-950/60 text-brand-teal border-brand-teal/30 shadow-[0_0_10px_rgba(0,230,210,0.15)]',
    outline: 'bg-white/5 text-slate-300 border-white/10',
    slate: 'bg-slate-800/80 text-slate-300 border-slate-700',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 tracking-wider uppercase font-semibold',
    md: 'text-xs px-3 py-1 font-medium',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border backdrop-blur-sm transition-all duration-300',
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
