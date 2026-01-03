import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'home',
    title: 'PRAJWAL DL',
    description: 'Ready to apply skills in web development, troubleshooting, and API development. Quick learner with strong problem-solving abilities, eager to contribute and grow in a dynamic role. Contact: pdlkpt@gmail.com',
    techStack: ['Full Stack', 'Problem Solving', 'Debugging'],
    role: 'Developer',
    year: '2024',
    position: [0, 0, 0],
    color: '#fbbf24', // Amber sun
    size: 2.5,
    orbitRadius: 0,
    orbitSpeed: 0,
    textureType: 'sun'
  },
  {
    id: 'proj-notikeep',
    title: 'NOTIKEEP AI HUB',
    description: 'AI-powered to-do list app with Notion-style UI and real-time stats. Features intelligent task management and analytics.',
    techStack: ['React', 'PHP', 'MySQL', 'Chart.js'],
    role: 'Developer',
    year: '2024',
    position: [10, 0, 0],
    color: '#3b82f6', // Blue
    size: 1.2,
    orbitRadius: 12,
    orbitSpeed: 0.2,
    textureType: 'ice'
  },
  {
    id: 'proj-chatbot',
    title: 'NEXT.JS AI CHATBOT',
    description: 'Modern AI chatbot with NLP backend and conversational UI. Demonstrates integration of AI services with a robust frontend.',
    techStack: ['Next.js', 'React', 'TypeScript', 'AI'],
    role: 'Developer',
    year: '2024',
    position: [-15, 5, -5],
    color: '#10b981', // Emerald
    size: 1.5,
    orbitRadius: 18,
    orbitSpeed: 0.15,
    textureType: 'terrestrial'
  },
  {
    id: 'exp-freelance',
    title: 'FREELANCE WORKS',
    description: 'Delivered real client solutions and experimental builds. Focused on UI/UX excellence, full-stack engineering, and analyzing user feedback for improvements.',
    techStack: ['Full Stack', 'UI/UX', 'Client Relations'],
    role: 'Freelancer',
    year: '12/2024',
    position: [8, -8, 10],
    color: '#8b5cf6', // Violet
    size: 1.0,
    orbitRadius: 24,
    orbitSpeed: 0.1,
    textureType: 'gas'
  },
  {
    id: 'exp-glowtouch',
    title: 'GLOWTOUCH TECH',
    description: 'Junior Support Engineer. Resolved hosting, domain, and website issues. Troubleshot WordPress, PHP, MySQL. Assisted with DNS setup and migrations.',
    techStack: ['WordPress', 'PHP', 'MySQL', 'DNS'],
    role: 'Support Engineer',
    year: '08/2024',
    position: [-10, -5, -20],
    color: '#f43f5e', // Rose
    size: 1.1,
    orbitRadius: 32,
    orbitSpeed: 0.08,
    textureType: 'terrestrial'
  },
  {
    id: 'exp-vitvara',
    title: 'VITVARA TECH',
    description: 'Web Developer Intern. Developed responsive web applications using HTML, CSS, JavaScript, and React.js. Implemented scalable API functionalities.',
    techStack: ['HTML/CSS', 'JavaScript', 'React.js', 'APIs'],
    role: 'Intern',
    year: '01/2024',
    position: [15, 10, -10],
    color: '#06b6d4', // Cyan
    size: 1.3,
    orbitRadius: 40,
    orbitSpeed: 0.06,
    textureType: 'ice'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Frontend (React/Next)', level: 90, category: 'frontend' },
  { name: 'Backend (PHP/Node)', level: 85, category: 'backend' },
  { name: 'Database (MySQL)', level: 80, category: 'backend' },
  { name: 'Troubleshooting', level: 95, category: 'tools' },
  { name: 'API Development', level: 85, category: 'backend' },
  { name: 'Debugging', level: 90, category: 'tools' },
];

export const RESUME_DATA = {
  personal: {
    name: "PRAJWAL DL",
    contact: "+91 8105561638 | pdlkpt@gmail.com",
    linkedin: "linkedin.com/in/prajwal-d-l-118198370",
    portfolio: "pdl-portfolio.vercel.app",
    summary: "Ready to apply skills in web development, troubleshooting, and API development. Quick learner with strong problem-solving abilities, eager to contribute and grow in a dynamic role."
  },
  skills: [
    "Frontend Development", "Backend Development", "Multi-tasking", 
    "Quick Learner", "Software Debugging", "Software Troubleshooting"
  ],
  experience: [
    {
      role: "Freelancer",
      company: "Self-Employed",
      duration: "12/2024 - Present",
      location: "Mangalore, KA",
      details: [
        "Delivered real client solutions and experimental builds demonstrating UI/UX excellence and full-stack engineering.",
        "Analyzed user feedback to identify improvement areas."
      ]
    },
    {
      role: "Junior Support Engineer",
      company: "Glowtouch Technologies",
      duration: "08/2024 - 12/2024",
      location: "Mangalore, KA",
      details: [
        "Delivered live chat support, resolving hosting, domain, and website issues.",
        "Troubleshot WordPress, PHP, MySQL, and server-related problems.",
        "Assisted with DNS setup, website migrations, and email configurations."
      ]
    },
    {
      role: "Web Developer Intern",
      company: "Vitvara Technologies",
      duration: "01/2024 - 05/2024",
      location: "Mangalore, KA",
      details: [
        "Developed responsive web applications using HTML, CSS, JavaScript, and React.js.",
        "Implemented scalable API functionalities and optimized code performance."
      ]
    }
  ],
  education: [
    {
      degree: "Diploma: Full Stack Development",
      school: "KARNATAKA (GOVT) POLYTECHNIC",
      location: "Mangalore, KA",
      year: "05/2024"
    },
    {
      degree: "10th High School",
      school: "Milagres Highschool",
      location: "Mangalore",
      year: "05/2018"
    }
  ],
  certifications: [
    "Project Management Course, 2024, CodeNinja",
    "Java 11 Essentials, 2023, Infosys Springboard"
  ]
};