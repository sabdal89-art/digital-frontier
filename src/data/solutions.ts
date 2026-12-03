import { SolutionItem, SolutionCategory } from '../types';

export const allSolutionsData: SolutionItem[] = [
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
  },
  {
    id: 'kids-learning-adventure',
    title: 'Kids Learning Adventure',
    subtitle: 'Educational Mobile Game',
    category: 'Educational Game',
    status: 'Available on Google Play',
    badge: 'Educational Game',
    platform: 'Android',
    developer: 'Aliyan Games',
    company: 'Digital Frontier',
    privacyPolicyUrl: '/privacy#kids-learning-adventure',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.digitalfrontier.kidslearningadventure',
    overview: 'An educational children\'s game developed by Aliyan Games and operated by Digital Frontier, designed to foster cognitive development, problem-solving, and foundational learning skills through engaging, interactive play.',
    challenge: 'Young learners require safe, constructive, and engaging digital environments that stimulate learning without intrusive advertising, third-party tracking, or unnecessary data collection.',
    currentCapabilities: [
      'Interactive educational puzzles and cognitive skill-building activities',
      'Offline-first gameplay with local device progress and settings retention',
      'Completely advertising-free and tracking-free children\'s experience',
      'Child-friendly interface optimized for Android touch devices',
    ],
    technologiesUsed: ['Android', 'Educational Game Mechanics', 'Local Storage', 'Touch Interface'],
    plannedTechnologies: ['Expanded Learning Modules', 'Interactive Phonics Activities', 'Multilingual Educational Paths'],
    futureDirection: 'Continuous evolution of family-friendly educational content, creative interactive challenges, and foundational learning milestones.',
    mockupType: 'game'
  },
  {
    id: 'df-stealth-vpn',
    title: 'DF Stealth VPN',
    subtitle: 'Fast Unblock & Encrypted WireGuard VPN',
    category: 'Mobile Applications',
    status: 'Available on Google Play',
    badge: 'Live on Google Play',
    platform: 'Android',
    developer: 'Digital Frontier',
    company: 'Digital Frontier',
    privacyPolicyUrl: '/privacy#df-stealth-vpn',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=pk.digitalfrontier.stealthvpn',
    overview: 'A lightweight, high-speed Android VPN powered by next-generation obfuscated WireGuard (ChaCha20-Poly1305) technology. Engineered for instant 1-tap encrypted access on restricted networks with strict no-logs privacy.',
    challenge: 'Users on restricted mobile data, campus Wi-Fi, or work networks frequently encounter blocked websites, throttled apps, and disrupted voice or video calls where standard VPN protocols fail or drain battery.',
    currentCapabilities: [
      'Obfuscated WireGuard (ChaCha20-Poly1305) tunnel designed to bypass restrictive DPI firewalls',
      '1-tap instant connection with no registration, email, or password required',
      'Per-app split-tunneling to route selected apps via VPN while keeping local apps direct',
      'Built-in Kill Switch (Auto-Freeze) protection to prevent accidental IP leaks on signal drops',
      'Strict no-logs privacy with free ad-supported sessions and VIP uncapped 1 Gbps access',
    ],
    technologiesUsed: ['Kotlin', 'Jetpack Compose', 'WireGuard SDK', 'Android VpnService', 'ChaCha20-Poly1305'],
    plannedTechnologies: ['Multi-Region 1 Gbps Nodes', 'Automated Lowest-Latency Routing', 'Cross-Platform Clients'],
    futureDirection: 'Expanding global high-speed server regions, smart latency-based routing, and next-generation stealth protocol resilience.',
    mockupType: 'vpn'
  },
  {
    id: 'star-vanguard',
    title: 'Star Vanguard',
    subtitle: 'Neon Arcade Space Shooter',
    category: 'Mobile Applications',
    status: 'Coming Soon on Google Play',
    badge: 'Arcade Game',
    platform: 'Android',
    developer: 'Aliyan Games',
    company: 'Digital Frontier',
    privacyPolicyUrl: '/privacy#star-vanguard',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=pk.digitalfrontier.starvanguard',
    overview: 'A fast-paced neon arcade space shooter developed by Aliyan Games and published by Digital Frontier, built for smooth one-finger mobile combat with 3 unique starfighters, Dreadnought boss battles, power-ups, and synthesized retro arcade SFX.',
    challenge: 'Mobile arcade shooters often overwhelm players with cluttered controls or intrusive mid-gameplay ads that ruin flow and precision dodging.',
    currentCapabilities: [
      '3 playable starfighters (Vanguard, Phantom with piercing bolts, Titan with heavy triple cannons)',
      '3 game modes: Classic Arcade (offline-playable), Boss Rush, and high-speed Hyper 1.5x',
      'Escalating enemy waves including homing Kamikazes, crystal Splitters, Tanks, and Dreadnought Bosses',
      'Power-up supply drops: Spread Shot, Rapid Fire, Energy Shields, rare Extra Lives, and Nova Bombs',
      'Player-friendly ad experience (menu-only banners, capped interstitials, and optional 1x Rewarded Revive)',
    ],
    technologiesUsed: ['Flutter', 'Dart', 'CustomPainter Canvas', 'Procedural WAV SFX', 'Google AdMob'],
    plannedTechnologies: ['Global Leaderboards', 'Additional Ship Hangar Skins', 'Seasonal Boss Events'],
    futureDirection: 'Expanding with new boss arenas, competitive seasonal leaderboards, and unlockable starfighter upgrades.',
    mockupType: 'arcade'
  }
];

export const solutionsData: SolutionItem[] = allSolutionsData.filter(
  (item) => Boolean(item.playStoreUrl)
);

const activeCategories = new Set<SolutionCategory>(
  solutionsData.map((item) => item.category)
);

export const solutionCategories: SolutionCategory[] = (
  [
    'Enterprise Systems',
    'Network & Security',
    'Business Management',
    'Automation',
    'Mobile Applications',
    'Educational Game',
  ] as SolutionCategory[]
).filter((cat) => activeCategories.has(cat));
