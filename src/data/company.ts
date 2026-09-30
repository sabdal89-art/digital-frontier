import { ProcessStep, CoreValue, CompanyConfig } from '../types';

export const company: CompanyConfig = {
  name: 'Digital Frontier',
  legalName: 'DIGITAL FRONTIER TECHNOLOGIES (SMC-PRIVATE) LIMITED',
  tagline: 'Building the Future, Today.',
  email: '',
  phone: '',
  whatsapp: '',
  address: '',
  businessHours: '',
  social: {
    linkedin: '',
    facebook: '',
    instagram: '',
    github: '',
  },
};

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand your challenges and objectives.',
    details: 'We analyze operational workflows, existing system constraints, and functional targets to establish clear project requirements.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Create a clear and scalable solution.',
    details: 'We model data structures, craft user interfaces, and outline modular architecture blueprints prior to development.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build using modern technologies and best practices.',
    details: 'Our team writes structured, maintainable, and type-safe code accompanied by rigorous validation and review.',
  },
  {
    number: '04',
    title: 'Deploy',
    description: 'Launch securely into production.',
    details: 'We configure deployment environments, conduct integration testing, and ensure stable production transitions.',
  },
  {
    number: '05',
    title: 'Evolve',
    description: 'Improve and grow the solution over time.',
    details: 'We provide technical support, ongoing performance monitoring, and iterative feature enhancements.',
  },
];

export const companyValues: CoreValue[] = [
  {
    title: 'Innovation',
    description: 'We explore modern technologies to engineer practical, future-ready digital solutions.',
    iconName: 'Sparkles',
  },
  {
    title: 'Integrity',
    description: 'We prioritize honest collaboration, clear technical communication, and transparent expectations.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Excellence',
    description: 'We maintain disciplined engineering standards across architecture, security, and usability.',
    iconName: 'Award',
  },
  {
    title: 'Collaboration',
    description: 'We work closely alongside stakeholders to ensure software directly serves organizational objectives.',
    iconName: 'Users',
  },
  {
    title: 'Impact',
    description: 'We focus on tangible workflow improvements and operational efficiency in all deliverables.',
    iconName: 'TrendingUp',
  },
];

export const trustCapabilities = [
  {
    title: 'Modern Technology',
    description: 'Proven tech stacks built for speed, resilience, and maintainability.',
    iconName: 'Layers',
  },
  {
    title: 'Secure Development',
    description: 'Role-based access control, secure authentication, and defensive coding practices.',
    iconName: 'Shield',
  },
  {
    title: 'Scalable Solutions',
    description: 'Architectures engineered to expand smoothly with growing business demand.',
    iconName: 'Maximize2',
  },
  {
    title: 'End-to-End Delivery',
    description: 'Comprehensive execution from discovery to deployment and technical support.',
    iconName: 'CheckCircle2',
  },
];

export const whyChooseUsBenefits = [
  {
    title: 'Business-Focused Solutions',
    description: 'We understand business challenges before building technology.',
    iconName: 'Briefcase',
    detail: 'We analyze organizational workflows and align technical decisions with your practical objectives.',
  },
  {
    title: 'Modern & Scalable',
    description: 'Built using modern technologies designed to grow.',
    iconName: 'Zap',
    detail: 'Component-driven frontends and modular backend services that accommodate iterative expansion.',
  },
  {
    title: 'Quality & Security',
    description: 'Reliable engineering practices and secure development.',
    iconName: 'Lock',
    detail: 'Structured code reviews, strict type validation, and adherence to established web security standards.',
  },
  {
    title: 'Long-Term Partnership',
    description: 'Support and continuous improvement beyond deployment.',
    iconName: 'HeartHandshake',
    detail: 'Committed technical support, system maintenance, and capability evolution as business requirements change.',
  },
];
