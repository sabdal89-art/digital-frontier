import React from 'react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEO } from '../components/layout/SEO';
import { Badge } from '../components/ui/Badge';
import { NetworkCanvas } from '../components/home/NetworkCanvas';
import { FileText, ShieldAlert, Scale, CheckCircle2 } from 'lucide-react';

export const Terms: React.FC = () => {
  return (
    <PageWrapper>
      <SEO 
        title="Terms of Use | Digital Frontier"
        description="Review the terms and conditions governing access to the Digital Frontier corporate website and services."
      />
      {/* Header */}
      <section className="relative py-16 lg:py-20 bg-[#071526] overflow-hidden">
        <NetworkCanvas className="opacity-30" particleCount={20} />
        <div className="absolute inset-0 bg-hero-radial pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center mb-4">
            <Badge variant="cyan" size="md" icon={<Scale className="w-3.5 h-3.5" />}>
              Terms & Conditions
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Terms of Use
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base font-sans max-w-2xl mx-auto leading-relaxed">
            Please review the terms governing your access to and use of the Digital Frontier corporate website and project portfolio.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-20 bg-[#0B1F3A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 font-sans">
          {/* Section 1 */}
          <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-brand-cyan">
              <FileText className="w-5 h-5" />
              <h2 className="text-xl font-heading font-bold text-white">1. General Website Use</h2>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              By accessing this website, you agree to comply with applicable laws and regulations. The content on this website is provided for informational and preliminary evaluation purposes regarding our software engineering, system architecture, and automation services.
            </p>
          </div>

          {/* Section 2 */}
          <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-brand-teal">
              <Scale className="w-5 h-5" />
              <h2 className="text-xl font-heading font-bold text-white">2. Intellectual Property</h2>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              All branding elements, trade names, geometric logo concepts, interface designs, diagrams, and written materials displayed on this website are the intellectual property of Digital Frontier Technologies (SMC-Private) Limited or its licensors. Reproduction, redistribution, or modification of these materials without prior written consent is strictly prohibited.
            </p>
          </div>

          {/* Section 3 */}
          <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-heading font-bold text-white">3. Service Inquiries & Non-Binding Nature</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Submitting a project inquiry form, technical overview, or preliminary scope request through this website does not create a binding development contract or formal commercial agreement. Formal engagements are established exclusively through executed Master Services Agreements (MSA) and Statements of Work (SOW).
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pt-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal mt-0.5 flex-shrink-0" />
                <span>Project timelines and architectural estimates are finalized following formal discovery.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal mt-0.5 flex-shrink-0" />
                <span>Prototypes and concept architectures displayed are subject to iterative development.</span>
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <ShieldAlert className="w-5 h-5" />
              <h2 className="text-xl font-heading font-bold text-white">4. Limitation of Liability</h2>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              This website and all informational content are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied. Digital Frontier Technologies (SMC-Private) Limited shall not be liable for any indirect, incidental, or consequential damages resulting from your access to or use of this website.
            </p>
          </div>

          {/* Section 5 */}
          <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-heading font-bold text-white">5. Modifications to Terms</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Digital Frontier Technologies (SMC-Private) Limited reserves the right to modify these terms at any time. Continued use of the website following any updates constitutes acceptance of the modified terms.
            </p>
            <p className="text-slate-500 text-xs">
              Last updated: August 2026
            </p>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
