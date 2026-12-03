export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  benefits: string[];
  typicalSolutions: string[];
  technologies: string[];
  ctaText?: string;
}

export type SolutionCategory = 
  | 'Enterprise Systems'
  | 'Network & Security'
  | 'Business Management'
  | 'Automation'
  | 'Mobile Applications'
  | 'Educational Game';

export type ProjectStatus = 
  | 'Active Development'
  | 'Production'
  | 'Prototype'
  | 'Concept'
  | 'Coming Soon on Google Play'
  | 'Available on Google Play';

export interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  category: SolutionCategory;
  status: ProjectStatus;
  overview: string;
  challenge: string;
  currentCapabilities: string[];
  technologiesUsed: string[];
  plannedTechnologies: string[];
  futureDirection: string;
  mockupType: 'network' | 'cctv' | 'visitor' | 'engineering' | 'inventory' | 'game' | 'vpn' | 'arcade';
  badge?: string;
  platform?: string;
  developer?: string;
  company?: string;
  privacyPolicyUrl?: string;
  playStoreUrl?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string;
}

export interface CoreValue {
  title: string;
  description: string;
  iconName: string;
}

export interface CompanySocials {
  linkedin: string;
  facebook: string;
  instagram: string;
  github: string;
}

export interface CompanyConfig {
  name: string;
  legalName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  businessHours: string;
  social: CompanySocials;
}

export interface ContactSubmission {
  name: string;
  organization?: string;
  email: string;
  phone?: string;
  projectType: string;
  budgetRange?: string;
  projectDetails: string;
}
