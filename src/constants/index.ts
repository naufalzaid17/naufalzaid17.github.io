import {
  Certification,
  Education,
  Experience,
  NavigationItem,
  Organization,
  PersonalInfo,
  Project,
  SkillGroup,
  SocialLink,
} from "@/types";

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const PERSONAL_INFO: PersonalInfo = {
  name: "Muhammad Naufal Zaidan",
  title: "Fullstack Developer & AI/ML Enthusiast",
  tagline: "JavaScript · PHP · Python",
  location: "Bogor, West Java, Indonesia",
  email: "naufalzaid17@gmail.com",
  phone: "+62 895-2690-6532",
  profileImage: "/profiles.jpeg",
  summary:
    "I'm a Fullstack Developer and AI/ML enthusiast, and an Informatics graduate from Telkom University with a strong foundation in both web development and data science. My journey started with backend work in PHP and Laravel and has grown into full-stack development with React, Next.js and Tailwind CSS. I currently build application systems as an Application Developer at Bank Negara Indonesia (BNI) through Mitra Integrasi Informatika, after contributing to government platforms such as SIMONPROG, SILOG and REKOMTEK at Kuantum Solusi Teknologi. I care about clean code, teamwork and solving real problems — and I'm always exploring new technologies, from modern web stacks to AI and large language models.",
};

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Application Developer",
    company: "Bank Negara Indonesia (BNI)",
    via: "Mitra Integrasi Informatika (MII)",
    period: "May 2026 – Present",
    location: "South Jakarta, Indonesia",
    current: true,
    description: [
      "Develop and maintain enterprise application systems for one of Indonesia's largest state-owned banks.",
      "Collaborate within a consulting team to deliver secure, reliable features for internal banking platforms.",
    ],
    technologies: ["React JS", "Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: 2,
    role: "Software Engineer",
    company: "PT Kuantum Solusi Teknologi",
    period: "March 2025 – May 2026",
    location: "Bogor Regency, Indonesia",
    description: [
      "Contributed to ~95% of the overall development of the SIMONPROG application.",
      "Built the application form section and role management across the platform.",
      "Delivered features for government-related monitoring and logistics systems.",
    ],
    projects: ["SIMONPROG", "REKOMTEK", "SILOG"],
    technologies: ["Laravel", "React JS", "Next.js", "Bootstrap", "Tailwind CSS"],
  },
  {
    id: 3,
    role: "Laravel Developer Intern",
    company: "Javatech Automation",
    period: "January 2025 – March 2025",
    location: "Bekasi, West Java, Indonesia",
    description: [
      "Built parts of the membership and member landing-page experience.",
      "Contributed to the back-office with CRUD development.",
    ],
    projects: ["nlc.or.id"],
    technologies: ["Laravel", "Bootstrap", "cPanel"],
  },
  {
    id: 4,
    role: "Frontend Developer Intern",
    company: "DesaCode",
    period: "July 2023 – September 2023",
    location: "Bogor, West Java, Indonesia",
    description: [
      "Created reusable layout components and consumed backend data via APIs.",
      "Developed back-office application templates using React and Mantine UI, with optimizations in Next.js.",
      "Handled bug fixes and improvements while supporting the frontend team.",
    ],
    technologies: ["React JS", "Next.js", "Mantine UI", "Tailwind CSS", "Git"],
  },
  {
    id: 5,
    role: "Data Science Intern",
    company: "DesaCode",
    period: "July 2023 – September 2023",
    location: "Bogor, West Java, Indonesia",
    description: [
      "Researched the best algorithms for building machine-learning models in a fraud-detection system.",
      "Performed data pre-processing and cleaning to make datasets usable for modeling.",
    ],
    technologies: ["Python", "Pandas", "Matplotlib", "Scikit-learn", "Google Colab"],
  },
  {
    id: 6,
    role: "Backend Developer Intern",
    company: "PT Total Solusi Teknologi (TOTAL IT)",
    period: "January 2019 – June 2019",
    location: "South Jakarta, Indonesia",
    description: [
      "Performed maintenance and bug fixes for the company website, improving UX and functionality.",
      "Built an attendance application as a learning project and studied the Laravel framework.",
    ],
    technologies: ["PHP", "Laravel", "Bootstrap", "MySQL", "Git"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["PHP", "JavaScript", "TypeScript", "Python", "HTML5", "CSS3"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["Laravel", "React JS", "Next.js", "Bootstrap", "Tailwind CSS", "Mantine UI"],
  },
  {
    title: "Databases & Tools",
    skills: ["MySQL", "PostgreSQL", "Git", "cPanel"],
  },
  {
    title: "Data & AI",
    skills: ["Pandas", "Matplotlib", "Scikit-learn", "Google Colab", "LLMs", "AI"],
  },
  {
    title: "Soft Skills",
    skills: ["Critical Thinking", "Teamwork", "Leadership"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "SIMONPROG",
    context: "PT Kuantum Solusi Teknologi · Government",
    description:
      "Program monitoring & reporting platform for a government agency. Contributed to ~95% of the overall build, including dynamic forms and role management.",
    technologies: ["Laravel", "React JS", "Next.js", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "SILOG",
    context: "PT Kuantum Solusi Teknologi · Government",
    description:
      "Logistics management system supporting operational workflows for a government agency, with application development and feature delivery.",
    technologies: ["Laravel", "Bootstrap", "React JS"],
  },
  {
    id: 3,
    title: "REKOMTEK",
    context: "PT Kuantum Solusi Teknologi · Government",
    description:
      "Technical recommendation system built to streamline review and approval processes within a government workflow.",
    technologies: ["Laravel", "Bootstrap"],
  },
  {
    id: 4,
    title: "NLC Website",
    context: "Javatech Automation · Membership Platform",
    description:
      "Membership and back-office website for a national organization, covering the member landing experience and CRUD-based administration.",
    technologies: ["Laravel", "Bootstrap", "cPanel"],
    links: [{ label: "Visit Site", url: "https://nlc.or.id/" }],
  },
  {
    id: 5,
    title: "Fraud Detection ML Research",
    context: "DesaCode · Machine Learning",
    description:
      "Research into the most effective machine-learning algorithms for a fraud-detection system, including data pre-processing, cleaning and model evaluation.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
  },
];

export const EDUCATION: Education[] = [
  {
    institution: "Telkom University",
    program: "B.Sc. in Informatics",
    period: "Sep 2020 – Nov 2024",
    detail: "GPA 3.42",
  },
  {
    institution: "SMK Wikrama Bogor",
    program: "Computer Software Engineering",
    period: "2017 – 2020",
    detail: "Final score average 85",
  },
];

export const ORGANIZATIONS: Organization[] = [
  {
    role: "Logistic Officer",
    organization: "Himpunan Mahasiswa Informatika (HIMA IF), Telkom University",
    period: "Aug 2021 – Jan 2023",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "THRIVE: Kickstart Your Journey as Software Developer",
    issuer: "Webinar",
  },
  {
    name: "English Proficiency Test (EPRT) — Home Edition",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/naufalzaid17", icon: "Github" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/naufalzaid17",
    icon: "Linkedin",
  },
  { name: "Email", url: "mailto:naufalzaid17@gmail.com", icon: "Mail" },
];
