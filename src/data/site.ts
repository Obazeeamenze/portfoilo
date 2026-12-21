import {
  Atom,
  Braces,
  FileCode,
  Github,
  Instagram,
  Linkedin,
  Palette,
  Wind,
  Code2,
  Server,
  Code,
  Database,
  Network,
  GitBranch,
  Cloud,
  type LucideIcon,
} from "lucide-react";

/* ==================================================================
   PORTFOLIO DETAILS
================================================================== */

/* ---------- 1. PROFILE ---------- */

export const profile = {
  brand: "Eghebby_Obaz",
  fullName: "OBAZEE PHILOMENA EGHOSA",
  firstName: "OBAZEE",
  middleName: "PHILOMENA",
  script: "Eghosa",
  title: "Full-Stack Developer",

  intro:
    "I build modern, responsive and scalable web applications, combining beautiful frontend experiences with powerful backend functionality.",

  email: "Philomenaobazee0@gmail.com",

  portrait: "/images/portrait.jpg",
};

/* ---------- 2. NAVIGATION LINKS ---------- */

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

/* ---------- 3. ABOUT ME ---------- */

export const about = {
  paragraphs: [
    "I'm a Full-Stack Developer passionate about building modern, responsive and user-friendly web applications.",

    "I work across frontend and backend technologies, developing functional digital solutions through clean code, database integration and seamless user experiences.",

    "I enjoy turning ideas into practical digital products that solve problems and create value for businesses and users.",
  ],
};

/* ---------- 4. EDUCATION ---------- */

export interface Education {
  school: string;
  location: string;
  degree: string;
  grade: string;
  period: string;
  cgpa?: string;
}

export const education: Education[] = [
  {
    school: "Ambrose Alli University",
    location: "Ekpoma, Edo State",
    degree: "B.Sc Home Economics Education",
    grade: "Second Class Upper",
    period: "Jan 2019 – August 2024",
  },
];

/* ---------- 5. SOCIAL LINKS ---------- */

export interface Social {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const socials: Social[] = [
  {
    label: "GitHub",
    href: "https://github.com/Obazeeamenze",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/philomena-obazee-597987447",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/eghe_bby",
    icon: Instagram,
  },
];

/* ---------- 6. FULL-STACK DEVELOPMENT SKILLS ---------- */

export interface Skill {
  name: string;
  icon: LucideIcon;
  blurb: string;
}

export const skills: Skill[] = [
  // FRONTEND DEVELOPMENT
  {
    name: "HTML5",
    icon: FileCode,
    blurb: "Building structured and accessible web pages.",
  },
  {
    name: "CSS3",
    icon: Palette,
    blurb: "Creating modern layouts and responsive designs.",
  },
  {
    name: "JavaScript",
    icon: Braces,
    blurb: "Developing interactive and dynamic applications.",
  },
  {
    name: "TypeScript",
    icon: Code2,
    blurb: "Writing scalable and type-safe application code.",
  },
  {
    name: "React",
    icon: Atom,
    blurb: "Building reusable components and interactive interfaces.",
  },
  {
    name: "Tailwind CSS",
    icon: Wind,
    blurb: "Creating responsive interfaces with utility-first styling.",
  },

  // BACKEND DEVELOPMENT
  {
    name: "Node.js",
    icon: Server,
    blurb: "Developing server-side applications with JavaScript.",
  },
  {
    name: "Express.js",
    icon: Code,
    blurb: "Building backend services and API endpoints.",
  },
  {
    name: "REST APIs",
    icon: Network,
    blurb: "Connecting frontend applications with backend services.",
  },

  // DATABASE MANAGEMENT
  {
    name: "PostgreSQL",
    icon: Database,
    blurb: "Working with relational databases and SQL queries.",
  },

  // DEVELOPMENT TOOLS
  {
    name: "Git & GitHub",
    icon: GitBranch,
    blurb: "Managing source code and version control.",
  },
  {
    name: "Vite",
    icon: Code2,
    blurb: "Setting up and running modern frontend applications.",
  },
  {
    name: "Vercel & Render",
    icon: Cloud,
    blurb: "Deploying and hosting web applications.",
  },
];

/* ---------- 7. PROJECTS ---------- */

export interface Project {
  name: string;
  type: string;
  description: string;
  image: string;
  imageHint: string;
  tech: string[];
  liveUrl?: string;
  codeUrl?: string;
  comingSoon?: boolean;
}

export const projects: Project[] = [
  {
    name: "BAZZY-STRUCTURES",
    type: "Architecture & Construction",

    description:
      "Designed and developed a digital platform to help an architecture and construction business showcase its services, attract potential clients and generate building project enquiries.",

    image: "/images/bazzy-structures.png",

    imageHint:
      "Add a screenshot at public/images/bazzy-structures.png",

    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "vite",
    ],

    liveUrl: "https://bazzy-structures-web.vercel.app",
  },

  {
    name: "VISIONARY LOGISTICS",
    type: "Logistics & Delivery",

    description:
      "Contributed to a logistics platform by developing the customer dashboard, enabling customers to access delivery services and manage their delivery requests.",

    image: "/images/visionary-logistics.png",

    imageHint:
      "Add a screenshot at public/images/visionary-logistics.png",

    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router DOM",
      "Vercel",
    ],

    liveUrl: "https://visionary-logistics.vercel.app/",
  },
];