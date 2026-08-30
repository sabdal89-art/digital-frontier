import React from 'react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { HorizonVisual } from './HorizonVisual';
import { NetworkCanvas } from './NetworkCanvas';
import { motion } from 'framer-motion';
import { Sparkles, Code2 } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-8 pb-16 lg:py-20">
      {/* Background Deep Navy Gradients & Network Canvas */}
      <div className="absolute inset-0 bg-[#071526] z-0" />
      <div className="absolute inset-0 bg-hero-radial pointer-events-none z-0" />
      <NetworkCanvas className="z-0 opacity-60" particleCount={50} />

      {/* Decorative Grid Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #1E6BFF 1px, transparent 1px), linear-gradient(to bottom, #1E6BFF 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            {/* Top Pill */}
            <div className="inline-flex items-center">
              <Badge variant="cyan" size="md" icon={<Sparkles className="w-3.5 h-3.5 text-brand-cyan" />}>
                Next-Generation Enterprise Engineering
              </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6.5xl font-heading font-extrabold tracking-tight leading-[1.1] text-white">
              Building the Future,{' '}
              <span className="bg-gradient-to-r from-brand-cyan via-cyan-400 to-brand-blue bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(0,194,255,0.3)]">
                Today.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans font-normal">
              We design and develop powerful software, web applications, mobile apps and intelligent automation solutions that help businesses move forward.
            </p>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                showArrow
                className="w-full sm:w-auto"
              >
                Discuss Your Project
              </Button>
              
              <Button
                to="/solutions"
                variant="secondary"
                size="lg"
                icon={<Code2 className="w-4 h-4 text-brand-cyan" />}
                className="w-full sm:w-auto"
              >
                View Our Work
              </Button>
            </div>

            {/* Mini Trust Highlights */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-left max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-brand-cyan font-heading font-bold text-base sm:text-lg">Enterprise</div>
                <div className="text-slate-400 text-xs mt-0.5">Grade Architecture</div>
              </div>
              <div>
                <div className="text-brand-teal font-heading font-bold text-base sm:text-lg">Custom</div>
                <div className="text-slate-400 text-xs mt-0.5">Engineered Code</div>
              </div>
              <div>
                <div className="text-blue-400 font-heading font-bold text-base sm:text-lg">Intelligent</div>
                <div className="text-slate-400 text-xs mt-0.5">Automated Workflows</div>
              </div>
            </div>
          </motion.div>

          {/* Right Horizon Visual Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <HorizonVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
