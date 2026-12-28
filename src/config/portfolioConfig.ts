export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'journey' | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  cameraPreset: {
    position: [number, number, number];
    lookAt: [number, number, number];
  };
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Data & Analytics' | 'Frontend & Web';
  summary: string;
  orbitRadius: number;
  color: string;
  tools: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  accentColor: string;
  previewTheme: 'analytics' | 'webgl' | 'pipeline' | 'dashboard';
}

export interface JourneyItem {
  id: string;
  category: 'Education' | 'Internship' | 'Certification' | 'Milestone';
  period: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
}

export interface SocialLink {
  id: 'email' | 'linkedin' | 'github' | 'resume';
  label: string;
  value: string;
  href: string;
}

export interface PortfolioConfig {
  identity: {
    name: string;
    greeting: string;
    role: string;
    heroRoleLine: string;
    tagline: string;
    location: string;
    experienceLevel: string;
    portfolioType: string;
    resumeUrl: string;
    availabilityNote: string;
  };
  navigation: NavItem[];
  hero: {
    primaryCta: string;
    secondaryCta: string;
    resumeCta: string;
    scrollHint: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    introduction: string;
    educationSummary: string;
    careerInterests: string;
    learningJourney: string;
    philosophy: string;
    focusPillars: Array<{ title: string; detail: string }>;
  };
  skills: {
    eyebrow: string;
    headline: string;
    description: string;
    items: SkillItem[];
  };
  projects: {
    eyebrow: string;
    headline: string;
    description: string;
    items: ProjectItem[];
  };
  journey: {
    eyebrow: string;
    headline: string;
    description: string;
    items: JourneyItem[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    description: string;
    emailAddress: string;
    socialLinks: SocialLink[];
  };
}

export const portfolioConfig: PortfolioConfig = {
  identity: {
    name: 'TANDRA MALLESWARA RAO',
    greeting: "Hi, I'm TANDRA MALLESWARA RAO.",
    role: 'ASPIRING SOFTWARE DEVELOPER',
    heroRoleLine: 'Backend & Full-Stack Software Engineer (Java, Spring Boot, Python).',
    tagline:
      'Backend Engineer building fast, reliable APIs and scalable systems that power great products.',
    location: 'Srikakulam, Andhra Pradesh',
    experienceLevel: 'Final-Year CS Undergraduate (8.7 CGPA)',
    portfolioType: 'Backend, Full-Stack & Data Systems Portfolio',
    resumeUrl: '/resume-placeholder.txt',
    availabilityNote: 'Open to Software Engineering & Backend Developer roles',
  },
  navigation: [
    {
      id: 'home',
      label: 'Home',
      cameraPreset: { position: [0, 5.2, 18.5], lookAt: [0, 2.2, -2] },
    },
    {
      id: 'about',
      label: 'About',
      cameraPreset: { position: [-9.5, 6.4, 13.5], lookAt: [-2.5, 2.4, -3] },
    },
    {
      id: 'skills',
      label: 'Skills',
      cameraPreset: { position: [9.5, 6.8, 12.2], lookAt: [2.5, 2.6, -4] },
    },
    {
      id: 'projects',
      label: 'Projects',
      cameraPreset: { position: [5.5, 8.2, 7.5], lookAt: [0, 2.5, -7] },
    },
    {
      id: 'journey',
      label: 'Journey',
      cameraPreset: { position: [-7.2, 7.4, 6.2], lookAt: [-1, 2.6, -8] },
    },
    {
      id: 'contact',
      label: 'Contact',
      cameraPreset: { position: [0, 9.6, 15.8], lookAt: [0, 2.8, -5] },
    },
  ],
  hero: {
    primaryCta: 'Explore My World',
    secondaryCta: 'View Projects',
    resumeCta: 'Download Resume',
    scrollHint: 'Drag or scroll to ride through my portfolio',
  },
  about: {
    eyebrow: 'About Me',
    headline: 'Engineering scalable backends, AI-powered apps, and clean data pipelines.',
    introduction:
      'I am a final-year Computer Science undergraduate (8.7 CGPA) at RGUKT Ongole with internship experience engineering data pipelines at Vodafone Idea Foundation (VOIS).',
    educationSummary:
      'Pursuing B.Tech in Computer Science and Engineering at Rajiv Gandhi University of Knowledge Technologies, Ongole (2023 – 2027).',
    careerInterests:
      'Backend Engineering, Distributed Systems, REST APIs, AI-integrated Full-Stack Development, and Data Engineering.',
    learningJourney:
      'Solved 1,000+ LeetCode problems (Top 11% globally) and built production-style applications with Java, Spring Boot, Python, React, MySQL, and PostgreSQL.',
    philosophy:
      'Write clean, modular code, optimize for reliability and speed, and turn complex problems into intuitive products.',
    focusPillars: [
      {
        title: 'Backend & APIs',
        detail: 'Designing scalable REST APIs and data pipelines with Java, Spring Boot, and Python.',
      },
      {
        title: 'AI-Powered Full-Stack',
        detail: 'Integrating Gemini AI with React, MySQL, and PostgreSQL for real-time user value.',
      },
      {
        title: 'Problem Solving',
        detail: '1,000+ LeetCode problems solved (Top 11% globally) & 11th in Namaste SQL Hackathon.',
      },
    ],
  },
  skills: {
    eyebrow: 'Skills & Technologies',
    headline: 'Core Languages, Frameworks & Tools',
    description:
      'Technologies I use to build fast APIs, full-stack web applications, and automated data pipelines.',
    items: [
      {
        id: 'java',
        name: 'Java',
        category: 'Programming',
        summary: 'Object-oriented backend development, REST services, and algorithmic problem solving.',
        orbitRadius: 4.2,
        color: '#a78bfa',
        tools: ['Spring Boot', 'REST APIs', 'OOP'],
      },
      {
        id: 'spring-boot',
        name: 'Spring Boot',
        category: 'Frontend & Web',
        summary: 'Scalable microservices, secure REST APIs, and database integration.',
        orbitRadius: 4.6,
        color: '#34d399',
        tools: ['Spring Web', 'JPA', 'REST'],
      },
      {
        id: 'python',
        name: 'Python',
        category: 'Programming',
        summary: 'Automated data pipelines, modular scripting, Flask, and Django backends.',
        orbitRadius: 4.8,
        color: '#818cf8',
        tools: ['Flask', 'Django', 'Automation'],
      },
      {
        id: 'cpp',
        name: 'C++',
        category: 'Programming',
        summary: 'Competitive programming, data structures, and high-performance algorithms.',
        orbitRadius: 5.0,
        color: '#c084fc',
        tools: ['STL', 'Algorithms', 'DSA'],
      },
      {
        id: 'sql',
        name: 'SQL',
        category: 'Data & Analytics',
        summary: 'Complex querying, data modeling, and query optimization across MySQL & PostgreSQL.',
        orbitRadius: 5.2,
        color: '#38bdf8',
        tools: ['MySQL', 'PostgreSQL', 'Optimization'],
      },
      {
        id: 'react',
        name: 'React',
        category: 'Frontend & Web',
        summary: 'Responsive, interactive user interfaces connected to real-time backend APIs.',
        orbitRadius: 5.4,
        color: '#60a5fa',
        tools: ['React.js', 'JavaScript', 'HTML/CSS'],
      },
      {
        id: 'docker',
        name: 'Docker & Git',
        category: 'Frontend & Web',
        summary: 'Containerized deployments and clean version-controlled workflows.',
        orbitRadius: 5.6,
        color: '#f472b6',
        tools: ['Docker', 'Git', 'CI/CD'],
      },
      {
        id: 'databases',
        name: 'MongoDB & Redis',
        category: 'Data & Analytics',
        summary: 'NoSQL document storage and high-speed in-memory caching.',
        orbitRadius: 5.8,
        color: '#fbbf24',
        tools: ['MongoDB', 'Redis', 'MySQL'],
      },
    ],
  },
  projects: {
    eyebrow: 'Projects Showcase',
    headline: 'Selected Engineering Projects',
    description:
      'Full-stack and AI-powered applications built with Java, Spring Boot, React, and relational databases.',
    items: [
      {
        id: 'fairsplit',
        title: 'FairSplit — AI Smart Pantry',
        subtitle: 'Java · Spring Boot · React.js · MySQL · Gemini AI',
        description:
          'Full-stack household food management platform tracking 100+ grocery items with <2s Gemini AI recipe recommendations, reducing food waste by up to 30%.',
        technologies: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Gemini AI'],
        features: [
          'Tracks 100+ grocery items and real-time expiration dates',
          'Gemini AI recipe recommendations in under 2 seconds',
          'Scalable Spring Boot REST APIs & responsive React UI',
        ],
        githubUrl: 'https://github.com/Mallesh-49/FairSplit',
        liveUrl: 'https://github.com/Mallesh-49/FairSplit',
        accentColor: '#8b5cf6',
        previewTheme: 'analytics',
      },
      {
        id: 'shelfsense-ai',
        title: 'ShelfSense AI — Expense Sharing',
        subtitle: 'Java · Spring Boot · React.js · PostgreSQL · Gemini AI',
        description:
          'Group expense-sharing platform with expense splitting, settlements, and a Gemini AI chatbot that cuts manual reconciliation time by 40%.',
        technologies: ['Java', 'Spring Boot', 'React.js', 'PostgreSQL', 'Gemini AI'],
        features: [
          'Group creation, expense splitting, balances, and settlements',
          'Gemini AI chatbot for spending insights and summaries',
          'Secure Spring Boot REST APIs with real-time updates',
        ],
        githubUrl: 'https://github.com/Mallesh-49/ShelfSense-AI',
        liveUrl: 'https://github.com/Mallesh-49/ShelfSense-AI',
        accentColor: '#38bdf8',
        previewTheme: 'dashboard',
      },
      {
        id: 'online-price-tracker',
        title: 'Online Price Tracker',
        subtitle: 'Java · MySQL · HTML · CSS · JavaScript',
        description:
          'Price comparison web app across e-commerce platforms featuring spelling-corrected search that reduced product lookup time by 35%.',
        technologies: ['Java', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
        features: [
          'Cross-platform product price tracking and comparison',
          'Product search with spelling correction (35% faster lookup)',
          'User authentication, wishlists, and MySQL persistence',
        ],
        githubUrl: 'https://github.com/Mallesh-49/Online-Price-Tracker',
        liveUrl: 'https://github.com/Mallesh-49/Online-Price-Tracker',
        accentColor: '#c084fc',
        previewTheme: 'pipeline',
      },
    ],
  },
  journey: {
    eyebrow: 'Journey & Milestones',
    headline: 'Experience, Education & Achievements',
    description:
      'My path through computer science, backend engineering internships, and competitive coding.',
    items: [
      {
        id: 'vois-internship',
        category: 'Internship',
        period: 'Sep 2025 – Oct 2025',
        title: 'Software Engineering Intern — Data & Backend Systems',
        organization: 'Vodafone Idea Foundation (VOIS)',
        description:
          'Engineered backend data pipelines and modular Python automation scripts for downstream analytics.',
        highlights: [
          'Cleaned, validated, and transformed raw datasets',
          'Automated repetitive analytical workflows with reusable Python scripts',
        ],
      },
      {
        id: 'rgukt-btech',
        category: 'Education',
        period: '2023 – 2027',
        title: 'B.Tech in Computer Science and Engineering',
        organization: 'Rajiv Gandhi University of Knowledge Technologies, Ongole',
        description: 'Final-year CS undergraduate maintaining an 8.7 / 10 CGPA.',
        highlights: ['CGPA: 8.7/10', 'Ongole, Andhra Pradesh'],
      },
      {
        id: 'leetcode-top11',
        category: 'Milestone',
        period: 'Competitive Coding',
        title: 'Top 11% Globally on LeetCode (1,000+ Problems)',
        organization: 'LeetCode Weekly Contest 508',
        description:
          'Achieved rank 1,264 out of 35,000+ participants in Weekly Contest 508.',
        highlights: ['1,000+ problems solved', 'Rank 1,264 / 35,000+'],
      },
      {
        id: 'namaste-sql',
        category: 'Milestone',
        period: '2025',
        title: '11th Rank — Namaste SQL Hackathon',
        organization: 'Namaste SQL',
        description:
          'Demonstrated analytical, data modeling, and query optimization skills with 100+ SQL problems solved.',
        highlights: ['11th Rank', '100+ SQL problems solved'],
      },
      {
        id: 'certs',
        category: 'Certification',
        period: 'Certifications',
        title: 'Spring Boot (Scaler) & Data Analysis Bootcamp (Krish Naik)',
        organization: 'Scaler & Krish Naik',
        description:
          'Hands-on training in Java/Spring Boot backend development, SQL business analytics, and dashboards.',
        highlights: ['Spring Boot Certification', 'Data Analysis Bootcamp'],
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    headline: "Let's Build Something Great",
    description:
      'Open to Software Engineering, Backend, and Full-Stack opportunities. Reach out via email or connect below.',
    emailAddress: 'tandramalleswararao49@gmail.com',
    socialLinks: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/malleswara-rao-tandra-511416331',
        href: 'https://linkedin.com/in/malleswara-rao-tandra-511416331',
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/Mallesh-49',
        href: 'https://github.com/Mallesh-49',
      },
    ],
  },
};
