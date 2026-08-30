import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { processSteps } from '../../data/company';
import { motion } from 'framer-motion';

export const ProcessTimeline: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#0B1F3A] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-64 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Execution Methodology"
          title="From Idea"
          titleGradient="to Impact"
          subtitle="Our disciplined five-phase engineering lifecycle ensures transparent delivery, robust security, and measurable outcomes at every step."
        />

        {/* Desktop Horizontal Timeline & Mobile Vertical Stack */}
        <div className="relative mt-8">
          {/* Continuous Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-teal z-0 opacity-40" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col group"
              >
                {/* Step Circle with Number */}
                <div className="flex items-center gap-4 lg:flex-col lg:items-start mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-navy-900 border-2 border-slate-700 group-hover:border-brand-cyan flex items-center justify-center font-heading font-extrabold text-lg text-white group-hover:text-brand-cyan group-hover:shadow-glow-sm transition-all duration-300 relative z-10">
                    <span className="bg-gradient-to-r from-brand-cyan to-brand-blue bg-clip-text text-transparent group-hover:from-white group-hover:to-brand-cyan">
                      {step.number}
                    </span>
                  </div>
                  <div className="lg:hidden h-px flex-grow bg-slate-800" />
                </div>

                {/* Content */}
                <div className="bg-navy-900/60 lg:bg-transparent p-5 lg:p-0 rounded-xl border border-slate-800 lg:border-0">
                  <h3 className="text-lg font-heading font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-brand-cyan/90 font-medium text-xs mb-2">
                    {step.description}
                  </p>
                  <p className="text-slate-400 text-xs leading-relaxed font-sans">
                    {step.details}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
