import React from 'react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEO } from '../components/layout/SEO';
import { Hero } from '../components/home/Hero';
import { TrustCapabilities } from '../components/home/TrustCapabilities';
import { ServicesSection } from '../components/home/ServicesSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { FeaturedSolutions } from '../components/home/FeaturedSolutions';
import { ProcessTimeline } from '../components/home/ProcessTimeline';
import { CtaSection } from '../components/home/CtaSection';

export const Home: React.FC = () => {
  return (
    <PageWrapper className="pt-0">
      <SEO 
        title="Digital Frontier | Custom Software, Apps & Business Automation"
        description="We design and develop custom software, web applications, mobile apps, and business automation solutions for modern enterprises."
      />
      <Hero />
      <TrustCapabilities />
      <ServicesSection />
      <WhyChooseUs />
      <FeaturedSolutions />
      <ProcessTimeline />
      <CtaSection />
    </PageWrapper>
  );
};
