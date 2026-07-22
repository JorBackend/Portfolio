// lib/data.ts

export const PERSONAL_INFO = {
  name: "Jonathan Baker",
  title: "Software Engineer & Co-Founder",
  location: "Newburgh, IN",
  email: "jonathanr.baker2007@gmail.com",
  phone: "812-618-5267",
  github: "https://github.com/JorBackend",
  linkedin: "https://linkedin.com/in/jonathanr-baker",
  summary:
    "Computer Science student at the University of Evansville with software engineering internship experience spanning full-stack web development, cloud deployment, and mobile application development. Co-founder of a civic tech startup built on Microsoft Azure with AI-driven tools. Consistently delivers production-ready software across web, cloud, and mobile platforms.",
};

export const EDUCATION = [
  {
    institution: "University of Evansville",
    location: "Evansville, IN",
    degree: "B.S. in Computer Science, Minor in Business",
    gpa: "3.7",
    period: "Expected Dec 2027",
  },
  {
    institution: "Southern Indiana Career and Technical Center (SICTC)",
    location: "Evansville, IN",
    degree: "Computer Science, Software Development",
    period: "May 2025",
  },
  {
    institution: "Castle High School",
    location: "Newburgh, IN",
    degree: "Academic and Technical Honors Diploma",
    gpa: "3.68",
    period: "May 2025",
  },
];

export const EXPERIENCE = [
  {
    role: "COO & Co-Founder",
    company: "PoliTech LLC",
    location: "Evansville, IN",
    period: "Sep 2024 - Present",
    description: [
      "Designed and developed a full-stack website hosted on Microsoft Azure, enabling scalable deployment and cloud-based data management.",
      "Built and deployed AI-driven tools to deliver unbiased political analysis, informing 18-24-year-old voters on policy positions, voting records, and nonpartisan news.",
      "Oversee product strategy, cross-functional execution, and day-to-day operations to drive platform growth and user engagement.",
    ],
    tech: ["Microsoft Azure", "Full-Stack Web", "AI Integration"],
  },
  {
    role: "IT Help Desk Intern",
    company: "Parrish Consulting Services, Inc.",
    location: "Princeton, IN",
    period: "Jan 2025 - Present",
    description: [
      "Resolve hardware, software, and network issues for end users, consistently delivering timely technical support.",
      "Manage and document support tickets with precision to ensure accurate issue tracking and resolution.",
      "Support system updates, user account management, and routine server maintenance.",
    ],
    tech: ["IT Operations", "Network Troubleshooting", "Active Directory / Ticket Mgmt"],
  },
  {
    role: "Software Development Intern",
    company: "Nextech",
    location: "Evansville, IN",
    period: "Jun 2024 - Jul 2024",
    description: [
      "Collaborated with professional web developers to build and deploy HTML5 websites in an agile development environment.",
      "Applied project management and communication skills to contribute to team deliverables on schedule.",
    ],
    tech: ["HTML5", "Agile", "Web Development"],
  },
  {
    role: "Guest Services Team Member",
    company: "The Fresh Market",
    location: "Evansville, IN",
    period: "Aug 2024 - Jan 2025",
    description: [
      "Provided high-quality customer service and support in a fast-paced retail environment.",
    ],
    tech: ["Customer Service", "Teamwork"],
  },
];

export const PROJECTS = [
  {
    title: "PoliTech Platform",
    description:
      "A civic tech platform providing AI-driven nonpartisan political insights and policy summaries aimed at 18-24-year-old voters.",
    tags: ["Microsoft Azure", "AI Tools", "Full-Stack", "Web"],
    githubUrl: "https://github.com/JorBackend",
    liveUrl: "#",
    isFeatured: true,
  },
  {
    title: "LunchBox Register",
    description:
      "An Android application built in Java that synchronizes sales and inventory data to a local Raspberry Pi running a Flask web server, complete with CSV export features.",
    tags: ["Java", "Android Studio", "Raspberry Pi", "Flask", "Python"],
    githubUrl: "https://github.com/JorBackend",
    liveUrl: "",
    isFeatured: true,
  },
  {
    title: "Animal Quiz (Vet Science)",
    description:
      "Designed key screen layouts and user navigation flows for a Vet Science interactive educational study tool.",
    tags: ["Mobile Layout", "UI/UX", "Educational"],
    githubUrl: "https://github.com/JorBackend",
    liveUrl: "",
    isFeatured: false,
  },
];

export const SKILLS = [
  {
    category: "Languages",
    skills: ["Python", "JavaScript", "C++", "C#", "HTML5", "CSS", "Visual Basic", "Java"],
  },
  {
    category: "Cloud & Platforms",
    skills: ["Microsoft Azure", "Git", "GitHub", "Raspberry Pi"],
  },
  {
    category: "Frameworks & Tools",
    skills: ["Blazor", "Flask", "Android Studio", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Databases",
    skills: ["MySQL", "Microsoft SQL", "SQLite"],
  },
];

export const LEADERSHIP = [
  {
    role: "VP of Communications",
    organization: "Sigma Phi Epsilon, Indiana Epsilon Chapter (University of Evansville)",
    period: "2026 - Present",
  },
  {
    role: "Media Team Member",
    organization: "The Assembly Church",
    period: "Sep 2021 - Present",
  },
];