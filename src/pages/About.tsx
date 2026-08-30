import React from 'react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEO } from '../components/layout/SEO';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { companyValues } from '../data/company';
import { NetworkCanvas } from '../components/home/NetworkCanvas';
import { CoreValue } from '../types';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ShieldCheck, 
  Award, 
  Users, 
  TrendingUp, 
  Compass, 
  Target, 
  Code, 
  Cpu, 
  Lock 
} from 'lucide-react';

const valueIcons: Record<string, React.ElementType> = {
  Sparkles,
  ShieldCheck,
  Award,
  Users,
  TrendingUp,
};

export const About: React.FC = () => {
  return (
    <PageWrapper>
      <SEO 
        title="About Digital Frontier"
        description="Learn about the mission, vision, core values, and engineering standards behind Digital Frontier."
      />
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#071526] overflow-hidden">
        <NetworkCanvas className="opacity-40" particleCount={30} />
        <div className="absolute inset-0 bg-hero-radial pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center mb-4">
            <Badge variant="cyan" size="md" icon={<Sparkles className="w-3.5 h-3.5" />}>
              About Digital Frontier
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Technology with Purpose.{' '}
            <span className="bg-gradient-to-r from-brand-cyan via-cyan-400 to-brand-blue bg-clip-text text-transparent">
              Solutions with Impact.
            </span>
          </h1>
          <p className="mt-6 text-slate-300 text-base sm:text-xl font-sans max-w-3xl mx-auto leading-relaxed">
            We are an engineering-driven technology company dedicated to building enterprise-grade custom software, web systems, and intelligent automated solutions.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 lg:py-24 bg-[#0B1F3A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl bg-navy-900/90 border border-slate-800 p-8 sm:p-10 hover:border-brand-cyan/40 transition-all duration-300 shadow-xl relative overflow-hidden"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-blue/20 border border-brand-cyan/40 flex items-center justify-center text-brand-cyan mb-6 shadow-glow-sm">
                <Target className="w-7 h-7" />
              </div>
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-teal mb-2">
                Our Purpose
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-4">
                Our Mission
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans">
                To design and deliver reliable, scalable and intelligent digital solutions that help organizations operate smarter and grow faster.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-3xl bg-navy-900/90 border border-slate-800 p-8 sm:p-10 hover:border-brand-blue/40 transition-all duration-300 shadow-xl relative overflow-hidden"
            >
              <div className="w-14 h-14 rounded-2xl bg-teal-500/20 border border-brand-teal/40 flex items-center justify-center text-brand-teal mb-6 shadow-glow-sm">
                <Compass className="w-7 h-7" />
              </div>
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-cyan mb-2">
                Our Direction
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-4">
                Our Vision
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans">
                To become a trusted technology partner for organizations navigating the digital future.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 lg:py-24 bg-[#071526] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Guiding Principles"
            title="Core Values That"
            titleGradient="Define Us"
            subtitle="Our team operates on a foundation of uncompromised engineering quality, transparent collaboration, and a future-focused mindset."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {companyValues.map((value: CoreValue, index: number) => {
              const Icon = valueIcons[value.iconName] || Sparkles;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 hover:border-brand-cyan/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-navy-800 border border-slate-700 text-brand-cyan flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-brand-cyan/50 group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-heading font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-sans">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="py-16 lg:py-24 bg-[#0B1F3A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-navy-950/90 border border-slate-800 p-8 sm:p-12 lg:p-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center mb-3">
                <Badge variant="teal" size="sm">
                  Engineering Discipline
                </Badge>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-6">
                Built for High Reliability & Long-Term Scalability
              </h2>
              <p className="text-slate-300 text-base leading-relaxed mb-8">
                At Digital Frontier, we avoid disposable shortcuts. We architect digital platforms with modular separation of concerns, strict type-safety, hardened cryptographic security, and automated delivery pipelines. Whether developing automated network discovery systems or enterprise management portals, we engineer for longevity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-800">
              <div className="flex items-start gap-3">
                <Code className="w-5 h-5 text-brand-cyan mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-heading font-semibold text-white">Clean Architecture</h4>
                  <p className="text-xs text-slate-400 mt-1">Modular, testable, and maintainable codebases designed for easy evolution.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-brand-teal mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-heading font-semibold text-white">Zero Trust Security</h4>
                  <p className="text-xs text-slate-400 mt-1">Strict role-based access control, encryption in transit & at rest, and audit tracking.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Cpu className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-heading font-semibold text-white">Scalable Velocity</h4>
                  <p className="text-xs text-slate-400 mt-1">Optimized database indexing, microservices patterns, and high throughput.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#071526] border-t border-slate-800 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Partner With Us"
            title="Ready to Build"
            titleGradient="the Future?"
            subtitle="Let’s discuss your technical vision and how Digital Frontier can accelerate your software engineering initiatives."
          />
          <div className="mt-6 flex justify-center">
            <Button to="/contact" variant="primary" size="lg" showArrow>
              Discuss Your Project →
            </Button>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
