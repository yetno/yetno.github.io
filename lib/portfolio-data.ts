export type SystemCategory =
  | 'dashboard'
  | 'automation'
  | 'creative'
  | 'linux-lab';

export interface SystemAttribute {
  label: string;
  value: string;
  tone: 'primary' | 'secondary';
}

export interface SystemArchitectureSpec {
  label: string;
  value: string;
  tone: 'default' | 'primary' | 'secondary';
}

export interface SystemProject {
  slug: string;
  title: string;
  category: SystemCategory;
  categoryLabel: string;
  status: string;
  summary: string;
  detailDescription: string;
  stackSummary: string;
  technologies: string[];
  actionLabel: string;
  detailBadgeLabel: string;
  detailHighlight: string;
  attributes: SystemAttribute[];
  primaryTabLabel: string;
  secondaryTabLabel: string;
  architectureTitle: string;
  architectureTag: string;
  architectureSpecs: SystemArchitectureSpec[];
  roadmapTitle: string;
  roadmapSteps: string[];
  scopeTitle: string;
  scopeBody: string;
  noteTitle: string;
  noteBody: string;
}

export const PROFILE = {
  displayName: 'Suyitno',
  preferredName: 'Yitno',
  headline: 'Warehouse Floor Control & Tech Enthusiast',
  shortBio:
    'I work on the warehouse floor coordinating inbound and outbound flow, WMS administration, inventory accuracy, and daily parcel operations. Outside the floor, I spend my time exploring Linux, programming, IT projects, and practical ways to simplify everyday workflows.',
  location: {
    region: 'Bojonegoro, Indonesia',
    country: 'Indonesia',
    publicDisplay: 'Bojonegoro, Indonesia',
  },
  nationality: 'Indonesia',
  education: {
    level: 'SMK (Vocational High School)',
    fieldOfStudy: 'Computer and Network Engineering (TKJ)',
    graduationYear: 2019,
  },
  positioning:
    'Grounded in hands-on warehouse operations, driven by curiosity for systems, Linux, and technology.',
};

export const PROFESSIONAL_SUMMARY = {
  industry: ['Logistics', 'Warehousing', 'E-commerce Fulfillment'],
  experienceHighlights: [
    'Hands-on warehouse operations and parcel sorting experience.',
    'Warehouse administration using a Warehouse Management System (WMS).',
    'Operational activity coordination in floor control areas.',
    'Experienced working with manifests, inventory records, barcode scanners, and label printers.',
  ],
  careerDirection: [
    'Warehouse Operations',
    'Floor Control',
    'Logistics Coordination',
    'Warehouse Systems and Process Improvement',
    'IT Support and Automation',
  ],
};

export const EXPERIENCE_TIMELINE = [
  {
    company: 'SPX Express',
    role: 'Floor Controller',
    period: 'October 1, 2026 – Present',
    status: 'current' as const,
    responsibilities: [
      'Serving in the Floor Controller role since October 1, 2026.',
    ],
    note: 'Detailed daily responsibilities, areas of ownership, KPIs, and achievements will be added once confirmed.',
    skillsUsed: ['Floor Control', 'Warehouse Operations', 'Operational Coordination'],
    tone: 'secondary' as const,
  },
  {
    company: 'SPX Express',
    role: 'Warehouse Administrator',
    period: 'October 2025 – September 2026',
    status: 'previous' as const,
    responsibilities: [
      'Managed and verified inbound and outbound manifests through the WMS.',
      'Conducted inventory checks and reconciled physical stock against the database.',
      'Coordinated with sorting operators and hub drivers on line-haul schedules.',
      'Operated barcode scanners, label printers, and PC terminals to support daily operations.',
      'Assisted with basic troubleshooting for operational hardware.',
    ],
    note: null,
    skillsUsed: [
      'Warehouse Management System (WMS)',
      'Data Entry and Verification',
      'Inventory Auditing',
      'Manifest Administration',
      'Operational Reporting',
      'Basic Hardware Troubleshooting',
    ],
    tone: 'primary' as const,
  },
  {
    company: 'SPX Express',
    role: 'Warehouse Operator / Daily Worker',
    period: 'May 2024 – October 2025',
    status: 'previous' as const,
    responsibilities: [
      'Executed day-to-day warehouse operations, including parcel sorting and scanning.',
      'Supported routing, loading, and unloading processes.',
      'Followed standard operational workflows to keep inbound and outbound operations running smoothly.',
    ],
    note: null,
    skillsUsed: [
      'Warehouse Operations',
      'Parcel Sorting',
      'Barcode Scanning',
      'Routing',
      'Loading and Unloading',
    ],
    tone: 'primary' as const,
  },
];

export const SKILLS = {
  logisticsAndWarehouse: [
    'Warehouse Operations',
    'Inbound and Outbound Processes',
    'Warehouse Management System (WMS)',
    'Manifest Processing',
    'Inventory Checking',
    'Inventory Data Reconciliation',
    'Parcel Sorting and Scanning',
    'Routing',
    'Loading and Unloading',
    'Operational Coordination',
    'Floor Control',
  ],
  technicalAndIt: [
    'Basic Computer Troubleshooting',
    'Barcode Scanner and Label Printer Operation',
    'PC Terminal Operation',
    'Basic Networking Knowledge (TKJ)',
  ],
  softwareAndTools: [
    'Linux',
    'Arch Linux',
    'Python',
    'VSCodium',
    'HTML',
    'CSS',
    'JavaScript',
    'Google Apps Script',
  ],
  levelNote:
    'The software and tools list reflects technologies studied, tested, or actively explored, kept separate from proven day-to-day warehouse operations skills.',
};

export const SYSTEM_PROJECTS: SystemProject[] = [
  {
    slug: 'corporate-communication-dashboard-2027',
    title: 'Corporate Communication Integrated Dashboard 2027',
    category: 'dashboard',
    categoryLabel: 'Dashboard / UI-UX',
    status: 'Concept and design exploration',
    summary:
      'Redesign exploration for a corporate communication dashboard focused on a cleaner, modern, flat, and professional UI.',
    detailDescription:
      'Concept and interface redesign exploration for a corporate communication dashboard aimed at delivering a cleaner, modern, flat, and easy-to-scan experience for operational and management users.',
    stackSummary: 'Web UI · Dashboard Design',
    technologies: ['Web UI', 'Dashboard Design'],
    actionLabel: 'View Details',
    detailBadgeLabel: 'Dashboard / UI-UX',
    detailHighlight: 'Concept & Design Exploration',
    attributes: [
      { label: 'Category', value: 'UI/UX', tone: 'primary' },
      { label: 'Status', value: 'Concept', tone: 'secondary' },
      { label: 'Focus', value: 'Flat & Clean', tone: 'primary' },
      { label: 'Target', value: '2027', tone: 'secondary' },
    ],
    primaryTabLabel: 'Concept Overview',
    secondaryTabLabel: 'Portfolio Notes',
    architectureTitle: 'Core Design Direction',
    architectureTag: 'Web UI · Dashboard Design',
    architectureSpecs: [
      { label: 'Visual Style', value: 'Flat & Modern', tone: 'default' },
      { label: 'Layout Density', value: 'Minimal Clutter', tone: 'primary' },
      { label: 'Current Stage', value: 'Exploration', tone: 'secondary' },
    ],
    roadmapTitle: 'Next Steps',
    roadmapSteps: [
      '1. Structure navigation and information hierarchy for corporate communication needs.',
      '2. Prototype primary dashboard screens with flat layouts and clear contrast.',
      '3. Add screenshots and a live demo link once implementation is complete.',
    ],
    scopeTitle: 'Exploration Goal',
    scopeBody:
      'Rethink the corporate communication dashboard experience so it feels calm, professional, and clear without unnecessary visual clutter.',
    noteTitle: 'Publication Status',
    noteBody:
      'Screenshots and a live demo link will be added once the project is built.',
  },
  {
    slug: 'google-apps-script-web-dashboard',
    title: 'Google Apps Script Web Dashboard',
    category: 'automation',
    categoryLabel: 'Web Development / Automation',
    status: 'Planning and learning',
    summary:
      'Hands-on exploration of building web dashboards with Google Apps Script, covering development flow, deployment, and debugging.',
    detailDescription:
      'Learning and planning project focused on building lightweight web dashboards with Google Apps Script, including development workflows, deployment, HTML/CSS/JS structure, and bug handling.',
    stackSummary: 'Apps Script · JS · HTML · CSS',
    technologies: ['Google Apps Script', 'JavaScript', 'HTML', 'CSS'],
    actionLabel: 'View Details',
    detailBadgeLabel: 'Web Development / Automation',
    detailHighlight: 'Planning & Learning',
    attributes: [
      { label: 'Platform', value: 'Apps Script', tone: 'primary' },
      { label: 'Status', value: 'Learning', tone: 'secondary' },
      { label: 'Languages', value: 'HTML/CSS/JS', tone: 'primary' },
      { label: 'Focus', value: 'Deployment', tone: 'secondary' },
    ],
    primaryTabLabel: 'Stack & Focus',
    secondaryTabLabel: 'Portfolio Notes',
    architectureTitle: 'Learning Components',
    architectureTag: 'Google Apps Script · JS',
    architectureSpecs: [
      { label: 'Lightweight Backend', value: 'Apps Script', tone: 'default' },
      { label: 'Interface', value: 'HTML/CSS/JS', tone: 'primary' },
      { label: 'Core Workflow', value: 'Debug & Deploy', tone: 'secondary' },
    ],
    roadmapTitle: 'Development Plan',
    roadmapSteps: [
      '1. Understand end-to-end development and web app deployment in Google Apps Script.',
      '2. Test reliable data retrieval, display formatting, and bug handling.',
      '3. Document completed features along with a demo or repository link.',
    ],
    scopeTitle: 'Learning Goal',
    scopeBody:
      'Build practical skill in creating lightweight web dashboards and simple workflow automations without managing complex external servers.',
    noteTitle: 'Publication Status',
    noteBody:
      'Completed features and a demo or repository link will be added as milestones are finished.',
  },
  {
    slug: 'kinetic-typography-lyric-video',
    title: 'Kinetic Typography Lyric Video',
    category: 'creative',
    categoryLabel: 'Creative Coding / Motion Design',
    status: 'Concept and implementation planning',
    summary:
      '2D lyric video concept featuring kinetic typography, UI animations, camera motion, and lyric synchronization using web technologies.',
    detailDescription:
      'Concept planning for a web-based 2D lyric video combining kinetic typography, animated UI elements, smooth camera movement, and audio-synced lyrics.',
    stackSummary: 'HTML · CSS · JavaScript',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    actionLabel: 'View Details',
    detailBadgeLabel: 'Creative Coding / Motion Design',
    detailHighlight: 'Concept & Planning',
    attributes: [
      { label: 'Format', value: '2D Web Video', tone: 'primary' },
      { label: 'Status', value: 'Planning', tone: 'secondary' },
      { label: 'Tech', value: 'Web Native', tone: 'primary' },
      { label: 'Focus', value: 'Typography', tone: 'secondary' },
    ],
    primaryTabLabel: 'Technical Plan',
    secondaryTabLabel: 'Portfolio Notes',
    architectureTitle: 'Visual & Motion Elements',
    architectureTag: 'HTML · CSS · JavaScript',
    architectureSpecs: [
      { label: 'Typography', value: 'Kinetic 2D', tone: 'default' },
      { label: 'Camera Motion', value: 'Timeline Sync', tone: 'primary' },
      { label: 'Core Stack', value: 'HTML/CSS/JS', tone: 'secondary' },
    ],
    roadmapTitle: 'Implementation Steps',
    roadmapSteps: [
      '1. Design text animation patterns, UI transitions, and camera pacing per song section.',
      '2. Test lyric-to-audio timing synchronization with JavaScript and CSS.',
      '3. Ensure all published audio uses properly licensed music.',
    ],
    scopeTitle: 'Experiment Goal',
    scopeBody:
      'Practice animation timing, web-based UI motion, and visual composition through creative coding.',
    noteTitle: 'Publication Status',
    noteBody:
      'Only licensed audio materials will be used when publishing publicly.',
  },
  {
    slug: 'linux-desktop-dev-environment',
    title: 'Linux Desktop and Development Environment',
    category: 'linux-lab',
    categoryLabel: 'Linux / Personal Lab',
    status: 'Hands-on experimentation',
    summary:
      'Hands-on experiments with Linux installation, desktop environments, development tools, Python environments, and application compatibility.',
    detailDescription:
      'Personal lab dedicated to installing and configuring Arch Linux, testing desktop environments and window managers, setting up Python environments, and troubleshooting app compatibility.',
    stackSummary: 'Arch Linux · Hyprland · Python · VSCodium',
    technologies: [
      'Arch Linux',
      'Hyprland',
      'LXQt',
      'KDE Plasma',
      'Python',
      'VSCodium',
    ],
    actionLabel: 'View Details',
    detailBadgeLabel: 'Linux / Personal Lab',
    detailHighlight: 'Hands-on Experimentation',
    attributes: [
      { label: 'Distro', value: 'Arch Linux', tone: 'primary' },
      { label: 'Status', value: 'Active Lab', tone: 'secondary' },
      { label: 'Editor', value: 'VSCodium', tone: 'primary' },
      { label: 'Environment', value: 'Python', tone: 'secondary' },
    ],
    primaryTabLabel: 'Lab Environment',
    secondaryTabLabel: 'Portfolio Notes',
    architectureTitle: 'Experiment Components',
    architectureTag: 'Arch · Hyprland · LXQt · KDE',
    architectureSpecs: [
      { label: 'Desktop / WM', value: 'Hyprland/LXQt/KDE', tone: 'default' },
      { label: 'Dev Stack', value: 'Python + VSCodium', tone: 'primary' },
      { label: 'Testing', value: 'Compatibility', tone: 'secondary' },
    ],
    roadmapTitle: 'Planned Documentation',
    roadmapSteps: [
      '1. Document desktop environment and window manager setups tested.',
      '2. Record practical troubleshooting notes and Python environment setup steps.',
      '3. Add sanitized screenshots without any personal information.',
    ],
    scopeTitle: 'Personal Lab Goal',
    scopeBody:
      'Strengthen practical Linux administration, troubleshooting fluency, and lightweight coding environment readiness on modest hardware.',
    noteTitle: 'Publication Status',
    noteBody:
      'Configuration notes, troubleshooting logs, and privacy-safe screenshots will be added progressively.',
  },
];

export const INTERESTS = [
  'Linux and open-source software',
  'Networking and system administration',
  'Python and web automation',
  'AI-assisted workflow automation',
  'Warehouse technology and logistics systems',
  'UI/UX and dashboard design',
  'Creative coding and motion graphics',
  'Football Manager and football tactics',
  'eFootball Mobile',
];

export const HARDWARE_AND_LAB = {
  device: 'Only Slow PC',
  cpu: 'Intel G6400',
  ram: '8 GB',
  storage: '256 GB SSD + 1 TB HDD',
  graphics: ['I DONT HAVE THIS ITEMS'],
  note: 'Current reference hardware specifications; update if the device changes.',
  labFocus: [
    'Linux desktop configuration',
    'Python development environment',
    'Basic troubleshooting',
    'Application compatibility testing',
  ],
};

export const LAB_HIGHLIGHTS = [
  {
    label: 'SPX Express Roles',
    value: '3 Roles',
    sublabel: 'Operator · Warehouse Admin · Floor Controller',
    tone: 'primary' as const,
  },
  {
    label: 'Projects & Learning',
    value: '4 Items',
    sublabel: 'Concepts, learning & personal lab',
    tone: 'secondary' as const,
  },
  {
    label: 'Education',
    value: 'TKJ 2019',
    sublabel: 'Computer & Network Engineering',
    tone: 'primary' as const,
  },
];

export const CONTACT_INFO = {
  email: 'personal.suyitno@gmail.com',
  github: 'https://github.com/yetno',
  githubHandle: 'github.com/yetno',
  instagram: 'https://www.instagram.com/suyit_/',
  instagramHandle: '@suyit_',
};
