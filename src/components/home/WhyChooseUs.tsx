import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { whyChooseUsBenefits } from '../../data/company';
import { motion } from 'framer-motion';
import { Briefcase, Zap, Lock, HeartHandshake, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Briefcase,
  Zap,
  Lock,
  HeartHandshake,
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-navy-950 relative overflow-hidden">
      {/* Subtle tech background graphics */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#00C2FF 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Why Digital Frontier"
          title="Your Technology Partner"
          titleGradient="for Growth"
          subtitle="We combine strategic foresight, rigorous engineering discipline, and deep business acumen to build digital assets that stand the test of time."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {whyChooseUsBenefits.map((benefit, index) => {
            const Icon = iconMap[benefit.iconName] || CheckCircle2;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative rounded-2xl bg-gradient-to-b from-navy-900/90 to-navy-900/50 border border-slate-800 p-8 hover:border-brand-blue/50 transition-all duration-300 group hover:shadow-xl"
              >
                <div className="flex flex-col sm:flex-row items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue/15 border border-brand-blue/30 text-brand-cyan flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:bg-brand-cyan/20 group-hover:border-brand-cyan/60 group-hover:text-brand-teal transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-white group-hover:text-brand-cyan transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-brand-cyan/90 font-medium text-sm">
                      {benefit.description}
                    </p>
                    <p className="text-slate-400 text-sm leading-relaxed pt-1">
                      {benefit.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
