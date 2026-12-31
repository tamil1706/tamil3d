export interface ProfileData {
  name: string
  fullName: string
  roles: string[]
  tagline: string
  location: string
  email: string
  phone: string
  phoneDisplay: string
  linkedin: string
  github: string
  existingPortfolio: string
  resumeUrl: string
  portraitImage: string
  /**
   * Drop a Google Flow or Runway exported video into:
   *   public/media/hero-portrait.mp4  (or .webm)
   * and set portraitVideoEnabled = true to activate looping video playback
   * with automatic poster fallback to portraitImage.
   */
  portraitVideoEnabled: boolean
  portraitVideoMp4: string
  portraitVideoWebm: string
  aboutLead: string
  aboutParagraphs: string[]
  specialties: string[]
  stats: {
    label: string
    value: number
    suffix: string
    detail: string
  }[]
  languages: string[]
  interests: string[]
  softSkills: string[]
}

export interface SkillItem {
  name: string
  category: SkillCategory
  level: number
  description: string
  color: string
  short: string
}

export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Programming'
  | 'Mobile'
  | 'Tools'
  | 'Deployment'
  | 'Interests'

export interface ProjectItem {
  id: string
  index: string
  title: string
  subtitle: string
  category: 'Web & eCommerce' | 'AI & Software' | 'IoT & Hardware' | 'Mobile & Tracking'
  description: string
  highlights: string[]
  tech: string[]
  image: string
  accent: string
  liveUrl?: string
  githubUrl?: string
  status: string
  isRealCapture?: boolean
}

export interface TimelineItem {
  id: string
  type: 'experience' | 'education' | 'achievement'
  period: string
  title: string
  organization: string
  location: string
  description: string
  points: string[]
  badge?: string
}

export interface CertificateItem {
  id: string
  title: string
  issuer: string
  date: string
  credentialId?: string
  image: string
  category: 'Internship' | 'Cybersecurity' | 'AI & Tools'
  summary: string
}

export const PROFILE: ProfileData = {
  name: 'MUTHU TAMILARASAN',
  fullName: 'Muthu Tamilarasan V',
  roles: ['Full Stack Developer', 'Creative Developer', 'AI Enthusiast'],
  tagline: 'Building Digital Experiences Through Code, Creativity & Innovation.',
  location: 'Muthiyahpuram, Thoothukudi, Tamil Nadu',
  email: 'tamilarasan380150@gmail.com',
  phone: '+918870380150',
  phoneDisplay: '+91 88703 80150',
  linkedin: 'https://www.linkedin.com/in/muthu-tamilarasan-v-1b2b46290/',
  github: 'https://github.com/tamil1706',
  existingPortfolio: 'https://muthu-tamilarasan.netlify.app/',
  resumeUrl: '/assets/Muthu-Tamilarasan-Resume.pdf',
  portraitImage: '/assets/muthu-portrait.jpg',
  portraitVideoEnabled: true,
  portraitVideoMp4: '/media/hero-portrait.mp4',
  portraitVideoWebm: '',
  aboutLead:
    'Computer Science Engineering graduate blending full-stack software engineering, creative front-end craft, and hardware-connected IoT systems.',
  aboutParagraphs: [
    'I hold a Bachelor of Engineering in Computer Science Engineering from Grace College of Engineering, Thoothukudi (affiliated to Anna University). Over approximately 8 months of combined internship, training, and freelance development experience, I have engineered and shipped responsive web platforms, API-driven backends, mobile apps, and real-world IoT systems.',
    'My work spans the complete product lifecycle — from crafting expressive UI/UX in Figma and React/Angular, to architecting REST APIs with Node.js, Express.js, PHP, and Laravel, modeling databases in MongoDB, MySQL, Firebase, and SQL Server, and deploying production builds across Vercel, Netlify, and Render.',
    'Beyond software, I love bridging physical hardware and the cloud — building biometric fingerprint attendance platforms, automated water-level monitoring dashboards, GSM relay controllers, and robotic prototypes with embedded microcontrollers.',
  ],
  specialties: [
    'Full Stack Web Development',
    'Frontend Development',
    'Backend API Integration',
    'Database Management',
    'UI Development',
    'Application Deployment',
    'IoT & Software Development',
  ],
  stats: [
    {
      label: 'Experience & Training',
      value: 8,
      suffix: '+ mo',
      detail: 'Internships, training & freelance delivery',
    },
    {
      label: 'Verified Certificates',
      value: 7,
      suffix: '',
      detail: 'EC-Council, Corizo, Postulate & more',
    },
    {
      label: 'Completed Internships',
      value: 3,
      suffix: '',
      detail: 'IoT & Robotics + Full Stack Web',
    },
    {
      label: 'Tech Stack Span',
      value: 30,
      suffix: '+',
      detail: 'Web, mobile, backend, cloud & IoT',
    },
  ],
  languages: ['Tamil', 'English'],
  interests: ['AI & Automation', 'IoT & Robotics', 'Cybersecurity', 'Singing', 'Drawing', 'Cooking'],
  softSkills: ['Problem Solving', 'Team Work', 'Time Management', 'Self Discipline'],
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
] as const

export const SKILL_CATEGORIES: { id: SkillCategory; color: string; tagline: string }[] = [
  { id: 'Frontend', color: '#38bdf8', tagline: 'Responsive interfaces, state & modern motion' },
  { id: 'Backend', color: '#818cf8', tagline: 'REST APIs, auth flows & server architecture' },
  { id: 'Database', color: '#22d3ee', tagline: 'Relational, document & real-time data stores' },
  { id: 'Programming', color: '#a78bfa', tagline: 'Core algorithms, scripting & systems logic' },
  { id: 'Mobile', color: '#34d399', tagline: 'Cross-platform mobile apps & field tools' },
  { id: 'Tools', color: '#60a5fa', tagline: 'Version control, API testing & design craft' },
  { id: 'Deployment', color: '#c084fc', tagline: 'CI/CD hosting & production web delivery' },
  { id: 'Interests', color: '#f472b6', tagline: 'Emerging fields guiding future builds' },
]

export const SKILLS: SkillItem[] = [
  // Frontend
  { name: 'HTML', category: 'Frontend', level: 98, short: 'HT', color: '#38bdf8', description: 'Semantic, accessible markup and SEO-friendly page structures.' },
  { name: 'CSS', category: 'Frontend', level: 94, short: 'CS', color: '#38bdf8', description: 'Modern layouts, glassmorphism, animations, and responsive systems.' },
  { name: 'JavaScript', category: 'Frontend', level: 90, short: 'JS', color: '#38bdf8', description: 'Interactive DOM logic, async APIs, and modular ES2024 codebases.' },
  { name: 'React', category: 'Frontend', level: 88, short: 'Re', color: '#38bdf8', description: 'Component-driven UIs, hooks, SPAs, and interactive 3D canvases.' },
  { name: 'Angular', category: 'Frontend', level: 82, short: 'Ng', color: '#38bdf8', description: 'Structured enterprise front-ends including API-driven chatbots.' },
  { name: 'TypeScript', category: 'Frontend', level: 84, short: 'TS', color: '#38bdf8', description: 'Type-safe frontend and full-stack application architecture.' },

  // Backend
  { name: 'Node.js', category: 'Backend', level: 86, short: 'No', color: '#818cf8', description: 'Scalable JavaScript runtime for REST APIs and real-time services.' },
  { name: 'Express.js', category: 'Backend', level: 85, short: 'Ex', color: '#818cf8', description: 'Middleware routing, JWT auth, and clean MERN backend APIs.' },
  { name: 'PHP', category: 'Backend', level: 82, short: 'PH', color: '#818cf8', description: 'Dynamic web portals, hardware telemetry backends, and dashboards.' },
  { name: 'Laravel', category: 'Backend', level: 78, short: 'Lv', color: '#818cf8', description: 'Structured MVC PHP applications with clean routing and Eloquent.' },

  // Database
  { name: 'MongoDB', category: 'Database', level: 88, short: 'MG', color: '#22d3ee', description: 'Flexible document storage for full-stack MERN applications.' },
  { name: 'MySQL', category: 'Database', level: 88, short: 'MY', color: '#22d3ee', description: 'Normalized relational schemas for ERP, attendance, and portals.' },
  { name: 'Firebase', category: 'Database', level: 85, short: 'FB', color: '#22d3ee', description: 'Real-time cloud sync, Authentication, and hosted app backends.' },
  { name: 'SQL Server', category: 'Database', level: 76, short: 'SQ', color: '#22d3ee', description: 'Structured enterprise queries, reporting, and relational integrity.' },

  // Programming
  { name: 'C', category: 'Programming', level: 80, short: 'C', color: '#a78bfa', description: 'Low-level logic, memory fundamentals, and embedded microcontroller code.' },
  { name: 'C++', category: 'Programming', level: 80, short: 'C+', color: '#a78bfa', description: 'Object-oriented programming and algorithmic problem solving.' },
  { name: 'Python', category: 'Programming', level: 78, short: 'Py', color: '#a78bfa', description: 'Scripting, data processing, and AI/automation exploration.' },

  // Mobile
  { name: 'React Native', category: 'Mobile', level: 82, short: 'RN', color: '#34d399', description: 'Shared React architecture for native iOS and Android experiences.' },
  { name: 'Flutter', category: 'Mobile', level: 84, short: 'Fl', color: '#34d399', description: 'Cross-platform mobile apps including the live college bus tracker.' },
  { name: 'Ionic Angular', category: 'Mobile', level: 76, short: 'Io', color: '#34d399', description: 'Hybrid mobile apps built on Angular and web UI standards.' },

  // Tools
  { name: 'Git', category: 'Tools', level: 92, short: 'Gi', color: '#60a5fa', description: 'Branching workflows, version tracking, and collaborative releases.' },
  { name: 'GitHub', category: 'Tools', level: 92, short: 'GH', color: '#60a5fa', description: 'Repository hosting, project organization, and Pages deployment.' },
  { name: 'Postman', category: 'Tools', level: 88, short: 'Pm', color: '#60a5fa', description: 'API testing, collections, auth header checks, and debugging.' },
  { name: 'VS Code', category: 'Tools', level: 95, short: 'VS', color: '#60a5fa', description: 'Primary development environment for web, API, and TypeScript builds.' },
  { name: 'Figma', category: 'Tools', level: 88, short: 'Fg', color: '#60a5fa', description: 'Wireframing, UI systems, prototyping, and responsive handoff.' },

  // Deployment
  { name: 'Vercel', category: 'Deployment', level: 90, short: 'Vc', color: '#c084fc', description: 'Edge-deployed React/Next.js builds with instant preview pipelines.' },
  { name: 'Netlify', category: 'Deployment', level: 92, short: 'Nl', color: '#c084fc', description: 'Static & SPA production hosting with custom domains and forms.' },
  { name: 'Render', category: 'Deployment', level: 82, short: 'Rd', color: '#c084fc', description: 'Managed backend services and live full-stack API deployments.' },

  // Interests
  { name: 'AI', category: 'Interests', level: 84, short: 'AI', color: '#f472b6', description: 'Applied AI workflows, document extraction, and smart answer mapping.' },
  { name: 'IoT', category: 'Interests', level: 90, short: 'IoT', color: '#f472b6', description: 'ThingSpeak, Blynk, ESP8266/Arduino sensors, and live cloud dashboards.' },
  { name: 'Robotics', category: 'Interests', level: 82, short: 'Rb', color: '#f472b6', description: 'Motor drivers, autonomous chassis prototyping, and hardware control.' },
  { name: 'Cybersecurity', category: 'Interests', level: 80, short: 'Cy', color: '#f472b6', description: 'EC-Council EHE & DFE foundations in ethical hacking and forensics.' },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'malars-bakers',
    index: '01',
    title: "Malar's Bakers eCommerce",
    subtitle: 'Full-Stack Bakery Storefront & Ordering Platform',
    category: 'Web & eCommerce',
    description:
      'Production eCommerce website crafted for a local artisan bakery, delivering smooth product browsing, responsive ordering flows, and a warm, conversion-focused storefront experience.',
    highlights: [
      'Responsive storefront designed for desktop and mobile shoppers',
      'Clean catalog presentation with fast page loads and intuitive navigation',
      'Production client deployment serving real customer orders',
    ],
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'REST API', 'Deployment'],
    image: '/assets/projects/malars-bakers-preview.jpg',
    accent: '#38bdf8',
    liveUrl: 'https://malarsbakers.com',
    status: 'Live Client Site',
  },
  {
    id: 'bolt-and-brook',
    index: '02',
    title: 'Bolt & Brook eCommerce',
    subtitle: 'Modern Apparel & Lifestyle Online Store',
    category: 'Web & eCommerce',
    description:
      'Contemporary eCommerce experience for Bolt & Brook combining sleek brand aesthetics, structured product showcases, and frictionless browsing across screen sizes.',
    highlights: [
      'Brand-first visual hierarchy built for apparel discovery',
      'Optimized mobile-first shopping experience and clean checkout flow',
      'Live production web presence with fast asset delivery',
    ],
    tech: ['React', 'TypeScript', 'CSS', 'Web Design', 'Deployment'],
    image: '/assets/projects/bolt-brook-preview.jpg',
    accent: '#818cf8',
    liveUrl: 'https://boltandbrook.com',
    status: 'Live Client Site',
  },
  {
    id: 'veda-ai',
    index: '03',
    title: 'VedaAI — Assessment Extraction & Answer Mapping',
    subtitle: 'AI-Powered Question & Answer Mapper',
    category: 'AI & Software',
    description:
      'Intelligent Next.js & TypeScript web application built to extract structured assessment questions and map accurate answers automatically, streamlining academic evaluation workflows.',
    highlights: [
      'Built with Next.js & TypeScript and deployed live on Vercel',
      'Automates question extraction and structured answer mapping',
      'Public source repository available on GitHub for review',
    ],
    tech: ['Next.js', 'TypeScript', 'AI Workflows', 'Tailwind CSS', 'Vercel'],
    image: '/assets/projects/veda-ai-preview.jpg',
    accent: '#a855f7',
    liveUrl: 'https://veda-eosin.vercel.app',
    githubUrl: 'https://github.com/tamil1706/veda',
    status: 'Live + Open Source',
  },
  {
    id: 'erp-web-app',
    index: '04',
    title: 'ERP Web Application',
    subtitle: 'Modular Resource & Operations Management Portal',
    category: 'AI & Software',
    description:
      'Full-stack web-based ERP platform designed to centralize organizational data, streamline administrative workflows, and deliver structured dashboards backed by relational databases.',
    highlights: [
      'Role-based web portal architecture with structured data modules',
      'Backend API integration and relational database management',
      'Responsive dashboard interface tailored for daily operational use',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MySQL', 'REST API'],
    image: '/assets/projects/erp-preview.jpg',
    accent: '#06b6d4',
    status: 'Featured Software Build',
  },
  {
    id: 'smart-online-test',
    index: '05',
    title: 'Smart Online Test System',
    subtitle: 'Interactive Digital Assessment Platform',
    category: 'AI & Software',
    description:
      'Browser-based examination and online test platform enabling structured timed assessments, clean question navigation, and streamlined scoring workflows.',
    highlights: [
      'Clean distraction-free testing UI for students and instructors',
      'Timed assessment state handling and instant submission flows',
      'Built on full-stack web architecture with database persistence',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'CSS'],
    image: '/assets/projects/smart-exam-preview.jpg',
    accent: '#6366f1',
    status: 'Featured Software Build',
  },
  {
    id: 'biometric-attendance',
    index: '06',
    title: 'IoT Biometric Attendance System',
    subtitle: 'Hardware Fingerprint Sensor + Web Admin Portal',
    category: 'IoT & Hardware',
    description:
      'End-to-end attendance automation system pairing a custom PCB (ESP8266 NodeMCU, 16x2 LCD, and optical fingerprint sensor) with a PHP, HTML, and CSS web dashboard for Grace College.',
    highlights: [
      'Real hardware prototype integrating optical fingerprint sensor & LCD',
      'Wireless microcontroller telemetry synced to a PHP web portal',
      'Replaces manual attendance registers with verified biometric logs',
    ],
    tech: ['ESP8266', 'Fingerprint Sensor', 'PHP', 'MySQL', 'HTML/CSS'],
    image: '/assets/projects/biometric-attendance.jpg',
    accent: '#22d3ee',
    status: 'Deployed Campus Prototype',
    isRealCapture: true,
  },
  {
    id: 'bus-tracking',
    index: '07',
    title: 'College Bus Tracker & Live Dashboard',
    subtitle: 'Flutter Mobile App + Web Telemetry Dashboard',
    category: 'Mobile & Tracking',
    description:
      'Real-time transit tracking suite built for Grace College of Engineering — featuring the Grace Bus Flutter mobile app for students and a live web dashboard monitoring active/stopped buses and speed.',
    highlights: [
      'Cross-platform Flutter student mobile app with dedicated login flow',
      'Live web dashboard reporting total, running, and stopped buses',
      'Displays latest GPS timestamps, speed (km/h), and Thoothukudi route location',
    ],
    tech: ['Flutter', 'Dart', 'Web Dashboard', 'Firebase', 'GPS Telemetry'],
    image: '/assets/projects/bus-tracker-dashboard.jpg',
    accent: '#38bdf8',
    status: 'Campus Tracking Suite',
    isRealCapture: true,
  },
  {
    id: 'water-management',
    index: '08',
    title: 'Smart Water Level Management System',
    subtitle: 'Wemos D1 Mini PCB + Real-Time Monitoring UI',
    category: 'IoT & Hardware',
    description:
      'IoT water monitoring solution combining a custom Wemos D1 mini PCB sensor module with a PHP/HTML/CSS web dashboard visualizing main sump and overhead tank levels in real time.',
    highlights: [
      'Custom-etched Wemos D1 mini sensor module with status LEDs',
      'Live tank visualization UI for campus main sump and overhead tanks',
      'Timestamped readings for efficient water resource management',
    ],
    tech: ['Wemos D1 Mini', 'Microcontroller', 'PHP', 'HTML/CSS', 'IoT'],
    image: '/assets/projects/water-management-ui.jpg',
    accent: '#06b6d4',
    status: 'Hardware + Web System',
    isRealCapture: true,
  },
  {
    id: 'youtube-clone',
    index: '09',
    title: 'YouTube Clone (MERN Stack)',
    subtitle: 'Full-Stack Video Streaming Web Application',
    category: 'Web & eCommerce',
    description:
      'Full-stack video streaming application replicating core YouTube experiences — built with MongoDB, Express.js, React.js, and Node.js and deployed live on Netlify.',
    highlights: [
      'Complete MERN stack architecture with responsive dark UI',
      'Core video browsing, viewing, and interactive interface flows',
      'Live public demo hosted on Netlify with GitHub source',
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Netlify'],
    image: '/assets/projects/youtube-clone-preview.jpg',
    accent: '#f472b6',
    liveUrl: 'https://youtube-clone1706.netlify.app/',
    githubUrl: 'https://github.com/tamil1706/youtube',
    status: 'Live + Open Source',
  },
  {
    id: 'aros-creative',
    index: '10',
    title: 'AROS Creative Agency Platform',
    subtitle: 'Interactive TypeScript Agency Showcase',
    category: 'Web & eCommerce',
    description:
      'Modern creative agency showcase website built with TypeScript and deployed on Vercel, exploring crisp visual storytelling, modern typography, and responsive studio layouts.',
    highlights: [
      'TypeScript-powered frontend deployed live on Vercel',
      'Minimalist creative agency visual direction',
      'Open source repository published on GitHub',
    ],
    tech: ['TypeScript', 'React', 'Vite', 'Vercel'],
    image: '/assets/projects/aros-preview.svg',
    accent: '#a78bfa',
    liveUrl: 'https://aros-nu.vercel.app',
    githubUrl: 'https://github.com/tamil1706/AROS',
    status: 'Live + Open Source',
  },
  {
    id: 'exam-seating',
    index: '11',
    title: 'Exam Seating Arrangement Software',
    subtitle: 'Automated Hall Allocation System (Grace College)',
    category: 'AI & Software',
    description:
      'VB.NET desktop & web-assisted seating automation utility developed for Grace College of Engineering to automate hall plan allocation across 25-seat and 30-seat exam halls.',
    highlights: [
      'Eliminates manual hall-plan preparation errors for exam cells',
      'Supports configurable exam date, session (FN/AN), and hall sizes',
      'Built specifically for Grace College of Engineering workflows',
    ],
    tech: ['VB.NET', 'Desktop App', 'Web Utility', 'Automation'],
    image: '/assets/projects/exam-seating.jpg',
    accent: '#38bdf8',
    status: 'Institutional Tool',
    isRealCapture: true,
  },
  {
    id: 'iot-robotics-suite',
    index: '12',
    title: 'Custom IoT PCBs & 4WD Robotics Car',
    subtitle: 'Embedded Systems, GSM Relay Control & Motor Drive',
    category: 'IoT & Hardware',
    description:
      'Hands-on hardware engineering collection spanning a SIM800L GSM relay controller PCB, an All-in-One Arduino Nano sensor development board, and a Bluetooth-controlled 4WD robotic car prototype.',
    highlights: [
      'Custom SIM800L GSM + ATmega328P dual-relay control PCB',
      'All-in-One Arduino Nano + LCD + relay lab development board',
      '4WD robotic chassis powered by Li-ion pack, BMS & L298N driver',
    ],
    tech: ['Arduino IDE', 'Embedded C', 'SIM800L GSM', 'L298N', 'PCB Design'],
    image: '/assets/projects/robotics-car.jpg',
    accent: '#34d399',
    status: 'Hardware Lab Series',
    isRealCapture: true,
  },
]

export const TIMELINE: TimelineItem[] = [
  {
    id: 'freelance-dev',
    type: 'experience',
    period: '2024 – Present',
    title: 'Freelance Full Stack Developer',
    organization: 'Independent Client Delivery',
    location: 'Thoothukudi / Remote',
    badge: 'Active',
    description:
      'Designing, developing, and deploying full-stack web applications and eCommerce storefronts for real businesses and custom project needs.',
    points: [
      "Delivered production client storefronts including Malar's Bakers and Bolt & Brook.",
      'Built AI-assisted assessment extraction tooling (VedaAI) and creative web platforms.',
      'Handled end-to-end UI design, backend API integration, database setup, and cloud deployment.',
    ],
  },
  {
    id: 'null-class',
    type: 'experience',
    period: 'Nov 2024 – Dec 2024',
    title: 'Intern — Full Stack Development',
    organization: 'Null Class',
    location: 'Remote',
    description:
      'Completed hands-on full-stack web development training and internship focused on MERN stack architecture.',
    points: [
      'Built web applications using MongoDB, Express.js, React.js, and Node.js.',
      'Collaborated on scalable full-stack features including the live YouTube Clone deployment.',
    ],
  },
  {
    id: 'postulate',
    type: 'experience',
    period: 'Jul 2024 – Aug 2024',
    title: 'Intern — Full Stack Web Development',
    organization: 'Postulate Info Tech Private Limited',
    location: 'Offline',
    badge: 'Certified',
    description:
      'Contributed to live full-stack web projects and client deliverables during an in-person internship (C.No: 1622).',
    points: [
      'Developed a chatbot interface using Angular and integrated backend REST APIs.',
      'Collaborated with engineering mentors on real-world web delivery workflows.',
    ],
  },
  {
    id: 'corizo',
    type: 'experience',
    period: 'May 2024 – Jun 2024',
    title: 'Intern — IoT & Robotics',
    organization: 'Corizo',
    location: 'Online',
    badge: 'Certified',
    description:
      'Completed focused internship training covering IoT architectures, robotics control, and embedded automation (Wipro DICE ID: CRZS5956).',
    points: [
      'Worked on sensor integration, device communication protocols, and automation concepts.',
      'Applied IoT learnings across campus hardware prototypes and real-time dashboards.',
    ],
  },
  {
    id: 'paper-prize',
    type: 'achievement',
    period: 'Oct 2023',
    title: '1st Prize — Paper Presentation',
    organization: 'Technical Paper Presentation Competition',
    location: 'Tamil Nadu',
    badge: '1st Prize',
    description:
      'Awarded first prize for presenting technical research and engineering concepts with clarity and innovation on October 18, 2023.',
    points: ['Recognized for technical presentation structure, clarity, and practical engineering insight.'],
  },
  {
    id: 'be-cse',
    type: 'education',
    period: '2021 – 2025',
    title: 'B.E. in Computer Science Engineering',
    organization: 'Grace College of Engineering',
    location: 'Thoothukudi — Affiliated to Anna University',
    badge: 'Graduated',
    description:
      'Built strong foundations in programming (C, C++, Python), full-stack web engineering, database systems, IoT, and real-world campus software projects.',
    points: [
      'Delivered campus projects including Biometric Attendance, Water Level Management, Bus Tracker & Exam Seating software.',
      'Active across software engineering, embedded IoT prototyping, and cybersecurity certifications.',
    ],
  },
  {
    id: 'hsc',
    type: 'education',
    period: '2020 – 2021',
    title: 'Higher Secondary Certificate (HSC)',
    organization: 'Geetha Matric Higher Secondary School',
    location: 'Thoothukudi',
    description: 'Completed higher secondary education with strong academic standing (84%).',
    points: ['Developed early interest in computing, mathematics, and problem solving.'],
  },
  {
    id: 'sslc',
    type: 'education',
    period: '2018 – 2019',
    title: 'Secondary School Leaving Certificate (SSLC)',
    organization: 'Geetha Matric Higher Secondary School',
    location: 'Thoothukudi',
    description: 'Completed secondary schooling with 80% score.',
    points: ['Built foundational discipline across science and mathematics.'],
  },
]

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'postulate-cert',
    title: 'Full Stack Web Development Internship',
    issuer: 'Postulate Info Tech Pvt. Ltd.',
    date: '06 August 2024',
    credentialId: 'C.No: 1622',
    image: '/assets/certificates/postulate-fullstack.png',
    category: 'Internship',
    summary: 'Completed offline internship (08 July – 06 August 2024) in Full Stack Web Development.',
  },
  {
    id: 'corizo-cert',
    title: 'IoT & Robotics Internship',
    issuer: 'Corizo',
    date: '05 June 2024',
    credentialId: 'Wipro DICE ID: CRZS5956',
    image: '/assets/certificates/corizo-iot-robotics.jpg',
    category: 'Internship',
    summary: 'Successfully completed internship in IoT & Robotics (05 May – 05 June 2024).',
  },
  {
    id: 'ec-dfe',
    title: 'Digital Forensics Essentials (DFE)',
    issuer: 'EC-Council',
    date: '02 June 2024',
    credentialId: 'Cert #332637',
    image: '/assets/certificates/ec-council-dfe.jpg',
    category: 'Cybersecurity',
    summary: 'Certificate of Achievement for completing EC-Council Digital Forensics Essentials.',
  },
  {
    id: 'ec-ehe',
    title: 'Ethical Hacking Essentials (EHE)',
    issuer: 'EC-Council',
    date: '22 February 2024',
    credentialId: 'Cert #298785',
    image: '/assets/certificates/ec-council-ehe.jpg',
    category: 'Cybersecurity',
    summary: 'Certificate of Achievement for completing EC-Council Ethical Hacking Essentials.',
  },
  {
    id: 'tmf-cyber',
    title: 'Cybersecurity Online Skilling Course',
    issuer: 'Tech Mahindra Foundation (Skill India Digital Hub)',
    date: '01 July 2024',
    credentialId: '10 Hours Verified',
    image: '/assets/certificates/tech-mahindra-cybersecurity.jpg',
    category: 'Cybersecurity',
    summary: 'Completed the 10-hour Cybersecurity online skilling program via Skill India Digital Hub.',
  },
  {
    id: 'nikistian-eh',
    title: 'Ethical Hacking Masterclass',
    issuer: 'Nikistian Media Pvt. Ltd.',
    date: '25 June 2024',
    credentialId: 'NMPL13279',
    image: '/assets/certificates/nikistian-ethical-hacking.jpg',
    category: 'Cybersecurity',
    summary: 'ISO 9001:2015 certified workshop covering foundational ethical hacking techniques.',
  },
  {
    id: 'skillnation-copilot',
    title: 'Microsoft Copilot Live Masterclass',
    issuer: 'Skill Nation',
    date: '03 July 2024',
    image: '/assets/certificates/skillnation-copilot.jpg',
    category: 'AI & Tools',
    summary: 'Completed live AI productivity masterclass led by Hardik Raja on Microsoft Copilot.',
  },
]

export const EXTRA_PROJECT_IMAGES = [
  { label: 'Grace Bus Flutter App UI', src: '/assets/projects/grace-bus-app.jpg' },
  { label: 'Wemos D1 Water Level PCB', src: '/assets/projects/water-level-pcb.jpg' },
  { label: 'SIM800L GSM Relay PCB', src: '/assets/projects/gsm-relay-pcb.jpg' },
  { label: 'All-in-One Arduino Dev Board', src: '/assets/projects/iot-dev-board.jpg' },
]
