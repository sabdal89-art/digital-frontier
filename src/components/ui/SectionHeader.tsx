import React from 'react';
import { Badge } from './Badge';
import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  titleGradient?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  lightBackground?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  titleGradient,
  subtitle,
  align = 'center',
  className = '',
  lightBackground = false,
}) => {
  return (
    <div
      className={cn(
        'max-w-3xl mb-12 sm:mb-16',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {badge && (
        <div className={cn('mb-4', align === 'center' ? 'flex justify-center' : 'flex justify-start')}>
          <Badge variant={lightBackground ? 'blue' : 'cyan'} size="sm">
            {badge}
          </Badge>
        </div>
      )}
      <h2
        className={cn(
          'text-2xl sm:text-3xl md:text-4xl lg:text-4.5xl font-heading font-extrabold tracking-tight leading-tight',
          lightBackground ? 'text-navy-950' : 'text-white'
        )}
      >
        {title}{' '}
        {titleGradient && (
          <span className="bg-gradient-to-r from-brand-cyan via-cyan-400 to-brand-blue bg-clip-text text-transparent">
            {titleGradient}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-base sm:text-lg leading-relaxed font-sans',
            lightBackground ? 'text-slate-600' : 'text-slate-300'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
