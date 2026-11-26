import {
  AchievementCard,
  ApproachItem,
  ContactLink,
  EducationItem,
  ExperienceItem,
  NavItem,
  ProjectItem,
  SkillCategory,
} from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const PERSONAL_INFO = {
  initials: "RT",
  fullName: "Radhakrishna Tomar",
  shortSubtitle: "Software Engineer",
  professionalTitle: "Software Engineer | Ruby on Rails Developer",
  experienceBadge: "3+ Years Experience",
  availabilityStatus: "Open to Backend & Full-Stack Rails Roles",
  heroHeading: "Hi, I'm Radhakrishna Tomar",
  heroHeadline:
    "Ruby on Rails Developer Building Scalable & Reliable Web Applications.",
  heroDescription:
    "I'm a Software Engineer with 3+ years of experience transforming ideas into powerful web applications. I specialize in Ruby on Rails, REST APIs, database architecture, and backend engineering.",
  careerObjective:
    "To work with innovative teams and product-based companies where I can contribute my Ruby on Rails expertise, solve real-world engineering challenges, and continue growing as a Software Engineer.",
  resumePath: "/Radhakrishna_Tomar_Resume.pdf",
  resumeFileName: "Radhakrishna_Tomar_Resume.pdf",
  location: "India",
  // Replace with your actual image path in /public (e.g. "/profile.jpg") when ready
  profileImageUrl: "",
};

export const ABOUT_DATA = {
  heading: "About Me",
  subheading: "Passionate About Building Meaningful Digital Experiences.",
  paragraphs: [
    "I'm a Ruby on Rails Developer with 3+ years of professional experience in designing, developing, and maintaining web applications.",
    "Throughout my professional journey, I've worked on different types of projects, from business management platforms to appointment booking systems and customized communication solutions.",
    "My core strength is backend development, where I enjoy implementing complex business logic, developing RESTful APIs, integrating third-party services, and building reliable application architectures.",
    "I believe in continuous learning, collaboration, clean code, and solving problems through practical engineering solutions.",
  ],
  achievements: [
    {
      value: "3+ Years",
      label: "Professional Experience",
      description: "Building production Ruby on Rails web applications and APIs.",
      iconName: "Briefcase",
    },
    {
      value: "4+ Projects",
      label: "Projects Completed",
      description: "Across communication platforms, booking systems, and SaaS.",
      iconName: "FolderGit2",
    },
    {
      value: "REST APIs",
      label: "API Development",
      description: "Secure, versioned, and well-structured backend endpoints.",
      iconName: "Webhook",
    },
    {
      value: "Backend",
      label: "Backend Engineering",
      description: "Database modeling, background jobs, auth, and integrations.",
      iconName: "ServerCog",
    },
  ] as AchievementCard[],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    iconName: "Code2",
    skills: ["Ruby", "JavaScript", "Java (Core)", "HTML5", "CSS3"],
  },
  {
    id: "backend",
    title: "Backend Development",
    iconName: "Server",
    skills: [
      "Ruby on Rails",
      "RESTful APIs",
      "MVC Architecture",
      "ActiveRecord",
      "Authentication",
      "Authorization",
      "Background Jobs",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    iconName: "Layout",
    skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "jQuery", "AJAX", "HAML"],
  },
  {
    id: "databases",
    title: "Databases",
    iconName: "Database",
    skills: [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Database Design",
      "Query Optimization",
    ],
  },
  {
    id: "libraries",
    title: "Libraries & Frameworks",
    iconName: "Layers",
    skills: [
      "Devise",
      "ActiveAdmin",
      "Sidekiq",
      "Redis",
      "RSpec",
      "FactoryBot",
      "Pundit",
      "CanCanCan",
      "Active Storage",
    ],
  },
  {
    id: "integrations",
    title: "Integrations & Services",
    iconName: "CloudCog",
    skills: [
      "AWS S3",
      "MinIO",
      "Plivo",
      "AWS SNS",
      "SMTP",
      "JWT",
      "OAuth2",
      "Payment Gateway Integrations",
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    iconName: "Wrench",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Sublime Text", "Jira"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "glintsys",
    designation: "Ruby on Rails Developer",
    company: "GlintSys / GlintSys WebTech Pvt. Ltd.",
    duration: "[Editable: Start Date – Present]",
    project: "Chatwoot Customization",
    location: "India",
    isEditablePlaceholder: false,
    responsibilities: [
      "Worked on customizing the Chatwoot platform based on project requirements.",
      "Worked with Ruby on Rails backend functionality.",
      "Implemented and modified application features.",
      "Worked with existing codebases and business requirements.",
      "Focused on maintaining application functionality and improving existing implementations.",
    ],
    technologies: ["Ruby on Rails", "Ruby", "JavaScript", "PostgreSQL", "Redis"],
  },
  {
    id: "previous-experience",
    designation: "[Editable: Previous Role Title — e.g., Ruby on Rails Developer]",
    company: "[Editable: Previous Company Name]",
    duration: "[Editable: Start Date – End Date]",
    location: "India",
    isEditablePlaceholder: true,
    responsibilities: [
      "[Editable: Add your key backend development responsibilities and deliverables.]",
      "[Editable: Add RESTful API, database design, or third-party integration work.]",
      "[Editable: Add team collaboration, testing, or deployment details.]",
    ],
    technologies: ["Ruby on Rails", "PostgreSQL", "REST APIs"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "chatwoot-customization",
    title: "Chatwoot Customization",
    subtitle: "Customer Communication Platform",
    shortDescription:
      "Worked on customizing the Chatwoot platform to support project-specific requirements and improve existing application functionality.",
    fullDescription:
      "Customized an existing open-source Chatwoot Ruby on Rails codebase to align with specific business workflows, extending backend behavior while preserving core platform stability.",
    role: "Ruby on Rails Developer",
    visualTheme: "chatwoot",
    screenshotPlaceholderLabel: "Replaceable Screenshot: Chatwoot Workspace Preview",
    technologies: ["Ruby on Rails", "Ruby", "JavaScript", "PostgreSQL", "Redis"],
    keyFeatures: [
      "Custom platform behavior tailored to project requirements",
      "Backend Rails feature extensions and workflow adjustments",
      "Integration with existing Chatwoot models, controllers, and services",
    ],
    contributions: [
      "Worked on customizing the Chatwoot platform based on project requirements.",
      "Worked with Ruby on Rails backend functionality.",
      "Implemented and modified application features within the existing codebase.",
      "Focused on maintaining application stability and improving existing implementations.",
    ],
    contributionsEditableNote:
      "Editable in src/data/portfolio.ts — add specific customized modules or PR highlights as needed.",
  },
  {
    id: "petzai",
    title: "Petzai – Pet Service Booking Platform",
    subtitle: "Multi-Provider Booking & Scheduling System",
    shortDescription:
      "A platform connecting pet owners with pet service providers, including pet hotels and groomers, with calendar scheduling, payments, and notifications.",
    fullDescription:
      "Full-featured backend platform powering pet service discovery, provider and employee management, calendar-based appointment booking, cloud media storage, and multi-channel SMS/email notifications.",
    role: "Ruby on Rails Developer",
    visualTheme: "petzai",
    screenshotPlaceholderLabel: "Replaceable Screenshot: Petzai Booking & Calendar Preview",
    technologies: [
      "Ruby on Rails",
      "PostgreSQL",
      "AWS S3",
      "MinIO",
      "Plivo",
      "AWS SNS",
      "SMTP",
      "REST APIs",
    ],
    keyFeatures: [
      "Service provider management",
      "Pet service management",
      "Appointment booking & calendar-based scheduling",
      "Employee management",
      "Payment integration",
      "AWS S3 / MinIO file uploads",
      "SMS and email notifications",
    ],
    contributions: [
      "Developed RESTful APIs.",
      "Implemented authentication and authorization.",
      "Worked on service management modules.",
      "Developed appointment booking functionality.",
      "Integrated file upload services (AWS S3 / MinIO).",
      "Integrated SMS and email notification services (Plivo, AWS SNS, SMTP).",
    ],
  },
  {
    id: "famealie",
    title: "Famealie – Family Meal Planning Platform",
    subtitle: "Collaborative Meal Scheduling & Reminders",
    shortDescription:
      "A family meal planning platform that helps family owners, family members, and vendors coordinate meal schedules, shopping reminders, and subscriptions.",
    fullDescription:
      "Backend system orchestrating family groups, vendor catalogs, recurring meal schedules, automated shopping reminders via Sidekiq background workers, and subscription lifecycle notifications.",
    role: "Ruby on Rails Developer",
    visualTheme: "famealie",
    screenshotPlaceholderLabel: "Replaceable Screenshot: Famealie Meal Planner Preview",
    technologies: [
      "Ruby on Rails",
      "PostgreSQL",
      "Sidekiq",
      "Redis",
      "ActiveAdmin",
      "RSpec",
      "REST APIs",
    ],
    keyFeatures: [
      "Family owner and member management",
      "Vendor management",
      "Meal scheduling & shopping reminders",
      "Email and in-app notifications",
      "Background job processing",
      "Subscription reminders",
    ],
    contributions: [
      "Developed notification functionality and implemented email templates.",
      "Worked on recurring background jobs using Sidekiq.",
      "Developed scheduled reminder functionality.",
      "Worked on vendor management features.",
      "Implemented subscription reminder functionality.",
      "Worked with Apple receipt verification.",
    ],
  },
];

export const DEVELOPMENT_APPROACH: ApproachItem[] = [
  {
    id: "clean-code",
    title: "Clean Code",
    description: "Writing maintainable, readable, and reusable code.",
    iconName: "Sparkles",
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    description:
      "Breaking complex business requirements into practical solutions.",
    iconName: "Puzzle",
  },
  {
    id: "scalable-architecture",
    title: "Scalable Architecture",
    description: "Building efficient backend systems and reliable APIs.",
    iconName: "Network",
  },
  {
    id: "continuous-learning",
    title: "Continuous Learning",
    description:
      "Improving technical knowledge and exploring modern technologies.",
    iconName: "TrendingUp",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "Medicaps University",
    completionYear: "2023",
    grade: "CGPA: 8.0",
    highlights:
      "Postgraduate specialization in software engineering, database systems, and web application development.",
  },
  {
    id: "bsc",
    degree: "Bachelor of Science in Computer Science (B.Sc. CS)",
    institution: "Devi Ahilya Vishwavidyalaya (DAVV), Indore",
    completionYear: "2021",
    highlights:
      "Core foundation in computer science, data structures, object-oriented programming, and relational databases.",
  },
];

// Update these values with your real links; when a valid URL/email is set,
// set `isPlaceholder: false` and provide `href` (e.g. "mailto:you@example.com").
export const CONTACT_LINKS: ContactLink[] = [
  {
    id: "email",
    label: "Email",
    value: "[ADD YOUR PROFESSIONAL EMAIL]",
    isPlaceholder: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "[ADD YOUR LINKEDIN PROFILE]",
    isPlaceholder: true,
  },
  {
    id: "github",
    label: "GitHub",
    value: "[ADD YOUR GITHUB PROFILE]",
    isPlaceholder: true,
  },
  {
    id: "location",
    label: "Location",
    value: "India",
    isPlaceholder: false,
  },
];
