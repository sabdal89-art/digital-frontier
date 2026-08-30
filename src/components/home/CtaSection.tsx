import React from 'react';
import { Button } from '../ui/Button';
import { NetworkCanvas } from './NetworkCanvas';
import { company } from '../../data/company';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Sparkles, ArrowRight } from 'lucide-react';

export const CtaSection: React.FC = () => {
  const hasWhatsapp = Boolean(company.whatsapp && company.whatsapp.trim());
  const hasEmail = Boolean(company.email && company.email.trim());

  return (
    <section className="py-20 lg:py-28 bg-[#071526] relative overflow-hidden">
      {/* Background canvas and atmospheric glow */}
      <NetworkCanvas className="opacity-40" particleCount={35} />
      <div className="absolute inset-0 bg-hero-radial pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-gradient-to-b from-navy-900/90 to-navy-950/90 border border-brand-cyan/30 p-8 sm:p-12 lg:p-16 backdrop-blur-2xl shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Corner Accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />

          {/* Pill Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/20 border border-brand-cyan/40 text-brand-cyan text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready To Build?</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight mb-4">
            Have an Idea or Project in Mind?
          </h2>

          {/* Subtitle */}
          <p className="text-slate-300 text-lg sm:text-xl font-sans max-w-2xl mx-auto mb-10">
            Let’s build something extraordinary together.
          </p>

          {/* Action Buttons & Conditional Contact Options */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button
              to="/contact"
              variant="primary"
              size="lg"
              showArrow
              className="w-full sm:w-auto shadow-glow-sm"
            >
              Discuss Your Project
            </Button>
            
            {hasWhatsapp && (
              <Button
                href={`https://wa.me/${company.whatsapp.replace(/[^0-9]/g, '')}`}
                variant="whatsapp"
                size="lg"
                icon={<MessageSquare className="w-5 h-5" />}
                className="w-full sm:w-auto"
              >
                WhatsApp Channel
              </Button>
            )}

            {hasEmail && (
              <Button
                href={`mailto:${company.email}`}
                variant="secondary"
                size="lg"
                icon={<Mail className="w-5 h-5 text-brand-cyan" />}
                className="w-full sm:w-auto"
              >
                Email Inquiry
              </Button>
            )}

            {!hasWhatsapp && !hasEmail && (
              <Button
                to="/services"
                variant="secondary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4 text-brand-cyan" />}
                className="w-full sm:w-auto"
              >
                Explore Services
              </Button>
            )}
          </div>

          {/* Direct Engagement Summary */}
          <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-sans">
            <span>Modular Custom Architecture</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-600 hidden sm:inline-block" />
            <span>Structured Development Lifecycle</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-600 hidden sm:inline-block" />
            <span>Dedicated Technical Scoping</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
