import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { servicesData } from '../../data/services';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Cpu, 
  Globe, 
  Smartphone, 
  Zap, 
  Brain, 
  Cloud, 
  Gamepad2,
  ArrowRight,
  CheckCircle 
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

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#0B1F3A] relative overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-48 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Our Capabilities"
          title="End-to-End"
          titleGradient="Digital Solutions"
          subtitle="We architect, build, and scale transformative technology engineered around your exact organizational objectives."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName] || Cpu;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative rounded-2xl bg-navy-900/80 border border-slate-800 hover:border-brand-cyan/40 p-7 lg:p-8 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Top Subtle Glow on Hover */}
                <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-brand-cyan/0 to-transparent group-hover:via-brand-cyan/80 transition-all duration-500" />

                <div>
                  {/* Service Icon */}
                  <div className="w-14 h-14 rounded-xl bg-navy-800 border border-brand-border flex items-center justify-center text-brand-cyan mb-6 group-hover:scale-110 group-hover:bg-brand-blue/20 group-hover:border-brand-cyan/50 group-hover:shadow-[0_0_20px_rgba(0,194,255,0.3)] transition-all duration-300">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-brand-cyan transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                    {service.shortDescription}
                  </p>

                  {/* Key Highlights */}
                  <ul className="space-y-2 mb-6 text-xs text-slate-400 font-sans border-t border-slate-800/80 pt-4">
                    {service.benefits.slice(0, 2).map((benefit, bIndex) => (
                      <li key={bIndex} className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-brand-teal flex-shrink-0 mt-0.5" />
                        <span className="text-slate-300">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action Link */}
                <div className="pt-2">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-2 text-xs font-heading font-semibold text-brand-cyan group-hover:text-white transition-colors"
                  >
                    <span>Explore Capabilities</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
