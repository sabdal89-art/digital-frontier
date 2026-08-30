import React from 'react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEO } from '../components/layout/SEO';
import { Badge } from '../components/ui/Badge';
import { NetworkCanvas } from '../components/home/NetworkCanvas';
import { Shield, Lock, FileText, CheckCircle2 } from 'lucide-react';

export const Privacy: React.FC = () => {
  return (
    <PageWrapper>
      <SEO 
        title="Privacy Policy | Digital Frontier"
        description="Review the Digital Frontier privacy policy and data management practices for website inquiries."
      />
      {/* Header */}
      <section className="relative py-16 lg:py-20 bg-[#071526] overflow-hidden">
        <NetworkCanvas className="opacity-30" particleCount={20} />
        <div className="absolute inset-0 bg-hero-radial pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center mb-4">
            <Badge variant="cyan" size="md" icon={<Shield className="w-3.5 h-3.5" />}>
              Legal Documentation
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base font-sans max-w-2xl mx-auto leading-relaxed">
            This policy outlines how Digital Frontier collects, uses, and safeguards information provided through our website and project inquiry channels.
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
              <h2 className="text-xl font-heading font-bold text-white">1. Information We Collect</h2>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              When you submit a project inquiry or contact request through our website, we may collect the following information that you voluntarily provide:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal mt-0.5 flex-shrink-0" />
                <span>Contact identifiers such as your full name, organization name, work email address, and telephone number.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal mt-0.5 flex-shrink-0" />
                <span>Project parameters including requested service type, estimated budget range, technical objectives, and scope descriptions.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal mt-0.5 flex-shrink-0" />
                <span>Standard technical web telemetry (such as browser user-agent and anonymous request logs) processed during normal website hosting operations.</span>
              </li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-brand-teal">
              <Lock className="w-5 h-5" />
              <h2 className="text-xl font-heading font-bold text-white">2. How Information is Used</h2>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Information collected through our inquiry channels is utilized solely for legitimate business purposes:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2 flex-shrink-0" />
                <span>To evaluate your project requirements and prepare technical scoping recommendations.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2 flex-shrink-0" />
                <span>To communicate directly with you regarding your service requests and inquiries.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2 flex-shrink-0" />
                <span>To maintain operational records of prospective client communications.</span>
              </li>
            </ul>
            <p className="text-slate-400 text-xs leading-relaxed pt-2">
              We do not sell, rent, or trade your personal or organizational information to third-party advertisers or data brokers.
            </p>
          </div>

          {/* Section 3 */}
          <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-blue-400">
              <Shield className="w-5 h-5" />
              <h2 className="text-xl font-heading font-bold text-white">3. Data Retention & Confidentiality</h2>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              We retain submitted project information for as long as necessary to fulfill the operational purpose for which it was gathered, or to comply with applicable legal obligations. Technical information, proprietary project concepts, and business documents submitted during discovery are handled with strict professional confidentiality.
            </p>
          </div>

          {/* Section 4 */}
          <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-heading font-bold text-white">4. Third-Party Infrastructure</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Our website is hosted on modern cloud infrastructure and may use standard content delivery networks (CDNs) for asset delivery and typography. These service providers process technical connection metadata in accordance with standard internet protocols.
            </p>
          </div>

          {/* Section 5 */}
          <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-heading font-bold text-white">5. Policy Inquiries</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              If you have questions regarding this Privacy Policy or wish to request the deletion or correction of information submitted through our contact form, please reach out through our website contact page.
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
