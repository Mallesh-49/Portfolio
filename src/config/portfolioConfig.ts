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
    availabilityNote: string;
    resumeUrl: string;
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
    focusPillars: Array<{
      title: string;
      detail: string;
    }>;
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

/**
 * Centralized Portfolio Configuration
 * Replace any placeholder identity, skills, projects, timeline entries,
 * or links here without modifying the 3D world or UI components.
 */
export const portfolioConfig: PortfolioConfig = {
  identity: {
    name: 'TANDRA MALLESWARA RAO',
    greeting: "Hi, I'm TANDRA MALLESWARA RAO.",
    role: 'ASPIRING SOFTWARE DEVELOPER',
    heroRoleLine: 'ASPIRING SOFTWARE DEVELOPER.',
    tagline: 'Backend Engineer building fast, reliable APIs and scalable systems that power great products.',
    location: 'Srikakulam, Andhra Pradesh',
    experienceLevel: 'Student / Early Career',
    portfolioType: 'Personal Developer & Software Engineer Portfolio',
    availabilityNote: 'Placeholder Identity — Ready for Personalization',
    resumeUrl: '/resume-placeholder.txt',
  },
  navigation: [
    {
      id: 'home',
      label: 'Home',
      cameraPreset: {
        position: [0, 5.2, 18.5],
        lookAt: [0, 2.2, -4],
      },
    },
    {
      id: 'about',
      label: 'About',
      cameraPreset: {
        position: [-7.5, 4.4, 11.5],
        lookAt: [1.5, 2.0, -2.5],
      },
    },
    {
      id: 'skills',
      label: 'Skills',
      cameraPreset: {
        position: [7.8, 5.6, 10.2],
        lookAt: [-1.0, 2.8, -3.0],
      },
    },
    {
      id: 'projects',
      label: 'Projects',
      cameraPreset: {
        position: [-3.5, 6.8, 6.5],
        lookAt: [0.5, 2.4, -7.5],
      },
    },
    {
      id: 'journey',
      label: 'Journey',
      cameraPreset: {
        position: [5.5, 7.6, 3.8],
        lookAt: [-2.0, 2.0, -9.0],
      },
    },
    {
      id: 'contact',
      label: 'Contact',
      cameraPreset: {
        position: [0, 9.2, 1.5],
        lookAt: [0, 3.6, -14.0],
      },
    },
  ],
  hero: {
    primaryCta: 'Explore My World',
    secondaryCta: 'View My Projects',
    resumeCta: 'Download Resume',
    scrollHint: 'Scroll or move pointer to explore the 3D horizon',
  },
  about: {
    eyebrow: '01 / ABOUT ME',
    headline: 'Bridging structured problem-solving with expressive digital worlds.',
    introduction:
      'I am Alex Morgan, a student and early-career technologist based in India exploring the intersection of software engineering, data analysis, and interactive 3D web experiences.',
    educationSummary:
      'Placeholder Academic Profile: Currently pursuing undergraduate studies in Computer Science & Engineering, building strong foundations in algorithms, databases, and statistical reasoning.',
    careerInterests:
      'Drawn to roles where analytical thinking meets visual craft — from software development and full-stack engineering to business intelligence and interactive data storytelling.',
    learningJourney:
      'My learning path began with core programming in C++, Java, and Python, expanded into relational databases and BI tools like SQL, Power BI, Tableau, and Excel, and now extends into React and WebGL.',
    philosophy:
      'Good software should feel effortless to navigate, communicate complex ideas clearly, and turn curiosity into something people genuinely enjoy experiencing.',
    focusPillars: [
      {
        title: 'Engineering Foundations',
        detail: 'Clean code, modular architecture, and algorithmic problem solving across Python, C++, and Java.',
      },
      {
        title: 'Analytical Thinking',
        detail: 'Transforming raw datasets into structured queries, dashboards, and clear visual narratives.',
      },
      {
        title: 'Creative Web Craft',
        detail: 'Combining React, TypeScript, and Three.js to craft atmospheric, responsive interfaces.',
      },
    ],
  },
  skills: {
    eyebrow: '02 / SKILLS & TECHNOLOGIES',
    headline: 'An interactive constellation of engineering and analytics tools.',
    description:
      'Select any node in the skill matrix to inspect how each technology supports software building, data modeling, or visual storytelling.',
    items: [
      {
        id: 'python',
        name: 'Python',
        category: 'Programming',
        summary: 'Scripting, data wrangling, automation workflows, and exploratory analysis.',
        orbitRadius: 1,
        color: '#8b5cf6',
        tools: ['Data Cleaning', 'Automation Scripts', 'Analytical Notebooks'],
      },
      {
        id: 'cpp',
        name: 'C++',
        category: 'Programming',
        summary: 'Core data structures, algorithms, memory awareness, and problem solving.',
        orbitRadius: 2,
        color: '#6366f1',
        tools: ['DSA', 'Object-Oriented Design', 'Performance Logic'],
      },
      {
        id: 'sql',
        name: 'SQL',
        category: 'Data & Analytics',
        summary: 'Relational querying, joins, aggregations, CTEs, and structured schema design.',
        orbitRadius: 3,
        color: '#38bdf8',
        tools: ['Joins & Window Functions', 'Schema Design', 'Query Optimization'],
      },
      {
        id: 'power-bi',
        name: 'Power BI',
        category: 'Data & Analytics',
        summary: 'Interactive KPI dashboards, data modeling, and executive-ready reporting views.',
        orbitRadius: 4,
        color: '#a855f7',
        tools: ['DAX Measures', 'Interactive Slicers', 'Report Modeling'],
      },
      {
        id: 'tableau',
        name: 'Tableau',
        category: 'Data & Analytics',
        summary: 'Visual exploration, storyboards, and multi-dimensional trend comparisons.',
        orbitRadius: 5,
        color: '#818cf8',
        tools: ['Calculated Fields', 'Visual Storyboards', 'Trend Analysis'],
      },
      {
        id: 'excel',
        name: 'Excel',
        category: 'Data & Analytics',
        summary: 'Structured spreadsheet modeling, pivot tables, lookups, and rapid validation.',
        orbitRadius: 6,
        color: '#22d3ee',
        tools: ['Pivot Tables', 'Lookup Formulas', 'Data Validation'],
      },
      {
        id: 'react',
        name: 'React',
        category: 'Frontend & Web',
        summary: 'Component-driven interfaces, state orchestration, and interactive web applications.',
        orbitRadius: 7,
        color: '#c084fc',
        tools: ['TypeScript', 'Hooks & State', 'Responsive UI'],
      },
      {
        id: 'java',
        name: 'Java',
        category: 'Programming',
        summary: 'Object-oriented systems, modular backend logic, and typed application structure.',
        orbitRadius: 8,
        color: '#7c3aed',
        tools: ['OOP Architecture', 'Collections', 'Structured APIs'],
      },
      {
        id: 'data-viz',
        name: 'Data Visualization',
        category: 'Data & Analytics',
        summary: 'Turning multi-variable datasets into legible charts, spatial metaphors, and insights.',
        orbitRadius: 9,
        color: '#60a5fa',
        tools: ['Visual Hierarchy', 'Chart Selection', 'Insight Framing'],
      },
    ],
  },
  projects: {
    eyebrow: '03 / PROJECTS SHOWCASE',
    headline: 'Placeholder concepts awaiting your real builds and case studies.',
    description:
      'Each slot below demonstrates the interactive showcase layout with placeholder entries that can be swapped directly inside the central config.',
    items: [
      {
        id: 'project-placeholder-1',
        title: 'Placeholder Project 01 — Interactive Analytics Workspace',
        subtitle: 'Data Visualization & BI Concept',
        description:
          'A placeholder showcase entry illustrating how a data-driven dashboard project with filtering, metric breakdowns, and visual storytelling will appear here.',
        technologies: ['Python', 'SQL', 'Power BI', 'Excel'],
        features: [
          'Centralized KPI summary and multi-filter exploration layout',
          'Structured data cleaning pipeline before visual aggregation',
          'Clean executive narrative connecting raw tables to insights',
        ],
        githubUrl: 'https://github.com/placeholder-alex-morgan',
        liveUrl: '#projects',
        accentColor: '#8b5cf6',
        previewTheme: 'analytics',
      },
      {
        id: 'project-placeholder-2',
        title: 'Placeholder Project 02 — Atmospheric 3D Web Explorer',
        subtitle: 'Creative Frontend & WebGL Concept',
        description:
          'A placeholder project demonstrating an interactive React and Three.js spatial interface with smooth camera transitions and responsive UI overlays.',
        technologies: ['React', 'TypeScript', 'Three.js', 'GSAP'],
        features: [
          'Scroll-synchronized 3D camera waypoints and subtle parallax',
          'Modular scene architecture separated from presentation UI',
          'Graceful fallback and performance tuning for mobile screens',
        ],
        githubUrl: 'https://github.com/placeholder-alex-morgan',
        liveUrl: '#projects',
        accentColor: '#38bdf8',
        previewTheme: 'webgl',
      },
      {
        id: 'project-placeholder-3',
        title: 'Placeholder Project 03 — Relational Query & Reporting Hub',
        subtitle: 'Software & Database Concept',
        description:
          'A placeholder engineering project highlighting structured backend data modeling paired with clear reporting views in Tableau and SQL.',
        technologies: ['Java', 'SQL', 'Tableau', 'Data Visualization'],
        features: [
          'Normalized schema design for reliable analytical queries',
          'Reusable query templates for recurring exploratory reports',
          'Interactive visual breakdowns designed for clarity',
        ],
        githubUrl: 'https://github.com/placeholder-alex-morgan',
        liveUrl: '#projects',
        accentColor: '#c084fc',
        previewTheme: 'pipeline',
      },
      {
        id: 'project-placeholder-4',
        title: 'Placeholder Project 04 — Algorithmic Utility & Insights Suite',
        subtitle: 'Core Programming Concept',
        description:
          'A placeholder entry ready to hold your C++, Python, or full-stack software project along with architecture notes and live repository links.',
        technologies: ['C++', 'Python', 'React', 'SQL'],
        features: [
          'Modular utility structure focused on predictable performance',
          'Clean separation between processing logic and presentation',
          'Ready to customize with your real repository and screenshots',
        ],
        githubUrl: 'https://github.com/placeholder-alex-morgan',
        liveUrl: '#projects',
        accentColor: '#6366f1',
        previewTheme: 'dashboard',
      },
    ],
  },
  journey: {
    eyebrow: '04 / EXPERIENCE & EDUCATION',
    headline: 'A living timeline ready for your milestones.',
    description:
      'Placeholder checkpoints across academics, internships, certifications, and key learning moments—structured so your real journey drops straight in.',
    items: [
      {
        id: 'edu-placeholder',
        category: 'Education',
        period: 'Placeholder Period — Undergraduate',
        title: 'Bachelor Degree in Computer Science / Engineering (Placeholder)',
        organization: 'University / Institute Name (Placeholder, India)',
        description:
          'Placeholder entry for your degree, relevant coursework in data structures, database management systems, and software engineering.',
        highlights: [
          'Coursework focus: Algorithms, DBMS, Operating Systems, Statistics',
          'Replace with your actual institution, degree title, and dates',
        ],
      },
      {
        id: 'intern-placeholder',
        category: 'Internship',
        period: 'Placeholder Period — Early Career',
        title: 'Software / Data Analytics Intern (Placeholder)',
        organization: 'Organization Name (Placeholder)',
        description:
          'Placeholder slot reserved for an internship, academic practicum, or collaborative team project once you share your real details.',
        highlights: [
          'Ready for your actual role responsibilities and tools used',
          'No fabricated metrics or invented achievements included',
        ],
      },
      {
        id: 'cert-placeholder',
        category: 'Certification',
        period: 'Placeholder Period — Continuous Learning',
        title: 'Technical Certifications & Workshops (Placeholder)',
        organization: 'Learning Platform / Institution (Placeholder)',
        description:
          'Placeholder slot for verified certifications in SQL, Python, Power BI, Tableau, or software development.',
        highlights: [
          'Replace with your verified certificate titles and issuers',
          'Supports optional credential verification links later',
        ],
      },
      {
        id: 'milestone-placeholder',
        category: 'Milestone',
        period: 'Placeholder Period — Portfolio Launch',
        title: 'Building Meaningful Digital Experiences (Placeholder)',
        organization: 'Independent Exploration — India',
        description:
          'Ongoing personal learning milestone combining core software engineering principles with interactive WebGL and analytical storytelling.',
        highlights: [
          'Personalization ready: swap in hackathons, open-source, or major projects',
          'Designed to scale cleanly as your career progresses',
        ],
      },
    ],
  },
  contact: {
    eyebrow: '05 / CONTACT',
    headline: "Let's build something thoughtful together.",
    description:
      'All contact channels and links are centralized in configuration. Send a message below or connect through your preferred platform.',
    emailAddress: 'alex.morgan.placeholder@example.com',
    socialLinks: [
      {
        id: 'email',
        label: 'Email',
        value: 'alex.morgan.placeholder@example.com',
        href: 'mailto:alex.morgan.placeholder@example.com',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/alex-morgan-placeholder',
        href: 'https://www.linkedin.com',
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/alex-morgan-placeholder',
        href: 'https://github.com',
      },
      {
        id: 'resume',
        label: 'Resume',
        value: 'Download Placeholder Resume',
        href: '/resume-placeholder.txt',
      },
    ],
  },
};
