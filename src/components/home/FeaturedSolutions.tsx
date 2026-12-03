import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { solutionsData } from '../../data/solutions';
import { SolutionMockup } from '../solutions/SolutionMockup';
import { Badge } from '../ui/Badge';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Activity, ExternalLink } from 'lucide-react';
import { ProjectStatus } from '../../types';

function getStatusBadgeVariant(status: ProjectStatus): 'cyan' | 'blue' | 'teal' | 'slate' {
  switch (status) {
    case 'Production':
    case 'Available on Google Play':
      return 'teal';
    case 'Coming Soon on Google Play':
      return 'cyan';
    case 'Active Development':
      return 'cyan';
    case 'Prototype':
      return 'blue';
    case 'Concept':
      return 'slate';
    default:
      return 'blue';
  }
}

export const FeaturedSolutions: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#071526] relative overflow-hidden">
      {/* Glow accents */}
      <div className="absolute top-1/3 -right-60 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-60 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Google Play Apps"
          title="Published Apps on"
          titleGradient="Google Play"
          subtitle="Explore our published Android applications available on Google Play, engineered for security, privacy, and everyday utility."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutionsData.map((solution, index) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className={`rounded-2xl bg-navy-900/90 border border-slate-800 hover:border-brand-cyan/40 p-6 lg:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-card-hover group ${
                solutionsData.length % 2 === 1 && index === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Mockup Preview Container */}
                <div className="mb-6 rounded-xl overflow-hidden group-hover:border-brand-cyan/50 transition-colors">
                  <SolutionMockup type={solution.mockupType} />
                </div>

                {/* Badges & Category */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge variant="blue" size="sm">
                    {solution.category}
                  </Badge>
                  <Badge variant={getStatusBadgeVariant(solution.status)} size="sm" icon={<Activity className="w-3 h-3" />}>
                    {solution.status}
                  </Badge>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-1 group-hover:text-brand-cyan transition-colors">
                  {solution.title}
                </h3>
                <div className="text-brand-teal text-xs font-semibold uppercase tracking-wider mb-3 font-mono">
                  {solution.subtitle}
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                  {solution.overview}
                </p>
              </div>

              {/* Action Button Link to dedicated Solutions Page */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Layers className="w-3.5 h-3.5 text-brand-blue" />
                  <span>{solution.technologiesUsed.slice(0, 3).join(', ')}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  {solution.playStoreUrl && (
                    <a
                      href={solution.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan text-white text-xs font-heading font-semibold hover:opacity-95 transition-opacity shadow-glow-sm"
                    >
                      <span>Google Play</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {solution.privacyPolicyUrl && (
                    <Link
                      to={solution.privacyPolicyUrl}
                      className="text-xs font-heading font-medium text-slate-400 hover:text-brand-cyan transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  )}
                  <Link
                    to={`/solutions#${solution.id}`}
                    className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-brand-cyan group-hover:text-white transition-colors"
                  >
                    <span>{solution.mockupType === 'game' || solution.mockupType === 'vpn' ? 'View Details' : 'View Architecture'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
