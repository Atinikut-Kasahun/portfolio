import fs from 'fs';
import path from 'path';

const CONFIG_PATH = path.join(process.cwd(), 'data', 'siteConfig.json');

export interface Project {
  id: string;
  year: string;
  title: string;
  link: string;
  description: string;
  tech: string[];
  image: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export interface Experience {
  id: string;
  date: string;
  title: string;
  company: string;
  description: string;
  tech: string[];
  link?: string;
}

export interface SiteConfig {
  projects: Project[];
  experience: Experience[];
  socialLinks: SocialLink[];
  resumePath: string;
  resumeOriginalName?: string;
  footerText: string;
  about: string;
  name: string;
  title: string;
  tagline: string;
}

export function readConfig(): SiteConfig {
  const raw = fs.readFileSync(CONFIG_PATH, 'utf-8');
  return JSON.parse(raw) as SiteConfig;
}

export function writeConfig(config: SiteConfig): void {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf-8');
}
