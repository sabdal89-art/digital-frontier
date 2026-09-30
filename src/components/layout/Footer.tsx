import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { company } from '../../data/company';
import { Mail, MessageSquare, MapPin, Clock, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const hasEmail = Boolean(company.email && company.email.trim());
  const hasWhatsapp = Boolean(company.whatsapp && company.whatsapp.trim());
  const hasAddress = Boolean(company.address && company.address.trim());
  const hasHours = Boolean(company.businessHours && company.businessHours.trim());

  return (
    <footer className="bg-navy-950 border-t border-slate-800/80 relative overflow-hidden pt-16 pb-12">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Logo size="md" showTagline={true} />
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm font-sans">
              We help businesses and organizations embrace digital transformation through powerful, scalable technology.
            </p>
            {(hasAddress || hasHours) && (
              <div className="pt-2 flex flex-col gap-2.5 text-xs text-slate-400">
                {hasAddress && (
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>{company.address}</span>
                  </div>
                )}
                {hasHours && (
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-brand-teal flex-shrink-0" />
                    <span>{company.businessHours}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm tracking-wider uppercase mb-4 font-mono">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm tracking-wider uppercase mb-4 font-mono">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services#custom-software" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link to="/services#web-applications" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  Web Applications
                </Link>
              </li>
              <li>
                <Link to="/services#mobile-apps" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  Mobile Apps
                </Link>
              </li>
              <li>
                <Link to="/services#business-automation" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  Business Automation
                </Link>
              </li>
              <li>
                <Link to="/services#ai-intelligent-solutions" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  AI & Intelligent Solutions
                </Link>
              </li>
              <li>
                <Link to="/services#cloud-deployment" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  Cloud & Deployment
                </Link>
              </li>
              <li>
                <Link to="/services#game-development-publishing" className="text-slate-400 hover:text-brand-cyan transition-colors">
                  Game Development & Publishing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Inquiries */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm tracking-wider uppercase mb-4 font-mono">
              Inquiries
            </h3>
            <div className="space-y-3 text-sm">
              {hasEmail && (
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-brand-cyan transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-navy-800 border border-slate-700 flex items-center justify-center text-brand-cyan group-hover:border-brand-cyan">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Email</div>
                    <div className="font-medium text-xs break-all">{company.email}</div>
                  </div>
                </a>
              )}

              {hasWhatsapp && (
                <a
                  href={`https://wa.me/${company.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-emerald-400 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-navy-800 border border-slate-700 flex items-center justify-center text-emerald-400 group-hover:border-emerald-400">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">WhatsApp</div>
                    <div className="font-medium text-xs flex items-center gap-1">
                      {company.whatsapp}
                      <ArrowUpRight className="w-3 h-3" />
                    </div>
                  </div>
                </a>
              )}

              <div>
                <Link
                  to="/contact"
                  className="text-xs text-brand-cyan hover:underline flex items-center gap-1 font-medium pt-1"
                >
                  Start a Project Inquiry →
                </Link>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex flex-col gap-1.5 text-xs text-slate-500">
                <Link to="/privacy" className="hover:text-slate-300 transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-slate-300 transition-colors">
                  Terms of Use
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left leading-relaxed">
            © 2026 DIGITAL FRONTIER TECHNOLOGIES (SMC-PRIVATE) LIMITED. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-slate-400 font-mono text-[11px]">
              Building the Future, Today.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
