import React, { useState } from 'react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEO } from '../components/layout/SEO';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { company } from '../data/company';
import { NetworkCanvas } from '../components/home/NetworkCanvas';
import { ContactSubmission } from '../types';
import { submitContactForm } from '../services/contactService';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  MessageSquare, 
  Clock, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle,
  ArrowUpRight,
  RotateCcw,
  MapPin
} from 'lucide-react';

const projectTypes = [
  'Custom Software',
  'Web Application',
  'Mobile App',
  'Business Automation',
  'AI Solution',
  'Other',
];

const budgetRanges = [
  'Under $10,000',
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000+',
];

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactSubmission>({
    name: '',
    organization: '',
    email: '',
    phone: '',
    projectType: 'Custom Software',
    budgetRange: '$10,000 – $25,000',
    projectDetails: '',
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.projectDetails.trim()) {
      setFormStatus('error');
      setErrorMessage('Please provide your name, email address, and project details.');
      return;
    }

    const result = await submitContactForm(formData);

    if (result.success) {
      setFormStatus('success');
      setFormData({
        name: '',
        organization: '',
        email: '',
        phone: '',
        projectType: 'Custom Software',
        budgetRange: '$10,000 – $25,000',
        projectDetails: '',
      });
    } else {
      setFormStatus('error');
      setErrorMessage(
        result.error
          ? `Submission failed: ${result.error}. If the issue persists, please check your network connection.`
          : 'Unable to reach the contact service at this moment. Please verify connection and retry.'
      );
    }
  };

  const hasEmail = Boolean(company.email && company.email.trim());
  const hasWhatsapp = Boolean(company.whatsapp && company.whatsapp.trim());
  const hasAddress = Boolean(company.address && company.address.trim());
  const hasBusinessHours = Boolean(company.businessHours && company.businessHours.trim());

  return (
    <PageWrapper>
      <SEO 
        title="Contact Digital Frontier"
        description="Initiate a project inquiry with the Digital Frontier engineering and software architecture team."
      />
      {/* Hero Header */}
      <section className="relative py-16 lg:py-20 bg-[#071526] overflow-hidden">
        <NetworkCanvas className="opacity-40" particleCount={25} />
        <div className="absolute inset-0 bg-hero-radial pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center mb-4">
            <Badge variant="cyan" size="md" icon={<Sparkles className="w-3.5 h-3.5" />}>
              Start a Conversation
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Let's Build Something{' '}
            <span className="bg-gradient-to-r from-brand-cyan via-cyan-400 to-brand-blue bg-clip-text text-transparent">
              Extraordinary.
            </span>
          </h1>
          <p className="mt-4 text-slate-300 text-base sm:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
            Tell us about your challenges, technical goals, and target timeline. Fill in your project parameters below to initiate a discussion.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Direct Contact Cards */}
      <section className="py-16 lg:py-24 bg-[#0B1F3A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Information & Direct Channels (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-2">
                  Project Inquiries
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Submit your inquiry using the project form. Our technical team evaluates every submission carefully and prepares relevant architecture feedback.
                </p>
              </div>

              {/* Conditional Email Card */}
              {hasEmail && (
                <a
                  href={`mailto:${company.email}`}
                  className="block p-6 rounded-2xl bg-navy-900/90 border border-slate-800 hover:border-brand-cyan/50 transition-all duration-300 group shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-blue/20 border border-brand-cyan/40 flex items-center justify-center text-brand-cyan flex-shrink-0 group-hover:scale-105 transition-transform">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 font-mono">
                        Email Us
                      </div>
                      <div className="text-base sm:text-lg font-heading font-bold text-white group-hover:text-brand-cyan transition-colors break-all">
                        {company.email}
                      </div>
                    </div>
                  </div>
                </a>
              )}

              {/* Conditional WhatsApp Card */}
              {hasWhatsapp && (
                <a
                  href={`https://wa.me/${company.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-6 rounded-2xl bg-navy-900/90 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 group shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400 flex-shrink-0 group-hover:scale-105 transition-transform">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 font-mono">
                        WhatsApp Channel
                      </div>
                      <div className="text-base sm:text-lg font-heading font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center gap-2">
                        <span>{company.whatsapp}</span>
                        <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                  </div>
                </a>
              )}

              {/* Conditional Address Card */}
              {hasAddress && (
                <div className="p-6 rounded-2xl bg-navy-950/80 border border-slate-800 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-cyan flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-heading font-semibold text-white">Location</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{company.address}</p>
                  </div>
                </div>
              )}

              {/* Conditional Business Hours Card */}
              {hasBusinessHours && (
                <div className="p-6 rounded-2xl bg-navy-950/80 border border-slate-800 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-heading font-semibold text-white">Hours</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{company.businessHours}</p>
                  </div>
                </div>
              )}

              {/* Security & Confidentiality Card */}
              <div className="p-6 rounded-2xl bg-navy-950/80 border border-slate-800 space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-brand-cyan flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-heading font-semibold text-white">Confidentiality Assured</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      All technical specifications and project requirements shared with Digital Frontier are treated with strict confidentiality.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-navy-900/95 border border-slate-800 p-8 sm:p-10 shadow-2xl relative">
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">
                    Project Inquiry Form
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-1">
                    Provide the scope below to start technical evaluation.
                  </p>
                </div>

                {/* Form Alerts */}
                <AnimatePresence mode="wait">
                  {formStatus === 'success' && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-6 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-center mb-6 space-y-3"
                      role="alert"
                      aria-live="polite"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-heading font-bold text-white">
                        Inquiry Received
                      </h4>
                      <p className="text-sm text-emerald-200">
                        Thank you for reaching out. We have received your submission and will review your technical parameters.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormStatus('idle')}
                        className="text-xs font-semibold text-emerald-400 hover:underline pt-2 inline-block"
                      >
                        Submit another inquiry
                      </button>
                    </motion.div>
                  )}

                  {formStatus === 'error' && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-4 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs sm:text-sm mb-6 space-y-2"
                      role="alert"
                      aria-live="assertive"
                    >
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                        <div>{errorMessage}</div>
                      </div>
                      <button
                        type="button"
                        onClick={handleSubmit}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-rose-900/60 hover:bg-rose-800/80 px-3 py-1.5 rounded border border-rose-700 mt-2 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Retry Submission</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {formStatus !== 'success' && (
                  <form onSubmit={handleSubmit} className="space-y-5 font-sans" noValidate={false}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                          Your Name <span className="text-brand-cyan" aria-hidden="true">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          aria-required="true"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-xl bg-navy-950 border border-slate-800 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-sm transition-colors"
                        />
                      </div>

                      {/* Organization */}
                      <div>
                        <label htmlFor="organization" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                          Organization / Company
                        </label>
                        <input
                          type="text"
                          id="organization"
                          name="organization"
                          value={formData.organization || ''}
                          onChange={handleChange}
                          placeholder="Company name"
                          className="w-full px-4 py-3 rounded-xl bg-navy-950 border border-slate-800 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-sm transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                          Work Email <span className="text-brand-cyan" aria-hidden="true">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          aria-required="true"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-navy-950 border border-slate-800 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-sm transition-colors"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone || ''}
                          onChange={handleChange}
                          placeholder="Contact phone number"
                          className="w-full px-4 py-3 rounded-xl bg-navy-950 border border-slate-800 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-sm transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Project Type */}
                      <div>
                        <label htmlFor="projectType" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                          Project Type
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-navy-950 border border-slate-800 text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-sm transition-colors cursor-pointer"
                        >
                          {projectTypes.map((type) => (
                            <option key={type} value={type} className="bg-navy-950 text-white">
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Budget Range */}
                      <div>
                        <label htmlFor="budgetRange" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                          Target Budget Range
                        </label>
                        <select
                          id="budgetRange"
                          name="budgetRange"
                          value={formData.budgetRange || budgetRanges[0]}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-navy-950 border border-slate-800 text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-sm transition-colors cursor-pointer"
                        >
                          {budgetRanges.map((range) => (
                            <option key={range} value={range} className="bg-navy-950 text-white">
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div>
                      <label htmlFor="projectDetails" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                        Project Overview & Key Objectives <span className="text-brand-cyan" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="projectDetails"
                        name="projectDetails"
                        rows={4}
                        required
                        aria-required="true"
                        value={formData.projectDetails}
                        onChange={handleChange}
                        placeholder="Describe your technical scope, key goals, or desired timeline..."
                        className="w-full px-4 py-3 rounded-xl bg-navy-950 border border-slate-800 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-sm transition-colors resize-y"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={formStatus === 'submitting'}
                        className="w-full justify-center shadow-glow-sm"
                        icon={<Send className="w-4 h-4" />}
                      >
                        {formStatus === 'submitting' ? 'Submitting Inquiry...' : 'Submit Project Inquiry'}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
