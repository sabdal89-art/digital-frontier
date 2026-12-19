import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEO } from '../components/layout/SEO';
import { Badge } from '../components/ui/Badge';
import { NetworkCanvas } from '../components/home/NetworkCanvas';
import { 
  Shield, 
  Lock, 
  FileText, 
  CheckCircle2, 
  Gamepad2, 
  Mail, 
  Globe, 
  AlertCircle,
  Calendar,
  Building2,
  UserCheck
} from 'lucide-react';

export const Privacy: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <PageWrapper>
      <SEO 
        title="Privacy Policy | Digital Frontier"
        description="Review the Digital Frontier website privacy policy, Kids Learning Adventure privacy policy, DF Stealth VPN privacy policy, and Star Vanguard privacy policy."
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
            Review data management policies for Digital Frontier website inquiries and our mobile applications.
          </p>

          {/* Policy Jump Navigation */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#website-privacy"
              className="px-4 py-2 rounded-full bg-navy-900/90 hover:bg-navy-800 border border-slate-800 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-all shadow-sm flex items-center gap-2"
            >
              <FileText className="w-3.5 h-3.5 text-brand-cyan" />
              <span>Digital Frontier Website Policy</span>
            </a>
            <a
              href="#kids-learning-adventure"
              className="px-4 py-2 rounded-full bg-brand-blue/20 hover:bg-brand-blue/30 border border-brand-cyan/40 text-xs sm:text-sm font-medium text-brand-cyan hover:text-white transition-all shadow-glow-sm flex items-center gap-2"
            >
              <Gamepad2 className="w-3.5 h-3.5 text-brand-cyan" />
              <span>Kids Learning Adventure App Policy</span>
            </a>
            <a
              href="#df-stealth-vpn"
              className="px-4 py-2 rounded-full bg-brand-teal/15 hover:bg-brand-teal/25 border border-brand-teal/40 text-xs sm:text-sm font-medium text-brand-teal hover:text-white transition-all shadow-glow-sm flex items-center gap-2"
            >
              <Lock className="w-3.5 h-3.5 text-brand-teal" />
              <span>DF Stealth VPN App Policy</span>
            </a>
            <a
              href="#star-vanguard"
              className="px-4 py-2 rounded-full bg-brand-blue/20 hover:bg-brand-blue/30 border border-brand-cyan/40 text-xs sm:text-sm font-medium text-brand-cyan hover:text-white transition-all shadow-glow-sm flex items-center gap-2"
            >
              <Gamepad2 className="w-3.5 h-3.5 text-brand-cyan" />
              <span>Star Vanguard Game Policy</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 lg:py-20 bg-[#0B1F3A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 font-sans">

          {/* ======================================================= */}
          {/* SECTION I: DIGITAL FRONTIER WEBSITE PRIVACY POLICY      */}
          {/* ======================================================= */}
          <div id="website-privacy" className="scroll-mt-28 space-y-10">
            <div className="border-b border-slate-800 pb-4">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-teal mb-1">
                Website Documentation
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
                Digital Frontier Website Privacy Policy
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                This policy outlines how Digital Frontier Technologies (SMC-Private) Limited collects, uses, and safeguards information provided through our website and project inquiry channels.
              </p>
            </div>

            {/* Section 1 */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <FileText className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">1. Information We Collect</h3>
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
                <h3 className="text-xl font-heading font-bold text-white">2. How Information is Used</h3>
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
                <h3 className="text-xl font-heading font-bold text-white">3. Data Retention & Confidentiality</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                We retain submitted project information for as long as necessary to fulfill the operational purpose for which it was gathered, or to comply with applicable legal obligations. Technical information, proprietary project concepts, and business documents submitted during discovery are handled with strict professional confidentiality.
              </p>
            </div>

            {/* Section 4 */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-heading font-bold text-white">4. Third-Party Infrastructure</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Our website is hosted on modern cloud infrastructure and may use standard content delivery networks (CDNs) for asset delivery and typography. These service providers process technical connection metadata in accordance with standard internet protocols.
              </p>
            </div>

            {/* Section 5 */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-heading font-bold text-white">5. Policy Inquiries</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                If you have questions regarding this Privacy Policy or wish to request the deletion or correction of information submitted through our contact form, please reach out through our website contact page.
              </p>
              <p className="text-slate-500 text-xs font-mono">
                Last updated: August 2026
              </p>
            </div>
          </div>

          {/* ======================================================= */}
          {/* SEPARATOR BANNER                                        */}
          {/* ======================================================= */}
          <div className="relative py-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t-2 border-slate-800/80" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#0B1F3A] px-4 text-xs font-mono font-semibold uppercase tracking-widest text-brand-cyan flex items-center gap-2">
                <Gamepad2 className="w-4 h-4 text-brand-cyan" />
                Mobile Application Specific Policy
              </span>
            </div>
          </div>

          {/* ======================================================= */}
          {/* SECTION II: KIDS LEARNING ADVENTURE APP PRIVACY POLICY  */}
          {/* ======================================================= */}
          <div id="kids-learning-adventure" className="scroll-mt-28 space-y-10">
            {/* Header Application Card */}
            <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-900/95 to-navy-950 border border-brand-cyan/40 p-6 sm:p-10 shadow-2xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
                <div>
                  <div className="inline-flex items-center mb-2">
                    <Badge variant="cyan" size="sm" icon={<Gamepad2 className="w-3.5 h-3.5" />}>
                      Mobile Application Privacy Policy
                    </Badge>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-white tracking-tight">
                    Kids Learning Adventure
                  </h2>
                  <p className="text-brand-teal text-sm font-semibold tracking-wide uppercase mt-1 font-mono">
                    Mobile Application Privacy Policy
                  </p>
                </div>

                <div className="text-xs font-mono bg-navy-950/80 border border-slate-800 rounded-xl p-3 text-slate-300 space-y-1">
                  <div className="flex items-center gap-1.5 text-brand-cyan">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Effective Date: September 21, 2026</span>
                  </div>
                  <div className="text-slate-400">Android Educational Game</div>
                </div>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
                <div className="bg-navy-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Developer</span>
                  <span className="text-brand-teal font-semibold text-xs mt-0.5 block">Aliyan Games</span>
                </div>
                <div className="bg-navy-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Company</span>
                  <span className="text-white font-semibold text-xs mt-0.5 block leading-tight">Digital Frontier Technologies (SMC-Private) Limited</span>
                </div>
                <div className="bg-navy-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Contact</span>
                  <a href="mailto:digitalfrontier1742021@gmail.com" className="text-brand-cyan hover:underline text-xs mt-0.5 block truncate">
                    digitalfrontier1742021@gmail.com
                  </a>
                </div>
                <div className="bg-navy-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Website</span>
                  <a href="https://digitalfrontier.pk/" target="_blank" rel="noopener noreferrer" className="text-brand-cyan hover:underline text-xs mt-0.5 block truncate">
                    https://digitalfrontier.pk/
                  </a>
                </div>
              </div>

              {/* Introductory Statement */}
              <div className="space-y-3 text-slate-300 text-sm leading-relaxed border-t border-slate-800/80 pt-5 font-sans">
                <p>
                  Aliyan Games, operated by Digital Frontier Technologies (SMC-Private) Limited (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), developed Kids Learning Adventure (&quot;the App&quot;) as an educational children&apos;s game.
                </p>
                <p>
                  We respect the privacy of children, parents, guardians, and all users of the App. This Privacy Policy explains how information is handled when you use Kids Learning Adventure.
                </p>
              </div>
            </div>

            {/* 1. INFORMATION WE COLLECT */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3 text-brand-cyan">
                <FileText className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">1. INFORMATION WE COLLECT</h3>
              </div>

              {/* Personal Information */}
              <div className="space-y-3">
                <h4 className="text-sm uppercase tracking-wider font-semibold text-brand-teal font-mono">
                  Personal Information
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Kids Learning Adventure does not require users to create an account and does not ask users to provide personal information such as:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
                  <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                    <span>Name</span>
                  </li>
                  <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                    <span>Email address</span>
                  </li>
                  <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                    <span>Telephone number</span>
                  </li>
                  <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                    <span>Postal address</span>
                  </li>
                  <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                    <span>Date of birth</span>
                  </li>
                  <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                    <span>Password</span>
                  </li>
                  <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                    <span>Photograph</span>
                  </li>
                  <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                    <span>Government identification information</span>
                  </li>
                </ul>
                <p className="text-slate-300 text-sm leading-relaxed pt-1">
                  The App does not require a child to provide personal information in order to play the game.
                </p>
              </div>

              {/* Location Information */}
              <div className="space-y-2 border-t border-slate-800/80 pt-4">
                <h4 className="text-sm uppercase tracking-wider font-semibold text-brand-teal font-mono">
                  Location Information
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Kids Learning Adventure does not request or collect the user&apos;s precise location.
                </p>
              </div>

              {/* Camera and Microphone */}
              <div className="space-y-2 border-t border-slate-800/80 pt-4">
                <h4 className="text-sm uppercase tracking-wider font-semibold text-brand-teal font-mono">
                  Camera and Microphone
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  The App does not require access to the device camera or microphone for its core functionality.
                </p>
              </div>

              {/* Contacts, Phone and SMS */}
              <div className="space-y-2 border-t border-slate-800/80 pt-4">
                <h4 className="text-sm uppercase tracking-wider font-semibold text-brand-teal font-mono">
                  Contacts, Phone and SMS
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  The App does not access contacts, phone records, SMS messages, or telephone information.
                </p>
              </div>
            </div>

            {/* 2. GAME PROGRESS AND LOCAL DATA */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <Shield className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">2. GAME PROGRESS AND LOCAL DATA</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Kids Learning Adventure may store game-related information locally on the user&apos;s device in order to provide normal game functionality, such as remembering gameplay progress, settings, scores, or other game state.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Information stored locally on the device is used for the operation of the App and is not transmitted by the App to our servers.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                If the App is uninstalled or its local application data is cleared, locally stored game information may be deleted.
              </p>
            </div>

            {/* 3. INFORMATION WE DO NOT SELL */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-teal">
                <Lock className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">3. INFORMATION WE DO NOT SELL</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                We do not sell, rent, or trade children&apos;s or users&apos; personal information to third parties.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Kids Learning Adventure does not use personal information for targeted advertising.
              </p>
            </div>

            {/* 4. ADVERTISING */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-heading font-bold text-white">4. ADVERTISING</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                The current version of Kids Learning Adventure is advertising-free.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                The App does not contain advertising SDKs or display advertisements in the current version.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                If advertising is introduced in a future version, the App and its privacy practices will be updated as necessary to comply with applicable Google Play Families requirements and other applicable privacy requirements.
              </p>
            </div>

            {/* 5. ANALYTICS AND TRACKING */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-heading font-bold text-white">5. ANALYTICS AND TRACKING</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                The current version of Kids Learning Adventure does not use third-party analytics or advertising-tracking SDKs.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                We do not use the App to build advertising profiles of children.
              </p>
            </div>

            {/* 6. THIRD-PARTY SERVICES */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-heading font-bold text-white">6. THIRD-PARTY SERVICES</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                The current version of Kids Learning Adventure does not require third-party advertising, analytics, or social-media services for its core gameplay.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                The App may use operating-system or platform services necessary for normal Android functionality. Such platform services are governed by their respective providers&apos; terms and privacy policies.
              </p>
            </div>

            {/* 7. CHILDREN'S PRIVACY */}
            <div className="rounded-2xl bg-navy-900/80 border border-brand-cyan/30 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <UserCheck className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">7. CHILDREN&apos;S PRIVACY</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Kids Learning Adventure is designed as an educational game for children and families.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                We take children&apos;s privacy seriously. The App is designed so that children can use the core game without creating an account or submitting personal information.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                We do not knowingly request personal information from children through the App.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                We also do not knowingly collect precise location information, contacts, camera data, microphone recordings, telephone information, or similar sensitive information from children through the App.
              </p>
            </div>

            {/* 8. DATA SECURITY */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-teal">
                <Lock className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">8. DATA SECURITY</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Because the App does not transmit personal information to our servers as part of its normal gameplay, there is no central personal-information database operated by us for the App.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Information stored locally on the user&apos;s device remains subject to the security of that device and its Android operating system.
              </p>
            </div>

            {/* 9. DATA RETENTION AND DELETION */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-heading font-bold text-white">9. DATA RETENTION AND DELETION</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                The App does not maintain a server-side account or personal-information profile for players.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Game-related information stored locally by the App remains on the device until it is removed by the user, the App is uninstalled, or the application&apos;s local data is cleared through Android device settings.
              </p>
            </div>

            {/* 10. PARENTS AND GUARDIANS */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <AlertCircle className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">10. PARENTS AND GUARDIANS</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Parents and guardians who have questions about Kids Learning Adventure or its privacy practices may contact us using the contact information provided below.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Parents or guardians may also contact us if they believe that a child has provided personal information through the App.
              </p>
            </div>

            {/* 11. CHANGES TO THIS PRIVACY POLICY */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-heading font-bold text-white">11. CHANGES TO THIS PRIVACY POLICY</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                We may update this Privacy Policy when the App&apos;s functionality, data practices, legal requirements, or Google Play requirements change.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                When we make material changes, we will update the effective date shown at the top of this Privacy Policy.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Users should periodically review this page for the latest version.
              </p>
            </div>

            {/* 12. CONTACT US */}
            <div className="rounded-2xl bg-gradient-to-br from-navy-900/90 to-navy-950 border border-brand-cyan/40 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <Building2 className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">12. CONTACT US</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                For questions, concerns, privacy requests, or inquiries regarding Kids Learning Adventure, please contact:
              </p>

              <div className="bg-navy-950 p-4 sm:p-5 rounded-xl border border-slate-800 space-y-3 font-mono text-xs sm:text-sm">
                <div className="font-bold text-white text-base">Aliyan Games</div>
                <div className="text-brand-teal font-semibold">Digital Frontier Technologies (SMC-Private) Limited</div>
                
                <div className="pt-2 border-t border-slate-800/80 space-y-2 text-slate-300">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Email:</span>
                    <a href="mailto:digitalfrontier1742021@gmail.com" className="text-brand-cyan hover:underline break-all">
                      digitalfrontier1742021@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Website:</span>
                    <a href="https://digitalfrontier.pk/" target="_blank" rel="noopener noreferrer" className="text-brand-cyan hover:underline">
                      https://digitalfrontier.pk/
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 text-xs text-slate-400 font-mono flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <span>Kids Learning Adventure</span>
                <span>© 2026 Digital Frontier Technologies (SMC-Private) Limited / Aliyan Games. All rights reserved.</span>
              </div>
            </div>
          </div>

          {/* ======================================================= */}
          {/* SEPARATOR BANNER - DF STEALTH VPN                       */}
          {/* ======================================================= */}
          <div className="relative py-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t-2 border-slate-800/80" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#0B1F3A] px-4 text-xs font-mono font-semibold uppercase tracking-widest text-brand-teal flex items-center gap-2">
                <Lock className="w-4 h-4 text-brand-teal" />
                VPN Application Specific Policy
              </span>
            </div>
          </div>

          {/* ======================================================= */}
          {/* SECTION III: DF STEALTH VPN APP PRIVACY POLICY          */}
          {/* ======================================================= */}
          <div id="df-stealth-vpn" className="scroll-mt-28 space-y-10">
            {/* Header Application Card */}
            <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-900/95 to-navy-950 border border-brand-teal/40 p-6 sm:p-10 shadow-2xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
                <div>
                  <div className="inline-flex items-center mb-2">
                    <Badge variant="teal" size="sm" icon={<Lock className="w-3.5 h-3.5" />}>
                      VPN Application Privacy Policy
                    </Badge>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-white tracking-tight">
                    DF Stealth VPN: Fast Unblock
                  </h2>
                  <p className="text-brand-teal text-sm font-semibold tracking-wide uppercase mt-1 font-mono">
                    Android VPN Application Privacy Policy
                  </p>
                </div>

                <div className="text-xs font-mono bg-navy-950/80 border border-slate-800 rounded-xl p-3 text-slate-300 space-y-1">
                  <div className="flex items-center gap-1.5 text-brand-teal">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Effective Date: December 2, 2026</span>
                  </div>
                  <div className="text-slate-400">Package: pk.digitalfrontier.stealthvpn</div>
                </div>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
                <div className="bg-navy-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Developer</span>
                  <span className="text-brand-teal font-semibold text-xs mt-0.5 block">Digital Frontier</span>
                </div>
                <div className="bg-navy-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Company</span>
                  <span className="text-white font-semibold text-xs mt-0.5 block leading-tight">Digital Frontier Technologies (SMC-Private) Limited</span>
                </div>
                <div className="bg-navy-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Contact</span>
                  <a href="mailto:info@digitalfrontier.pk" className="text-brand-cyan hover:underline text-xs mt-0.5 block truncate">
                    info@digitalfrontier.pk
                  </a>
                </div>
                <div className="bg-navy-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Google Play</span>
                  <a
                    href="https://play.google.com/store/apps/details?id=pk.digitalfrontier.stealthvpn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-cyan hover:underline text-xs mt-0.5 block truncate"
                  >
                    View Play Store Listing
                  </a>
                </div>
              </div>

              {/* Introductory Statement */}
              <div className="space-y-3 text-slate-300 text-sm leading-relaxed border-t border-slate-800/80 pt-5 font-sans">
                <p>
                  Digital Frontier Technologies (SMC-Private) Limited (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) develops and operates DF Stealth VPN: Fast Unblock (&quot;the App&quot;), a consumer Virtual Private Network (VPN) application for Android.
                </p>
                <p>
                  Your privacy is our core priority. This Privacy Policy explains what data DF Stealth VPN does not collect, the minimal technical data required to operate encrypted VPN sessions, and how third-party services such as Google AdMob and Google Play Billing work within the App.
                </p>
              </div>
            </div>

            {/* 1. STRICT NO-LOGS POLICY */}
            <div className="rounded-2xl bg-navy-900/80 border border-brand-teal/30 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-teal">
                <Shield className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">1. STRICT NO-LOGS POLICY</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                DF Stealth VPN requires no account registration, email address, phone number, or password. We strictly do not log, monitor, inspect, store, or sell:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span>Browsing history or visited websites</span>
                </li>
                <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span>DNS queries or traffic destinations</span>
                </li>
                <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span>Network packet payloads or communications</span>
                </li>
                <li className="flex items-center gap-2 bg-navy-950/60 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span>Personal identity, contacts, camera, or location</span>
                </li>
              </ul>
            </div>

            {/* 2. ANDROID VPNSERVICE & ENCRYPTION */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <Lock className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">2. ANDROID VPNSERVICE &amp; ENCRYPTION</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                The App uses Android&apos;s built-in <code className="text-brand-cyan font-mono text-xs">android.net.VpnService</code> API solely to establish an end-to-end encrypted WireGuard (<code className="text-brand-teal font-mono text-xs">ChaCha20-Poly1305</code>) tunnel between your Android device and our remote VPN server.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Before starting a VPN session, DF Stealth VPN displays an in-app privacy disclosure and requests your explicit system permission. While connected, Android displays a persistent foreground notification so you always know the tunnel is active and can disconnect with one tap at any time.
              </p>
            </div>

            {/* 3. MINIMAL TECHNICAL DATA PROCESSED */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <FileText className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">3. MINIMAL TECHNICAL DATA PROCESSED</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                To establish active WireGuard tunnels, manage free session durations, and prevent server abuse, the App processes only ephemeral, anonymous technical identifiers:
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal mt-0.5 flex-shrink-0" />
                  <span><strong>Anonymous Device Identifier &amp; WireGuard Public Key:</strong> Used strictly for app functionality, session provisioning, referral reward verification, and duplicate/fraud prevention.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal mt-0.5 flex-shrink-0" />
                  <span><strong>Local Preferences:</strong> App settings such as split-tunneling selections and Kill Switch preferences are stored locally on your device.</span>
                </li>
              </ul>
              <p className="text-slate-400 text-xs leading-relaxed">
                All ephemeral session tokens and peer assignments automatically expire and are cleared after session termination.
              </p>
            </div>

            {/* 4. ADVERTISING (GOOGLE ADMOB) */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-heading font-bold text-white">4. ADVERTISING (GOOGLE ADMOB)</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                DF Stealth VPN offers a free, ad-supported mode powered by Google AdMob rewarded video ads (allowing users to unlock or extend encrypted VPN sessions) as well as an optional ad-free VIP subscription.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                When using the free ad-supported mode, Google AdMob may collect and process device or advertising identifiers in transit to deliver ads and prevent ad fraud in accordance with Google&apos;s Privacy Policy. We never share VPN traffic or browsing activity with advertising networks.
              </p>
            </div>

            {/* 5. SUBSCRIPTIONS & BILLING */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-heading font-bold text-white">5. SUBSCRIPTIONS &amp; PAYMENTS</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Optional VIP subscriptions (weekly, monthly, or yearly) are processed exclusively through Google Play Billing. Digital Frontier does not receive, process, or store your credit card, debit card, or banking information.
              </p>
            </div>

            {/* 6. DATA SECURITY, RETENTION & DELETION */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-teal">
                <Lock className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">6. DATA SECURITY, RETENTION &amp; DELETION</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                All data transmitted between the App and our VPN infrastructure is encrypted in transit using modern cryptographic protocols (HTTPS/TLS for API signaling and ChaCha20-Poly1305 for WireGuard tunnels).
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Because DF Stealth VPN does not create user accounts or maintain personal data profiles, ephemeral session tokens auto-delete upon expiry. You may remove all locally stored settings at any time by clearing the App&apos;s data in Android settings or uninstalling the App.
              </p>
            </div>

            {/* 7. CHILDREN'S PRIVACY & POLICY UPDATES */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <AlertCircle className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">7. CHILDREN&apos;S PRIVACY &amp; POLICY UPDATES</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                DF Stealth VPN is a general-audience utility application and is not directed to children under the age of 13. We do not knowingly collect personal information from children.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                We may update this Privacy Policy as the App evolves or to reflect updated Google Play or legal requirements. Material updates will be reflected by updating the effective date above.
              </p>
            </div>

            {/* 8. CONTACT US */}
            <div className="rounded-2xl bg-gradient-to-br from-navy-900/90 to-navy-950 border border-brand-teal/40 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-teal">
                <Building2 className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">8. CONTACT US</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                For privacy questions, support, or data inquiries regarding DF Stealth VPN: Fast Unblock, please contact:
              </p>

              <div className="bg-navy-950 p-4 sm:p-5 rounded-xl border border-slate-800 space-y-3 font-mono text-xs sm:text-sm">
                <div className="font-bold text-white text-base">DF Stealth VPN</div>
                <div className="text-brand-teal font-semibold">Digital Frontier Technologies (SMC-Private) Limited</div>

                <div className="pt-2 border-t border-slate-800/80 space-y-2 text-slate-300">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Email:</span>
                    <a href="mailto:info@digitalfrontier.pk" className="text-brand-cyan hover:underline break-all">
                      info@digitalfrontier.pk
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Website:</span>
                    <a href="https://digitalfrontier.pk/" target="_blank" rel="noopener noreferrer" className="text-brand-cyan hover:underline">
                      https://digitalfrontier.pk/
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 text-xs text-slate-400 font-mono flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <span>DF Stealth VPN: Fast Unblock</span>
                <span>© 2026 Digital Frontier Technologies (SMC-Private) Limited. All rights reserved.</span>
              </div>
            </div>
          </div>

          {/* ======================================================= */}
          {/* SECTION IV: STAR VANGUARD GAME PRIVACY POLICY           */}
          {/* ======================================================= */}
          <div id="star-vanguard" className="scroll-mt-28 space-y-10 pt-8 border-t border-slate-800/80">
            <div className="border-b border-slate-800 pb-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="cyan" size="sm" icon={<Gamepad2 className="w-3 h-3" />}>
                  Arcade Mobile Game
                </Badge>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-brand-cyan" />
                  Effective Date: December 4, 2026
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
                Star Vanguard Privacy Policy
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Applies to the Star Vanguard Android mobile game (Package ID: <span className="font-mono text-brand-cyan">pk.digitalfrontier.starvanguard</span>), developed by Aliyan Games and published by Digital Frontier Technologies (SMC-Private) Limited.
              </p>
            </div>

            {/* 1. Overview & No Account Collection */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <UserCheck className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">1. INFORMATION WE DO NOT COLLECT</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Star Vanguard does not require user registration, login credentials, or personal profiles. We do not directly collect your name, email address, phone number, contacts, photos, or precise GPS location.
              </p>
            </div>

            {/* 2. Local Storage */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-teal">
                <FileText className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">2. LOCAL GAME PROGRESS &amp; PREFERENCES</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                High scores, highest wave reached, selected starfighter, game mode, and audio mute preferences are stored locally on your device using Android SharedPreferences. This data remains on your device and can be removed at any time by clearing the app&apos;s storage or uninstalling the game.
              </p>
            </div>

            {/* 3. Advertising (Google AdMob) */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <Shield className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">3. ADVERTISING &amp; GOOGLE ADMOB</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Star Vanguard is free to play and displays banner, frequency-capped interstitial, and optional rewarded video advertisements served by <strong>Google AdMob</strong> and its certified Open Bidding / mediation partners (including <strong>Meta Audience Network, AppLovin, Mintegral, Pangle, Adagio, Bidease, Index Exchange, Magnite DV+, and Smaato</strong>). Where required by law (such as in the EU/UK), consent is requested via the Google User Messaging Platform (UMP) before serving ads. These ad partners may automatically collect and share certain technical data, including:
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal mt-0.5 flex-shrink-0" />
                  <span>Device or other identifiers (such as the Android Advertising ID) for ad delivery, frequency capping, and fraud prevention.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal mt-0.5 flex-shrink-0" />
                  <span>App interaction metrics (ad impressions and clicks) and basic diagnostic/crash telemetry required by the Google Mobile Ads SDK.</span>
                </li>
              </ul>
              <p className="text-slate-300 text-sm leading-relaxed">
                All network traffic used by the Google Mobile Ads SDK is encrypted in transit via HTTPS/TLS. You may reset or opt out of personalized ads at any time in your Android device settings under <strong>Settings &rarr; Google &rarr; Ads</strong>. Learn more at{' '}
                <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-brand-cyan hover:underline">
                  Google Privacy &amp; Terms
                </a>.
              </p>
            </div>

            {/* 4. Children's Privacy & Updates */}
            <div className="rounded-2xl bg-navy-900/80 border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <AlertCircle className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">4. CHILDREN&apos;S PRIVACY &amp; POLICY UPDATES</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Star Vanguard is intended for a general audience aged 13 and over and is not directed to children under 13. We do not knowingly collect personal information from children. We may update this policy from time to time to reflect app updates or Google Play requirements.
              </p>
            </div>

            {/* 5. Contact Us */}
            <div className="rounded-2xl bg-gradient-to-br from-navy-900/90 to-navy-950 border border-brand-cyan/40 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-brand-cyan">
                <Building2 className="w-5 h-5" />
                <h3 className="text-xl font-heading font-bold text-white">5. CONTACT US</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                For privacy questions or support inquiries regarding Star Vanguard, please contact:
              </p>
              <div className="bg-navy-950 p-4 sm:p-5 rounded-xl border border-slate-800 space-y-3 font-mono text-xs sm:text-sm">
                <div className="font-bold text-white text-base">Star Vanguard — Aliyan Games</div>
                <div className="text-brand-cyan font-semibold">Digital Frontier Technologies (SMC-Private) Limited</div>
                <div className="pt-2 border-t border-slate-800/80 space-y-2 text-slate-300">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Email:</span>
                    <a href="mailto:info@digitalfrontier.pk" className="text-brand-cyan hover:underline break-all">
                      info@digitalfrontier.pk
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                    <span>Website:</span>
                    <a href="https://digitalfrontier.pk/" target="_blank" rel="noopener noreferrer" className="text-brand-cyan hover:underline">
                      https://digitalfrontier.pk/
                    </a>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800/80 text-xs text-slate-400 font-mono flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <span>Star Vanguard (pk.digitalfrontier.starvanguard)</span>
                <span>© 2026 Digital Frontier Technologies (SMC-Private) Limited. All rights reserved.</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </PageWrapper>
  );
};
