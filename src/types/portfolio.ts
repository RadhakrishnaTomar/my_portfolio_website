export interface NavItem {
  id: string;
  label: string;
}

export interface AchievementCard {
  label: string;
  value: string;
  description: string;
  iconName: "Briefcase" | "FolderGit2" | "Webhook" | "ServerCog";
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName:
    | "Code2"
    | "Server"
    | "Layout"
    | "Database"
    | "Layers"
    | "CloudCog"
    | "Wrench";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  designation: string;
  company: string;
  duration: string;
  project?: string;
  location?: string;
  isEditablePlaceholder?: boolean;
  responsibilities: string[];
  technologies?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  role: string;
  visualTheme: "chatwoot" | "petzai" | "famealie";
  screenshotPlaceholderLabel: string;
  technologies: string[];
  keyFeatures: string[];
  contributions: string[];
  contributionsEditableNote?: string;
}

export interface ApproachItem {
  id: string;
  title: string;
  description: string;
  iconName: "Sparkles" | "Puzzle" | "Network" | "TrendingUp";
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  completionYear: string;
  grade?: string;
  highlights?: string;
}

export interface ContactLink {
  id: "email" | "linkedin" | "github" | "location";
  label: string;
  value: string;
  href?: string;
  isPlaceholder: boolean;
}
