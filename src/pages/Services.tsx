import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEO } from '../components/layout/SEO';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { servicesData } from '../data/services';
import { NetworkCanvas } from '../components/home/NetworkCanvas';
import { motion } from 'framer-motion';
import { 
  Cpu, 
  Globe, 
  Smartphone, 
  Zap, 
  Brain, 
  Cloud, 
  Gamepad2,
  CheckCircle, 
  Layers, 
  Sparkles
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Cpu,
  Globe,
  Smartphone,
  Zap,
  Brain,
  Cloud,
  Gamepad2,
};

export const Services: React.FC = () => {
  const { hash } = useLocation();

  // Scroll to targeted service anchor if present in URL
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

  return (
    <PageWrapper>
      <SEO 
        title="Digital Services | Digital Frontier"
        description="Explore custom software development, web applications, mobile apps, business automation, and cloud deployment services by Digital Frontier."
      />
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#071526] overflow-hidden">
        <NetworkCanvas className="opacity-40" particleCount={30} />
        <div className="absolute inset-0 bg-hero-radial pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center mb-4">
            <Badge variant="cyan" size="md" icon={<Sparkles className="w-3.5 h-3.5" />}>
              Engineering Expertise
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Technology Built Around{' '}
            <span className="bg-gradient-to-r from-brand-cyan via-cyan-400 to-brand-blue bg-clip-text text-transparent">
              Your Business
            </span>
          </h1>
          <p className="mt-6 text-slate-300 text-base sm:text-xl font-sans max-w-3xl mx-auto leading-relaxed">
            From custom software to intelligent automation, we build digital solutions designed around your goals.
          </p>
        </div>
      </section>

      {/* Services Detailed Breakdown */}
      <section className="py-16 lg:py-24 bg-[#0B1F3A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName] || Cpu;
            const isReversed = index % 2 !== 0;

            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
                className="scroll-mt-28 rounded-3xl bg-navy-900/90 border border-slate-800 p-8 lg:p-12 hover:border-brand-cyan/40 transition-all duration-300 shadow-xl"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Left Column: Overview & Benefits (7 cols) */}
                  <div className={`lg:col-span-7 space-y-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-navy-800 border border-brand-border text-brand-cyan flex items-center justify-center shadow-glow-sm">
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <div className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-teal">
                          Service 0{index + 1}
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                      {service.fullDescription}
                    </p>

                    {/* Key Strategic Benefits */}
                    <div className="pt-2">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3 font-mono">
                        Key Strategic Benefits
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.benefits.map((benefit, bIndex) => (
                          <div key={bIndex} className="flex items-start gap-2.5 bg-navy-950/60 p-3 rounded-xl border border-slate-800/80">
                            <CheckCircle className="w-4 h-4 text-brand-teal flex-shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-slate-200">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Typical Solutions & Tech Stack (5 cols) */}
                  <div className={`lg:col-span-5 space-y-6 bg-navy-950/80 p-6 sm:p-7 rounded-2xl border border-slate-800 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    {/* Typical Solutions */}
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-brand-cyan mb-3 flex items-center gap-2 font-mono">
                        <Layers className="w-4 h-4" /> Typical Implementations
                      </h4>
                      <ul className="space-y-2.5">
                        {service.typicalSolutions.map((solution, sIndex) => (
                          <li key={sIndex} className="text-xs text-slate-300 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-1.5 flex-shrink-0" />
                            <span>{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="pt-3 border-t border-slate-800">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3 font-mono">
                        Technologies & Frameworks
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-navy-900 border border-slate-800 text-[11px] font-mono text-brand-teal font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Service CTA */}
                    <div className="pt-4 border-t border-slate-800">
                      <Button
                        to="/contact"
                        variant="primary"
                        size="md"
                        showArrow
                        className="w-full justify-center"
                      >
                        {service.ctaText || 'Discuss This Service'}
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Bottom Conversion Section */}
      <section className="py-16 bg-[#071526] border-t border-slate-800 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Tailored Engineering"
            title="Have Custom"
            titleGradient="Technical Requirements?"
            subtitle="Our engineers work directly with your team to architect bespoke solutions matching your compliance, performance, and scaling goals."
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
