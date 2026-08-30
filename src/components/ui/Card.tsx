import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glowOnHover?: boolean;
  bordered?: boolean;
  glass?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  glowOnHover = true,
  bordered = true,
  glass = true,
  className = '',
  ...props
}) => {
  return (
    <div
      className={cn(
        'rounded-xl p-6 transition-all duration-300 relative overflow-hidden',
        glass ? 'bg-navy-900/70 backdrop-blur-md' : 'bg-navy-900',
        bordered && 'border border-slate-800/80 hover:border-brand-blue/40',
        glowOnHover && 'hover:shadow-card-hover hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {/* Subtle Corner Accent Light on Hover */}
      <div className="absolute -top-12 -right-12 w-28 h-28 bg-brand-cyan/10 rounded-full blur-2xl pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
      {children}
    </div>
  );
};
