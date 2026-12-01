import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEO } from '../components/layout/SEO';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { solutionsData, solutionCategories } from '../data/solutions';
import { SolutionMockup } from '../components/solutions/SolutionMockup';
import { NetworkCanvas } from '../components/home/NetworkCanvas';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  AlertCircle, 
  Compass, 
  Layers, 
  Sparkles,
  Activity,
  Code2,
  Shield,
  ExternalLink
} from 'lucide-react';
import { ProjectStatus } from '../types';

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

export const Solutions: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  const filteredSolutions = selectedCategory === 'All'
    ? solutionsData
    : solutionsData.filter((item) => item.category === selectedCategory);

  return (
    <PageWrapper>
      <SEO 
        title="Technology Solutions | Digital Frontier"
        description="Explore systems architectures, network platforms, and business automation solutions developed by Digital Frontier."
      />
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#071526] overflow-hidden">
        <NetworkCanvas className="opacity-40" particleCount={30} />
        <div className="absolute inset-0 bg-hero-radial pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center mb-4">
            <Badge variant="cyan" size="md" icon={<Sparkles className="w-3.5 h-3.5" />}>
              Architecture & Systems Portfolio
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Technology That Solves{' '}
            <span className="bg-gradient-to-r from-brand-cyan via-cyan-400 to-brand-blue bg-clip-text text-transparent">
              Real Problems
            </span>
          </h1>
          <p className="mt-6 text-slate-300 text-base sm:text-xl font-sans max-w-3xl mx-auto leading-relaxed">
            Review our active development platforms, functional prototypes, and architectural concepts designed for practical business operations.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-10 flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === 'All'
                  ? 'bg-gradient-to-r from-brand-blue to-brand-cyan text-white shadow-glow-sm'
                  : 'bg-navy-900/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              All Solutions
            </button>
            {solutionCategories.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-brand-blue to-brand-cyan text-white shadow-glow-sm'
                    : 'bg-navy-900/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Solutions List */}
      <section className="py-16 lg:py-24 bg-[#0B1F3A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <AnimatePresence mode="popLayout">
            {filteredSolutions.map((solution) => (
              <motion.div
                key={solution.id}
                id={solution.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="scroll-mt-28 rounded-3xl bg-navy-900/90 border border-slate-800 p-6 sm:p-8 lg:p-12 hover:border-brand-cyan/40 transition-all duration-300 shadow-2xl space-y-8"
              >
                {/* Top Header Row with Status Indicator */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Badge variant="blue" size="sm">
                        {solution.category}
                      </Badge>
                      <Badge variant={getStatusBadgeVariant(solution.status)} size="sm" icon={<Activity className="w-3.5 h-3.5" />}>
                        Status: {solution.status}
                      </Badge>
                      {solution.badge && (
                        <Badge variant="outline" size="sm">
                          {solution.badge}
                        </Badge>
                      )}
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-3.5xl font-heading font-extrabold text-white">
                      {solution.title}
                    </h2>
                    <p className="text-brand-teal text-sm font-semibold tracking-wide uppercase mt-1 font-mono">
                      {solution.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
                    {solution.playStoreUrl && (
                      <a
                        href={solution.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan hover:opacity-95 text-white text-xs sm:text-sm font-heading font-semibold transition-all shadow-glow-sm"
                      >
                        <span>Get it on Google Play</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {solution.privacyPolicyUrl && (
                      <Link
                        to={solution.privacyPolicyUrl}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-950/80 hover:bg-navy-850 border border-brand-cyan/40 text-brand-cyan hover:text-white text-xs sm:text-sm font-heading font-semibold transition-all shadow-glow-sm"
                      >
                        <Shield className="w-4 h-4" />
                        <span>Privacy Policy</span>
                      </Link>
                    )}
                    <Button
                      to="/contact"
                      variant="secondary"
                      size="md"
                      showArrow
                    >
                      Inquire About This Solution
                    </Button>
                  </div>
                </div>

                {/* Main Content Grid: Mockup + Detailed Architectural Breakdown */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left Column: UI Mockup & Technologies (6 cols) */}
                  <div className="lg:col-span-6 space-y-5">
                    {/* UI Mockup Container */}
                    <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
                      <SolutionMockup type={solution.mockupType} />
                    </div>

                    {/* Metadata Box (Platform / Developer / Company) if present */}
                    {(solution.platform || solution.developer || solution.company) && (
                      <div className="grid grid-cols-3 gap-2 bg-navy-950/80 p-3.5 rounded-xl border border-slate-800 text-[11px] font-mono">
                        {solution.platform && (
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase">Platform</span>
                            <span className="text-brand-cyan font-semibold">{solution.platform}</span>
                          </div>
                        )}
                        {solution.developer && (
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase">Developer</span>
                            <span className="text-brand-teal font-semibold">{solution.developer}</span>
                          </div>
                        )}
                        {solution.company && (
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase">Company</span>
                            <span className="text-white font-semibold">{solution.company}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Overview Paragraph */}
                    <div className="bg-navy-950/70 p-4 rounded-xl border border-slate-800">
                      <div className="text-xs uppercase tracking-wider font-semibold text-brand-cyan mb-1.5 font-mono">
                        System Overview
                      </div>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {solution.overview}
                      </p>
                    </div>

                    {/* Current Implemented Technologies */}
                    <div className="bg-navy-950/80 p-4 rounded-xl border border-slate-800/80">
                      <div className="text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2 font-mono flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-brand-cyan" />
                        <span>Technologies Used (Current)</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {solution.technologiesUsed.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded bg-navy-900 border border-slate-800 text-[11px] font-mono text-brand-teal font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Planned Architecture / Technologies (Separated Clearly) */}
                    {solution.plannedTechnologies.length > 0 && (
                      <div className="bg-navy-950/60 p-4 rounded-xl border border-dashed border-slate-800">
                        <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2 font-mono flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-slate-400" />
                          <span>Planned Architecture (Future Scope)</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {solution.plannedTechnologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded bg-navy-900/60 border border-slate-700/60 text-[11px] font-mono text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Challenge, Current Capabilities, Development Status & Future Direction (6 cols) */}
                  <div className="lg:col-span-6 space-y-5">
                    {/* The Challenge */}
                    <div className="bg-navy-950/60 p-4 sm:p-5 rounded-xl border border-slate-800">
                      <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-xs uppercase tracking-wider mb-2 font-mono">
                        <AlertCircle className="w-4 h-4" />
                        <span>The Operational Challenge</span>
                      </div>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {solution.challenge}
                      </p>
                    </div>

                    {/* Current Capabilities */}
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-200 mb-3 font-mono">
                        Current Capabilities
                      </h4>
                      <div className="space-y-2">
                        {solution.currentCapabilities.map((capability, cIndex) => (
                          <div key={cIndex} className="flex items-start gap-2.5 bg-navy-950/40 p-3 rounded-lg border border-slate-800/70">
                            <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-slate-300">{capability}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Development Status Card */}
                    <div className="bg-navy-950/80 p-4 rounded-xl border border-brand-blue/30">
                      <div className="flex items-center gap-2 text-brand-cyan font-heading font-bold text-xs uppercase tracking-wider mb-1.5 font-mono">
                        <Activity className="w-4 h-4" />
                        <span>Development Status: {solution.status}</span>
                      </div>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {solution.status === 'Active Development' && 'This platform is actively maintained with regular feature iterations and testing.'}
                        {solution.status === 'Prototype' && 'This solution exists as a validated functional prototype demonstrating core workflows and architecture.'}
                        {solution.status === 'Concept' && 'This system architecture and interface specification is in design and concept evaluation.'}
                        {solution.status === 'Production' && 'This platform is deployed in active live production environments.'}
                        {solution.status === 'Available on Google Play' && 'This Android application is live and available to download on the Google Play Store.'}
                        {solution.status === 'Coming Soon on Google Play' && 'This educational game is currently in development and undergoing release preparation. It is Coming Soon on Google Play.'}
                      </p>
                      {solution.playStoreUrl && (
                        <a
                          href={solution.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-brand-cyan hover:text-white transition-colors"
                        >
                          <span>Download on Google Play</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    {/* Privacy Policy Link Card if present */}
                    {solution.privacyPolicyUrl && (
                      <div className="bg-navy-950/90 p-4 rounded-xl border border-brand-cyan/30 flex items-center justify-between">
                        <div>
                          <div className="text-xs uppercase tracking-wider font-semibold text-brand-cyan font-mono flex items-center gap-1.5">
                            <Shield className="w-3.5 h-3.5" />
                            <span>Privacy Documentation</span>
                          </div>
                          <p className="text-slate-400 text-xs mt-1">
                            Review our dedicated mobile application privacy policy and child data protection practices.
                          </p>
                        </div>
                        <Link
                          to={solution.privacyPolicyUrl}
                          className="px-3 py-1.5 rounded-lg bg-brand-blue/20 hover:bg-brand-blue/30 border border-brand-cyan/40 text-brand-cyan hover:text-white text-xs font-heading font-semibold transition-all flex-shrink-0"
                        >
                          Privacy Policy →
                        </Link>
                      </div>
                    )}

                    {/* Future Direction */}
                    <div className="bg-navy-950/60 p-4 rounded-xl border border-slate-800">
                      <div className="flex items-center gap-2 text-brand-teal font-heading font-bold text-xs uppercase tracking-wider mb-1.5 font-mono">
                        <Compass className="w-4 h-4" />
                        <span>Future Direction</span>
                      </div>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {solution.futureDirection}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#071526] border-t border-slate-800 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Engineering Collaboration"
            title="Have a Custom Operational"
            titleGradient="Requirement?"
            subtitle="Let’s evaluate your technical workflows and build a scalable solution tailored to your team."
          />
          <div className="mt-6 flex justify-center">
            <Button to="/contact" variant="primary" size="lg" showArrow>
              Start Technical Discovery →
            </Button>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
