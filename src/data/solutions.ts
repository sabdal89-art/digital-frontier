import { SolutionItem, SolutionCategory } from '../types';

export const solutionsData: SolutionItem[] = [
  {
    id: 'yns-sentinel',
    title: 'YNS Sentinel',
    subtitle: 'Network Discovery & Topology Platform',
    category: 'Network & Security',
    status: 'Active Development',
    badge: 'Core Project',
    overview: 'An automated network visualization and telemetry exploration platform designed to map subnet topologies, detect connected nodes, and display device statuses in real time.',
    challenge: 'IT operations often rely on static documentation or manual device lists, creating visibility gaps during network changes, troubleshooting, and infrastructure audits.',
    currentCapabilities: [
      'Interactive visual topology map rendering node hierarchies',
      'Subnet node inventory and IP address management interface',
      'Real-time status indicators for monitored network devices',
      'Interface telemetry and traffic overview dashboard',
      'Exportable network asset summary reports',
    ],
    technologiesUsed: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets', 'Tailwind CSS'],
    plannedTechnologies: ['Go Discovery Engine', 'SNMP / LLDP Probing', 'Automated Packet Loss Telemetry'],
    futureDirection: 'Integration of deep SNMP polling, automated VLAN mapping, and automated configuration backup modules.',
    mockupType: 'network'
  },
  {
    id: 'cctv-management',
    title: 'CCTV Management System',
    subtitle: 'Centralized Monitoring & Management Platform',
    category: 'Network & Security',
    status: 'Concept',
    badge: 'Concept Architecture',
    overview: 'A conceptual architecture for a centralized multi-camera monitoring interface providing stream overview, camera heartbeat tracking, and incident logging.',
    challenge: 'Organizations operating multiple facilities often have siloed recording hardware and lack a unified interface to monitor camera operational status across locations.',
    currentCapabilities: [
      'Multi-feed dashboard layout concepts for multi-camera viewing',
      'Device status dashboard structure for camera health checks',
      'Incident event logging framework and timeline navigation',
      'Role-based permission matrix concept for operators and supervisors',
    ],
    technologiesUsed: ['React', 'TypeScript', 'Tailwind CSS'],
    plannedTechnologies: ['WebRTC Stream Gateway', 'HLS Transcoder', 'Go Video Backend', 'Docker'],
    futureDirection: 'Developing stream proxy modules, storage retention automation, and smart event marker indexing.',
    mockupType: 'cctv'
  },
  {
    id: 'visitor-entry-management',
    title: 'Visitor & Entry Management',
    subtitle: 'Digital Visitor Tracking & Access Management',
    category: 'Enterprise Systems',
    status: 'Prototype',
    badge: 'Functional Prototype',
    overview: 'A digital visitor registration interface designed to replace paper logbooks with streamlined check-ins, badge generation, and host notification workflows.',
    challenge: 'Manual reception logbooks create lobby queues, present visitor privacy concerns, and make real-time on-premises headcount tracking difficult during evacuations.',
    currentCapabilities: [
      'Digital visitor check-in form with host selection',
      'Pre-registration QR pass generation interface',
      'Real-time on-premises visitor roster for front desk staff',
      'Digital agreement and safety guideline acknowledgment state',
      'Visitor badge layout preview and manifest logs',
    ],
    technologiesUsed: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    plannedTechnologies: ['SMS / WhatsApp Host Alerts via Webhooks', 'Automated Badge Printer Drivers'],
    futureDirection: 'Integration with physical access turnstiles and automated SMS notification gateways.',
    mockupType: 'visitor'
  },
  {
    id: 'engineering-maintenance',
    title: 'Engineering & Maintenance System',
    subtitle: 'Equipment, Maintenance & Service Management (CMMS)',
    category: 'Business Management',
    status: 'Prototype',
    badge: 'Functional Prototype',
    overview: 'A computerized maintenance tracking prototype engineered to digitize equipment work orders, schedule preventive maintenance, and maintain service logs.',
    challenge: 'Industrial and facility operations frequently face uncoordinated maintenance schedules, lost paper service records, and incomplete equipment repair histories.',
    currentCapabilities: [
      'Equipment asset directory with status and location tracking',
      'Digital work order creation, assignment, and status updates',
      'Preventive maintenance scheduling calendar view',
      'Technician service history logging and checklist completion',
      'Spare parts association with work order records',
    ],
    technologiesUsed: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    plannedTechnologies: ['Mobile Field App (React Native)', 'Predictive Maintenance Analytics'],
    futureDirection: 'Building offline-first mobile inspection workflows and equipment QR code scanning.',
    mockupType: 'engineering'
  },
  {
    id: 'inventory-warranty-management',
    title: 'Inventory & Warranty Management',
    subtitle: 'Track Inventory, Warranties & Operational Assets',
    category: 'Automation',
    status: 'Prototype',
    badge: 'Functional Prototype',
    overview: 'An asset management prototype designed to organize equipment serial numbers, track warranty expiration schedules, and log internal stock transfers.',
    challenge: 'Tracking warranties across multiple vendors using spreadsheets frequently results in missed claims, misplaced equipment records, and delayed hardware maintenance.',
    currentCapabilities: [
      'Centralized asset registry with serial number and model cataloging',
      'Warranty expiration calendar and upcoming expiration indicators',
      'Vendor contact records associated with hardware assets',
      'Multi-location asset assignment and transfer logging',
      'Asset status categorization (Active, Under Maintenance, Retired)',
    ],
    technologiesUsed: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    plannedTechnologies: ['Barcode / RFID Scanner Integration', 'Automated Email Expiration Triggers'],
    futureDirection: 'Automated vendor claim workflow routing and barcode scanner hardware support.',
    mockupType: 'inventory'
  }
];

export const solutionCategories: SolutionCategory[] = [
  'Enterprise Systems',
  'Network & Security',
  'Business Management',
  'Automation',
  'Mobile Applications'
];
