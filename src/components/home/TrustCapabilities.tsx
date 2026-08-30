import React from 'react';
import { Layers, Shield, Maximize2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const capabilities = [
  {
    title: 'Modern Technology',
    subtitle: 'Proven, high-velocity tech stacks built for speed and maintainability',
    icon: Layers,
    color: 'text-brand-cyan',
    borderColor: 'group-hover:border-brand-cyan/40',
    bgGlow: 'from-brand-cyan/10 to-transparent',
  },
  {
    title: 'Secure Development',
    subtitle: 'Enterprise security standards, data isolation, and strict compliance',
    icon: Shield,
    color: 'text-brand-teal',
    borderColor: 'group-hover:border-brand-teal/40',
    bgGlow: 'from-brand-teal/10 to-transparent',
  },
  {
    title: 'Scalable Solutions',
    subtitle: 'Resilient architectures engineered to support rapid operational growth',
    icon: Maximize2,
    color: 'text-blue-400',
    borderColor: 'group-hover:border-blue-400/40',
    bgGlow: 'from-brand-blue/10 to-transparent',
  },
  {
    title: 'End-to-End Delivery',
    subtitle: 'Seamless execution from architecture and coding to deployment and support',
    icon: CheckCircle2,
    color: 'text-brand-cyan',
    borderColor: 'group-hover:border-brand-cyan/40',
    bgGlow: 'from-brand-cyan/10 to-transparent',
  },
];

export const TrustCapabilities: React.FC = () => {
  return (
    <section className="relative z-10 py-12 bg-navy-950 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`group relative p-5 rounded-xl bg-navy-900/50 border border-slate-800/80 ${item.borderColor} transition-all duration-300 hover:bg-navy-900/90 hover:shadow-lg`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-navy-800/90 border border-slate-700/60 ${item.color} flex-shrink-0 group-hover:scale-105 transition-transform duration-300`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white text-base tracking-tight mb-1 group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed font-sans">
                      {item.subtitle}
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
