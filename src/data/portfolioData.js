export const profileData = {
  name: "Sonu Kumar",
  uppercaseName: "SONU KUMAR",
  roleLines: ["Full Stack Software", "Developer"],
  shortRole: "Full Stack Software Developer",
  tagline:
    "I am a passionate software developer focused on building modern, responsive, and scalable web applications—combining Java & Spring Boot backends with clean React interfaces and SQL databases.",
  email: "sonu.01singh.rajput@gmail.com",
  // Paste your Formspree endpoint URL here, e.g. "https://formspree.io/f/xxxxxxxx"
  formspreeEndpoint: "https://formspree.io/f/mjyreaol",
  github: "https://github.com/sonu-rajput-08",
  linkedin: "https://www.linkedin.com/in/sonu-kumar-1b177636b/",
  availability: "Open to Software Engineering Internships & Full-Stack Roles",
};

export const navSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const skillCategories = [
  {
    category: "Backend & Data",
    subtitle: "Server-side architecture & persistence",
    items: [
      { name: "Java", level: "Core Language" },
      { name: "Spring Boot", level: "REST & MVC" },
      { name: "Node.js", level: "Server Runtime" },
      { name: "SQL", level: "Relational Queries" },
      { name: "JDBC", level: "DB Connectivity" },
    ],
  },
  {
    category: "Frontend & UI",
    subtitle: "Interactive, responsive interfaces",
    items: [
      { name: "React", level: "Component Architecture" },
      { name: "JavaScript", level: "ES6+ & Async" },
      { name: "Tailwind CSS", level: "Design Systems" },
      { name: "HTML5 & CSS3", level: "Semantic & Responsive" },
    ],
  },
  {
    category: "Tooling & Workflow",
    subtitle: "Version control & engineering hygiene",
    items: [
      { name: "Git & GitHub", level: "Branching & Collaboration" },
      { name: "Framer Motion", level: "UI Transitions" },
    ],
  },
];

export const projectsData = [
  {
    id: "student-management",
    index: "01",
    category: "Backend / Full Stack",
    title: "Student Management System",
    summary:
      "A structured application for managing student profiles, teacher records, and academic information with reliable relational data handling.",
    highlights: [
      "CRUD workflows for student, faculty, and course records",
      "Normalized SQL schema connected via JDBC for consistent queries",
      "Modular Java architecture separating data access and business logic",
    ],
    tech: ["Java", "SQL", "JDBC"],
    github: "https://github.com/sonu-rajput-08",
  },
  {
    id: "college-attendance",
    index: "02",
    category: "Web Application",
    title: "College Attendance System",
    summary:
      "An attendance tracking web application built to streamline daily roll calls, monitor student attendance records, and reduce manual paperwork.",
    highlights: [
      "Interactive React interface for fast daily attendance marking",
      "Structured SQL storage for subject-wise and student-wise records",
      "Clean, responsive layout usable across desktop and mobile",
    ],
    tech: ["React", "JavaScript", "SQL"],
    github: "https://github.com/sonu-rajput-08",
  },
  {
    id: "personal-portfolio",
    index: "03",
    category: "Frontend / Design",
    title: "Personal Portfolio",
    summary:
      "An editorial portfolio site showcasing projects, technical capabilities, and education with smooth motion choreography and responsive layout.",
    highlights: [
      "Editorial light-slate visual language with high-contrast typography",
      "Scroll-linked navigation dock and interactive project/CV modals",
      "Built with React 19, Tailwind CSS v4, and Framer Motion",
    ],
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "#home",
    github: "https://github.com/sonu-rajput-08",
  },
];

export const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science & Engineering",
    period: "2023 — 2027",
    status: "Undergraduate • In Progress",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java)",
      "Database Management Systems (SQL)",
      "Web Technologies",
      "Operating Systems",
      "Software Engineering",
    ],
  },
];
