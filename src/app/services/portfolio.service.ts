import { Injectable } from '@angular/core';

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  hackerrank: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface Project {
  id: number;
  name: string;
  company: string;
  tenure: string;
  tech: string;
  description: string;
  highlights: string[];
  type: string;
  impact: string;
  link?: string;
}

export interface Experience {
  role: string;
  company: string;
  tenure: string;
  highlights: string[];
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  category: string;
}

export interface Education {
  degree: string;
  institute: string;
  year: string;
  cgpa: string;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  // TODO: replace phone/email/links below with your real details
  private readonly personalInfo: PersonalInfo = {
    name: 'Veerendra',
    title: 'Java Full Stack Developer',
    subtitle: 'Fresher | Java, Spring Boot & React | Backend-focused Full Stack Development',
    location: 'Bengaluru, Karnataka, India',
    email: 'veerendramanvi3@gmail.com',
    phone: '+91 8749063839',
    github: 'https://github.com/veerendra-manv',
    linkedin: 'https://www.linkedin.com/in/veerendra-manvi/',
    hackerrank: 'https://www.hackerrank.com/profile/veerendramanvi3'
  };

  private readonly skills: { [key: string]: Skill[] } = {
    'Languages': [
      { name: 'Java', level: 80 },
      { name: 'Python', level: 70 },
      { name: 'SQL', level: 75 },
      { name: 'JavaScript', level: 65 }
    ],
    'Backend': [
      { name: 'Spring Boot', level: 65 },
      { name: 'Servlets & JSP', level: 75 },
      { name: 'JDBC', level: 75 },
      { name: 'REST APIs', level: 70 }
    ],
    'Frontend': [
      { name: 'React.js', level: 70 },
      { name: 'HTML5 / CSS3', level: 80 },
      { name: 'JavaScript (DOM)', level: 70 }
    ],
    'Database & Tools': [
      { name: 'MySQL', level: 75 },
      { name: 'Git & GitHub', level: 75 },
      { name: 'Postman', level: 75 },
      { name: 'JWT Authentication', level: 65 }
    ]
  };

  private readonly projects: Project[] = [
    {
      id: 1,
      name: 'UrbanEats',
      company: 'Personal Project',
      tenure: '2026',
      tech: 'Java | JSP | Servlets | JDBC | MySQL',
      description: 'Multi-role food ordering platform supporting customer, restaurant, and admin workflows.',
      highlights: [
        'Built multi-role architecture for customers, restaurant owners, and admins',
        'Implemented order placement, cart, and status-tracking flows using Servlets/JSP',
        'Designed relational schema in MySQL and integrated via JDBC',
        'Handled session-based authentication and role-based page access'
      ],
      type: 'Full Stack Web Application',
      impact: 'Core Portfolio Project',
      link: 'https://github.com/veerendra-manvi/UrbanEats'
    },
    {
      id: 2,
      name: 'Invoice Portal Pro',
      company: 'Personal Project',
      tenure: '2026',
      tech: 'React.js | PHP | MySQL | JWT',
      description: 'Invoice management portal with authenticated access and CRUD-based billing workflows.',
      highlights: [
        'Built a React.js frontend consuming a PHP REST backend',
        'Implemented JWT-based authentication for secure access',
        'Designed invoice CRUD operations backed by MySQL',
        'Created report-style presentations of the project for portfolio review'
      ],
      type: 'Full Stack Web Application',
      impact: 'Core Portfolio Project',
      link: 'https://github.com/veerendra-manvi/invoice_portal_pro'
    },
    {
      id: 3,
      name: 'Plutography — Client Website Development',
      company: 'Freelance (plutography.in)',
      tenure: '2026',
      tech: 'HTML | CSS | JavaScript',
      description: 'Freelance web development for a photography business, from requirements to deployed site.',
      highlights: [
        'Built and deployed a client-facing website end to end',
        'Worked directly with a client to translate requirements into a working site',
        'Handled hosting and basic maintenance post-launch'
      ],
      type: 'Freelance Web Development',
      impact: 'Live Client Project',
      link: 'https://plutography.in'
    }
  ];

  private readonly experience: Experience[] = [
    {
      role: 'Java Full Stack Trainee',
      company: 'Tap Academy',
      tenure: 'Jan 2026 – Jul 2026',
      highlights: [
        'Completed an intensive Java Full Stack training program covering core Java, Spring Boot, and MySQL',
        'Built full stack modules integrating backend services with frontend UI',
        'Practiced REST API design and database-backed CRUD workflows'
      ]
    },
    {
      role: 'Python Full Stack Intern',
      company: 'Edutainer',
      tenure: 'Feb 2026 – May 2026 (part-time, concurrent)',
      highlights: [
        'Worked on Python-based full stack development tasks during internship',
        'Gained exposure to backend logic, database integration, and frontend basics',
        'Collaborated on project tasks alongside Java Full Stack training'
      ]
    },
    {
      role: 'Freelance Web Developer',
      company: 'Plutography',
      tenure: '2026',
      highlights: [
        'Delivered a client website from requirements gathering through deployment',
        'Managed the project independently, end to end'
      ]
    }
  ];

  private readonly certifications: Certification[] = [
    {
      id: 1,
      title: 'Java Full Stack Development',
      issuer: 'Tap Academy',
      date: '2026',
      category: 'Full Stack'
    },
    {
      id: 2,
      title: 'Python Full Stack Development',
      issuer: 'Edutainer',
      date: '2026',
      category: 'Full Stack'
    },
    {
      id: 3,
      title: 'Problem Solving / HackerRank',
      issuer: 'HackerRank',
      date: '2026',
      category: 'DSA'
    },
    {
      id: 4,
      title: 'AI Tools & ChatGPT Workshop',
      issuer: 'be10X',
      date: '2026',
      category: 'AI Tools'
    }
  ];

  private readonly education: Education = {
    degree: 'B.E. Computer Science Engineering',
    institute: 'Government Engineering College, Raichur (VTU)',
    year: '2022 — 2026',
    cgpa: '7.6'
  };

  constructor() { }

  getPersonalInfo(): PersonalInfo {
    return this.personalInfo;
  }

  getSkills(): { [key: string]: Skill[] } {
    return this.skills;
  }

  getProjects(): Project[] {
    return this.projects;
  }

  getExperience(): Experience[] {
    return this.experience;
  }

  getCertifications(): Certification[] {
    return this.certifications;
  }

  getEducation(): Education {
    return this.education;
  }
}
