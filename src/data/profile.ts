// ─────────────────────────────────────────────────────────────────────────
// Central content source for the entire site.
// Every page reads from `profile` below — edit this file to update your
// CV, cover letter, projects, contact info, etc. No other file should need
// to change when you update your personal content.
// ─────────────────────────────────────────────────────────────────────────

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  startDate: string;
  endDate?: string; // omit or use "Present" for ongoing
  description?: string;
  achievements?: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  startDate: string;
  endDate?: string; // omit or use "Present" for ongoing
  type: "work" | "internship";
  bullets: string[];
}

export interface ProjectItem {
  name: string;
  description: string;
  role?: string;
  technologies: string[];
  image?: string; // path under /public, e.g. "/projects/my-project.png"
  githubUrl?: string;
  demoUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  proficiency: "Native" | "Fluent" | "Advanced" | "Intermediate" | "Basic";
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface SocialLink {
  label: string;
  value: string; // display text
  href: string; // full URL or mailto:/tel:
  icon: "mail" | "github" | "linkedin" | "globe" | "phone" | "map-pin";
}

export interface CoverLetterData {
  date: string;
  recipientLines: string[];
  salutation: string;
  paragraphs: string[];
  closing: string;
}

export interface ProfileData {
  name: string;
  title: string;
  tagline: string;
  photo: string;
  location: string;
  email: string;
  phone?: string;
  resumeFileName: string;
  about: {
    intro: string[];
    careerGoals: string;
    otherInfo: string[];
  };
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  languages: LanguageItem[];
  certificates: CertificateItem[];
  social: SocialLink[];
  coverLetter: CoverLetterData;
}

export const profile: ProfileData = {
  name: "Van Sreykhe",
  title: "Frontend Developer",
  tagline:
    "Frontend developer building modern web interfaces with React, Next.js, and TypeScript — currently at Intech Dev Co., Ltd., with prior experience teaching programming and web development.",
  photo: "/profile-photo.svg",
  location: "Sangkat Tuek Thla, Khan Sen Sok, Phnom Penh, Cambodia",
  email: "sreykher123@gmail.com",
  phone: "+855 15 696 639",
  resumeFileName: "Van-Sreykhe-CV.pdf",

  about: {
    intro: [
      "I'm a Frontend Developer at Intech Dev Co., Ltd. in Phnom Penh, Cambodia, currently completing a Bachelor's degree in Information Technology at the Royal University of Phnom Penh. My work focuses on building web interfaces with React, Next.js, and TypeScript.",
      "Before moving into frontend development, I worked as a Programming Instructor, teaching C, C++, and web front-end development (HTML, CSS, Bootstrap, JavaScript, jQuery) — an experience that shaped how I approach problem-solving and explaining technical concepts clearly.",
    ],
    careerGoals:
      "[Describe your short- and long-term career or academic goals here — e.g. the kind of role, field, or program you're aiming for and why.]",
    otherInfo: [
      "Friendly and collaborative — enjoys working in group and team settings.",
      "Creative, with strong logical and critical thinking skills.",
      "Curious about emerging technology and continuously learning new tools.",
    ],
  },

  education: [
    {
      degree: "Bachelor's Degree in Information Technology",
      institution: "Royal University of Phnom Penh",
      location: "Phnom Penh, Cambodia",
      startDate: "2021",
      endDate: "2025",
    },
    {
      degree: "High School Diploma (Bac II) & Secondary School Diploma",
      institution: "Hun Sen High School",
      location: "Cambodia",
      startDate: "2015",
      endDate: "2021",
    },
  ],

  experience: [
    {
      role: "Frontend Developer",
      organization: "Intech Dev Co., Ltd.",
      location: "Phnom Penh, Cambodia",
      startDate: "Jan 2025",
      endDate: "Present",
      type: "work",
      bullets: [
        "Build and maintain web application interfaces using React, Next.js, and TypeScript.",
        "Collaborate with the development team to implement responsive, accessible UI components.",
      ],
    },
    {
      role: "Programming Instructor",
      organization: "ETEC IT Professional Training Center",
      location: "Phnom Penh, Cambodia",
      startDate: "May 2023",
      endDate: "2024",
      type: "work",
      bullets: [
        "Taught C, C++, and Web Front-End development (HTML, CSS, Bootstrap, JavaScript, jQuery) to students.",
      ],
    },
    {
      role: "Frontend Developer Intern",
      organization: "Intech Dev Co., Ltd.",
      location: "Phnom Penh, Cambodia",
      startDate: "Oct 2024",
      endDate: "Jan 2025",
      type: "internship",
      bullets: [
        "Assisted in developing front-end features under the guidance of senior developers.",
        "Practiced applying HTML, CSS, JavaScript, and React in a production codebase.",
      ],
    },
  ],

  projects: [
    {
      name: "[Project Name]",
      description:
        "[1–2 sentence description of the project, what problem it solves, and its scope.]",
      role: "[Your role, e.g. Full-stack Developer]",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/SreyKhe",
      demoUrl: undefined,
    },
    {
      name: "[Another Project Name]",
      description: "[Description of the second project.]",
      role: "[Your role]",
      technologies: ["React", "Node.js"],
      githubUrl: "https://github.com/SreyKhe",
    },
  ],

  skills: [
    {
      category: "Programming Fundamentals",
      items: ["C", "C++", "Object-Oriented Programming (OOP)"],
    },
    {
      category: "Frontend Technologies",
      items: ["HTML", "CSS", "Bootstrap", "Tailwind CSS"],
    },
    {
      category: "JavaScript & Frameworks",
      items: ["JavaScript", "jQuery", "TypeScript", "React.js", "Next.js"],
    },
  ],

  languages: [
    { name: "Khmer", proficiency: "Native" },
    { name: "English", proficiency: "Basic" },
  ],

  certificates: [],

  social: [
    {
      label: "Email",
      value: "sreykher123@gmail.com",
      href: "mailto:sreykher123@gmail.com",
      icon: "mail",
    },
    {
      label: "GitHub",
      value: "github.com/SreyKhe",
      href: "https://github.com/SreyKhe",
      icon: "github",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/srey-khe-van-a55ba83b7",
      href: "https://www.linkedin.com/in/srey-khe-van-a55ba83b7/",
      icon: "linkedin",
    },
    {
      label: "Location",
      value: "Phnom Penh, Cambodia",
      href: "",
      icon: "map-pin",
    },
  ],

  coverLetter: {
    date: "[Month Day, Year]",
    recipientLines: [
      "[Recipient Name or Admissions/Hiring Committee]",
      "[Organization / University Name]",
      "[City, Country]",
    ],
    salutation: "Dear Hiring Committee,",
    paragraphs: [
      "[Opening paragraph — state the position or program you're applying for and a brief hook about why you're a strong fit.]",
      "[Middle paragraph — highlight relevant experience, skills, or academic background that support your application, with specific examples.]",
      "[Second middle paragraph, optional — connect your goals to what the organization/program offers, and why this opportunity specifically.]",
      "[Closing paragraph — reiterate interest, thank the reader, and note that your CV is attached/available.]",
    ],
    closing: "Sincerely,",
  },
};
