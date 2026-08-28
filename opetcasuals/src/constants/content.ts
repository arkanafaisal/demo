import { getDirectDriveLink } from '../utils/driveLink';

export interface ChatData {
  id: number;
  side: 'left' | 'right';
  text: string;
  action?: string;
  link?: string;
  icon?: string;
}

export interface SkillData {
  name: string;
  icon: string;
  x: number;
  y: number;
  textX: number;
  textY: number;
  size: number;
}

export const ARKANA_BACKUP_CONTENT = {
  globalUI: {
    navbar: {
      projects: "Projects",
      services: "Services",
      about: "About",
      contact: "Contact",
    },
    buttons: {
      nextProject: "Click to Next",
      showDetails: "Show Details"
    },
    hero: {
      ctaPrimary: "Let's Talk",
      ctaPrimaryLink: "#contact",
      ctaSecondary: "View Resume"
    },
    about: {
      titleAbout: "About Me",
      titleEducation: "Education",
      titleExperience: "Experience",
      emptyExperience: "Still writing this chapter..."
    },
    projects: {
      slideMenu: "SLIDE MENU",
      visitSite: "VISIT SITE"
    },
    contact: {
      chats: [
        { id: 1, side: 'right', text: "HOW CAN I REACH YOU?" },
        { id: 2, side: 'left', text: "HELLO! YOU CAN DROP ME AN EMAIL ANYTIME.", action: 'Email', link: "mailto:arkana.faisal.r@gmail.com?subject=Project%20Inquiry%20%2F%20Job%20Opportunity&body=Hi%20Arkana%2C%0A%0AI%20would%20like%20to%20discuss...", icon: "logos:google-gmail" },
        { id: 3, side: 'right', text: "DO YOU HAVE LINKEDIN?" },
        { id: 4, side: 'left', text: "OF COURSE! LET'S CONNECT.", action: 'LinkedIn', link: "https://linkedin.com/in/arkana-faisal-ridho-8a4085344", icon: "skill-icons:linkedin" },
        { id: 5, side: 'right', text: "I WANT TO SEE YOUR REPOS!" },
        { id: 6, side: 'left', text: "ALL MY OPEN-SOURCE CODE IS RIGHT HERE.", action: 'GitHub', link: "https://github.com/arkanafaisal", icon: "skill-icons:github-dark" },
        { id: 7, side: 'right', text: "WHAT'S YOUR INSTA?" },
        { id: 8, side: 'left', text: "CATCH MY UPDATES HERE.", action: 'Instagram', link: "https://instagram.com/arkanafrrr", icon: "skill-icons:instagram" },
      ] as ChatData[]
    },
    errorModal: {
      title: "Connection Notice",
      message: "Connection to main server lost. Now displaying",
      highlight: "local backup content.",
      continueBtn: "Continue",
      reloadBtn: "Retry"
    }
  },
  hero: {
    fullName: "Arkana Faisal Ridho",
    role: "Fullstack Web\nDeveloper.",
    description: "Building end-to-end web applications that solve real-world problems, currently diving into mobile development.",
    ctaSecondaryLink: "https://drive.google.com/file/d/117EXMR1s_4D8gbWzOgtvUs31B16VHQGJ/view?usp=drivesdk", //
    statusText: "OPEN TO OPPORTUNITIES",
  },
  projects: [
    {
      title: "TextVault",
      category: "SaaS",
      description: "A secure web app built to transfer text across devices. Provides flexible public and private access, eliminating the need to log into personal accounts on public devices.",
      imageUrl: "https://drive.google.com/file/d/1UuIL3kTGFsr-qgRf5ZfckN9J-2ppsrDb/view?usp=drivesdk",
      pcImage: "https://drive.google.com/file/d/1UuIL3kTGFsr-qgRf5ZfckN9J-2ppsrDb/view?usp=drivesdk",
      mobileImages: [
        "https://drive.google.com/file/d/1UuIL3kTGFsr-qgRf5ZfckN9J-2ppsrDb/view?usp=drivesdk",
        "https://drive.google.com/file/d/1ujaCUv3Kc68vsSnMFAg8j1m_lkwYdVun/view?usp=drivesdk"
      ],
      linkUrl: "#",
      githubUrl: "",
      techStack: ["React", "Express", "MySQL", "Redis", "Docker"],
      impact: "Server-Side Encrypted",
      isMobileImage: true
    },
    {
      title: "Juragan Titip",
      category: "Management System",
      description: "A web app for small-scale consignment businesses to track products and stores. Features margin analysis, Excel backups, Google Maps, and WhatsApp invoice generation.",
      imageUrl: "https://drive.google.com/file/d/1wqrHGgJxwO2RIqZnSo0bnX6_RaSc-1q0/view?usp=drivesdk",
      pcImage: "https://drive.google.com/file/d/1wqrHGgJxwO2RIqZnSo0bnX6_RaSc-1q0/view?usp=drivesdk",
      mobileImages: [
        "https://drive.google.com/file/d/1wqrHGgJxwO2RIqZnSo0bnX6_RaSc-1q0/view?usp=drivesdk",
        "https://drive.google.com/file/d/1c3nV3jI_k5weS5Zod4xcyfin_LkFRsoK/view?usp=drivesdk"
      ],
      linkUrl: "#",
      githubUrl: "",
      techStack: ["React TS", "React Native", "IndexedDB", "SQLite"],
      impact: "Organized Business",
      isMobileImage: true
    },
    {
      title: "Portfolio",
      category: "Personal Website",
      description: "Built to showcase creative frontend engineering. Features custom GSAP animations, immersive UI elements, and a gamified user experience.",
      imageUrl: "https://drive.google.com/file/d/11s_Qu_Ya7ka3Wd735H9DNYEFoOABBrGf/view?usp=drivesdk",
      pcImage: "https://drive.google.com/file/d/11s_Qu_Ya7ka3Wd735H9DNYEFoOABBrGf/view?usp=drivesdk",
      mobileImages: [
        "https://drive.google.com/file/d/11s_Qu_Ya7ka3Wd735H9DNYEFoOABBrGf/view?usp=drivesdk",
        "https://drive.google.com/file/d/1-VuZomO0CAwKBI84UjY0Vt6tOk_L39BZ/view?usp=drivesdk"
      ],
      linkUrl: "#",
      githubUrl: "",
      techStack: ["React", "GSAP", "Cloudflare D1 & R2"],
      impact: "GSAP Animated",
      isMobileImage: true
    }
  ],
  services: [
    { 
      title: "Development", 
      icon: "mdi:web-box",
      description: "Turning your business ideas into a web application ecosystem.",
      details: [
        "UI/UX Wireframing & Prototyping",
        "Interactive Frontend (React)",
        "API & Robust Backend Architecture"
      ]
    },
    { 
      title: "Maintenance", 
      icon: "mdi:shield-check",
      description: "Ensuring your website runs perfectly, just the way you want it.",
      details: [
        "UI/UX Enhancements",
        "Feature Expansion & Integration",
        "Bug Fixing & System Stabilization"
      ]
    },
    { 
      title: "Deployment", 
      icon: "mdi:rocket-launch-outline",
      description: "Stress-free releases, I'll handle it.",
      details: [
        "Reliable & Scalable Infrastructure",
        "VPS & Cloudflare Integration",
        "Domain & SSL Configuration",
        "Database Encryption & Backups"
      ]
    }
  ],
  about: {
    imageUrl: "https://drive.google.com/file/d/11g1ocHtMjpoqqVMwdoDWt8OpVUlnawO5/view?usp=drivesdk",
    imageRatio: "portrait", // Pilihan: "portrait" (3:4), "landscape" (4:3), atau "square" (1:1)
    description: "Fascinated by how technology shapes our world. My curiosity drives me to constantly explore new ideas, whether it's through reading, gaming, or simply interacting with the digital world around me.",
    education: [
      {
        school: "Universitas Sebelas Maret",
        details: "S1 Informatika (2026 - Present)"
      },
      {
        school: "SMA Negeri 4 Surakarta",
        details: "Jurusan IPA (2023 - 2026)"
      }
    ],
    experience: [] as { company: string, details: string }[]
  },
  contact: {
    socialLinks: {
      email: "arkana.faisal.r@gmail.com",
      linkedin: "https://linkedin.com/in/arkana-faisal-ridho-8a4085344",
      github: "https://github.com/arkanafaisal",
      instagram: "https://instagram.com/arkanafrrr",
      whatsapp: "085791572090"
    }
  },
  skills: {
    zone1Title: "Frontend",
    zone1: [
      { name: 'HTML5', icon: 'fa6-brands:html5', x: 40, y: 30, textX: 30, textY: 80, size: 60 },
      { name: 'Tailwind', icon: 'simple-icons:tailwindcss', x: 95, y: 95, textX: 32.5, textY: 85, size: 65 },
      { name: 'React', icon: 'fa6-brands:react', x: 20, y: 175, textX: 32.5, textY: 85, size: 65 },
      { name: 'TypeScript', icon: 'simple-icons:typescript', x: 20, y: 290, textX: 30, textY: 80, size: 60 },
    ] as SkillData[],
    zone2Title: "Backend",
    zone2: [
      { name: 'Node.js', icon: 'fa6-brands:node-js', x: 240, y: 30, textX: 32.5, textY: 85, size: 65 },
      { name: 'MySQL', icon: 'logos:mysql-icon', x: 320, y: 120, textX: 32.5, textY: 85, size: 65 },
      { name: 'MongoDB', icon: 'simple-icons:mongodb', x: 215, y: 160, textX: 35, textY: 90, size: 70 },
      { name: 'Redis', icon: 'devicon-plain:redis', x: 295, y: 250, textX: 32.5, textY: 85, size: 65 },
      { name: 'Prisma', icon: 'simple-icons:prisma', x: 190, y: 290, textX: 35, textY: 90, size: 65 },
    ] as SkillData[],
    zone3Title: "DevOps",
    zone3: [
      { name: 'Git', icon: 'fa6-brands:git-alt', x: 490, y: 40, textX: 32.5, textY: 85, size: 65 },
      { name: 'Docker', icon: 'fa6-brands:docker', x: 490, y: 140, textX: 35, textY: 90, size: 70 },
      { name: 'Ubuntu', icon: 'fa6-brands:ubuntu', x: 510, y: 240, textX: 35, textY: 90, size: 70 },
      { name: 'Cloudflare', icon: 'simple-icons:cloudflare', x: 420, y: 290, textX: 32.5, textY: 85, size: 65 },
    ] as SkillData[]
  }
};

const RAW_CONTENT = {
  globalUI: {
    navbar: {
      projects: "Projects",
      services: "Services",
      about: "About",
      contact: "Contact",
    },
    buttons: {
      nextProject: "Click to Next",
      showDetails: "Show Details"
    },
    hero: {
      ctaPrimary: "Let's Talk",
      ctaPrimaryLink: "#contact",
      ctaSecondary: "View Resume"
    },
    about: {
      titleAbout: "About Me",
      titleEducation: "Education",
      titleExperience: "Experience",
      emptyExperience: "Still writing this chapter..."
    },
    projects: {
      slideMenu: "SLIDE MENU",
      visitSite: "VISIT SITE"
    },
    contact: {
      chats: [
        { id: 1, side: 'right', text: "HOW CAN I REACH YOU?" },
        { id: 2, side: 'left', text: "HELLO! YOU CAN DROP ME AN EMAIL ANYTIME.", action: 'Email', link: "mailto:your.email@example.com?subject=Project%20Inquiry", icon: "logos:google-gmail" },
        { id: 3, side: 'right', text: "DO YOU HAVE LINKEDIN?" },
        { id: 4, side: 'left', text: "OF COURSE! LET'S CONNECT.", action: 'LinkedIn', link: "https://linkedin.com/in/your-profile", icon: "skill-icons:linkedin" },
        { id: 5, side: 'right', text: "I WANT TO SEE YOUR REPOS!" },
        { id: 6, side: 'left', text: "ALL MY OPEN-SOURCE CODE IS RIGHT HERE.", action: 'GitHub', link: "https://github.com/your-username", icon: "skill-icons:github-dark" },
        { id: 7, side: 'right', text: "WHAT'S YOUR INSTA?" },
        { id: 8, side: 'left', text: "CATCH MY UPDATES HERE.", action: 'Instagram', link: "https://instagram.com/your-username", icon: "skill-icons:instagram" },
      ] as ChatData[]
    },
    errorModal: {
      title: "Connection Notice",
      message: "Connection to main server lost. Now displaying",
      highlight: "local backup content.",
      continueBtn: "Continue",
      reloadBtn: "Retry"
    }
  },
  hero: {
    fullName: "Your Name",
    role: "Your\nPosition",
    description: "Craft a compelling summary of your professional journey. Highlight your core expertise and the unique value you bring to the table.",
    ctaSecondaryLink: "#",
    statusText: "OPEN TO NEW OPPORTUNITIES",
  },
  projects: [
    {
      title: "Project Title 1",
      category: "Category 1",
      description: "Explain the problem this platform solves. Mention the tech stack used and how it creates a seamless experience for end-users.",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=800&h=450",
      pcImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=800&h=450",
      mobileImages: [
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?fit=crop&w=450&h=800",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=450&h=800"
      ],
      linkUrl: "#",
      githubUrl: "",
      techStack: ["React", "Node.js", "MongoDB"],
      impact: "Impact of Project 1",
      isMobileImage: true
    },
    {
      title: "Project Title 2",
      category: "Category 2",
      description: "Explain the problem this platform solves. Mention the tech stack used and how it creates a seamless experience for end-users.",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=800&h=450",
      pcImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=800&h=450",
      mobileImages: [
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?fit=crop&w=450&h=800",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=450&h=800"
      ],
      linkUrl: "#",
      githubUrl: "",
      techStack: ["Vue.js", "Firebase"],
      impact: "Impact of Project 2",
      isMobileImage: true
    },
    {
      title: "Project Title 3",
      category: "Category 3",
      description: "Explain the problem this platform solves. Mention the tech stack used and how it creates a seamless experience for end-users.",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=800&h=450",
      pcImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=800&h=450",
      mobileImages: [
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?fit=crop&w=450&h=800",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=450&h=800"
      ],
      linkUrl: "#",
      githubUrl: "",
      techStack: ["Next.js", "Tailwind", "PostgreSQL"],
      impact: "Impact of Project 3",
      isMobileImage: true
    }
  ],
  services: [
    { 
      title: "Service 1", 
      icon: "lucide:app-window",
      description: "Briefly outline the core value and scope of this service.",
      details: ["Detail 1", "Detail 2", "Detail 3"]
    },
    { 
      title: "Service 2", 
      icon: "lucide:monitor-smartphone",
      description: "Briefly outline the core value and scope of this service.",
      details: ["Detail 1", "Detail 2", "Detail 3"]
    },
    { 
      title: "Service 3", 
      icon: "lucide:database",
      description: "Briefly outline the core value and scope of this service.",
      details: ["Detail 1", "Detail 2", "Detail 3"]
    }
  ],
  about: {
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800",
    imageRatio: "portrait",
    description: "Share the story behind the screen. Describe the hobbies that fuel your creativity, your perspective on technology, and what drives you to keep exploring new ideas.",
    education: [
      {
        school: "Your University / School",
        details: "Degree / Major (Year - Year)"
      },
      {
        school: "Previous School",
        details: "Major (Year - Year)"
      }
    ],
    experience: [] as { company: string, details: string }[]
  },
  contact: {
    socialLinks: {
      email: "your.email@example.com",
      linkedin: "https://linkedin.com/in/your-profile",
      github: "https://github.com/your-username",
      instagram: "https://instagram.com/your-username",
      whatsapp: "081234567890"
    }
  },
  skills: {
    zone1Title: "Skill Title",
    zone1: [
      { name: 'Skill 1', icon: 'mdi:code-tags', x: 40, y: 30, textX: 30, textY: 80, size: 60 },
      { name: 'Skill 2', icon: 'mdi:code-tags', x: 95, y: 95, textX: 32.5, textY: 85, size: 65 },
      { name: 'Skill 3', icon: 'mdi:code-tags', x: 20, y: 175, textX: 32.5, textY: 85, size: 65 },
      { name: 'Skill 4', icon: 'mdi:code-tags', x: 20, y: 290, textX: 30, textY: 80, size: 60 },
    ] as SkillData[],
    zone2Title: "Skill Title",
    zone2: [
      { name: 'Skill 5', icon: 'mdi:code-tags', x: 240, y: 30, textX: 32.5, textY: 85, size: 65 },
      { name: 'Skill 6', icon: 'mdi:code-tags', x: 320, y: 120, textX: 32.5, textY: 85, size: 65 },
      { name: 'Skill 7', icon: 'mdi:code-tags', x: 215, y: 160, textX: 35, textY: 90, size: 70 },
      { name: 'Skill 8', icon: 'mdi:code-tags', x: 295, y: 250, textX: 32.5, textY: 85, size: 65 },
      { name: 'Skill 9', icon: 'mdi:code-tags', x: 190, y: 290, textX: 35, textY: 90, size: 65 },
    ] as SkillData[],
    zone3Title: "Skill Title",
    zone3: [
      { name: 'Skill 10', icon: 'mdi:code-tags', x: 490, y: 40, textX: 32.5, textY: 85, size: 65 },
      { name: 'Skill 11', icon: 'mdi:code-tags', x: 490, y: 140, textX: 35, textY: 90, size: 70 },
      { name: 'Skill 12', icon: 'mdi:code-tags', x: 510, y: 240, textX: 35, textY: 90, size: 70 },
      { name: 'Skill 13', icon: 'mdi:code-tags', x: 420, y: 290, textX: 32.5, textY: 85, size: 65 },
    ] as SkillData[]
  },
};

// Proses semua link sebelum diekspor agar komponen React tetap bersih
export const PORTFOLIO_CONTENT = {
  ...RAW_CONTENT,
  hero: {
    ...RAW_CONTENT.hero,
    ctaSecondaryLink: RAW_CONTENT.hero.ctaSecondaryLink
  },
  about: {
    ...RAW_CONTENT.about,
    imageUrl: getDirectDriveLink(RAW_CONTENT.about.imageUrl)
  },
  projects: RAW_CONTENT.projects.map(project => ({
    ...project,
    imageUrl: getDirectDriveLink(project.imageUrl),
    pcImage: project.pcImage ? getDirectDriveLink(project.pcImage) : undefined,
    mobileImages: project.mobileImages ? project.mobileImages.map(getDirectDriveLink) : undefined
  }))
};
