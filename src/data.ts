import profileJson from "./content/profile.json";
import experienceJson from "./content/experience.json";
import educationJson from "./content/education.json";
import skillsJson from "./content/skills.json";
import projectsJson from "./content/projects.json";
import socialJson from "./content/socialLinks.json";
import themeJson from "./content/themeSettings.json";
import type { L, LList } from "./lib";

export interface Img { src: string; small?: string; caption?: L }
export interface Dashboard { id: string; name: L; images: Img[]; problem: L; indicators: LList; features: LList; tech: string[] }
export interface Project {
  id: string; order: number; visible: boolean; featured: boolean; status: "published" | "inDevelopment" | "planned";
  categories: string[]; title: L; summary: L; description: L; privacyNote?: L; placeholderNote?: L; tech: string[];
  cover: string; coverSmall: string; gallery: Img[]; dashboards?: Dashboard[]; implemented?: LList; planned?: LList;
  links: { label: L; url: string }[];
}
export interface Experience { id: string; visible: boolean; company: string; location: L; role: L; period: L; showDuration: boolean; bullets: L[]; tech: string[] }
export interface Education { id: string; visible: boolean; status: "completed" | "inProgress"; period: L; title: L; institution: L; description: L }
export interface FutureStudy { id: string; visible: boolean; title: L; institution: L; period: L }
export interface Skill { name: string | L; status: "professional" | "learning" | "ownProject" }
export interface SkillCategory { id: string; icon: string; title: L; items: Skill[] }
export interface SocialLink { id: string; icon: string; label: L; display: string; url: string; primary?: boolean }

export const profile = profileJson as unknown as {
  name: string; fullName: string; title: string; role: L; location: L; photo: string; photoAlt: L; tagline: L; heroSummary: L;
  experienceDuration: L; mainTech: string[]; about: LList; aboutHighlights: { icon: string; label: L }[];
  languages: { name: L; level: L }[]; cv: { es: string | null; pt: string | null; en: string | null }; email: string;
};
export const experience = (experienceJson as unknown as Experience[]).filter((e) => e.visible);
export const education = {
  items: (educationJson.items as unknown as Education[]).filter((e) => e.visible),
  future: (educationJson.future as unknown as FutureStudy[]).filter((e) => e.visible),
};
export const skills = (skillsJson as unknown as { categories: SkillCategory[] }).categories;
export const projectCategories = (projectsJson as unknown as { categories: { id: string; label: L }[] }).categories;
export const projects = (projectsJson as unknown as { projects: Project[] }).projects.filter((p) => p.visible).sort((a, b) => a.order - b.order);
export const socialLinks = (socialJson as unknown as { links: SocialLink[]; mailSubject: L }).links.filter((l) => l.url.trim() !== "");
export const mailSubject = (socialJson as unknown as { mailSubject: L }).mailSubject;
export const themeSettings = themeJson as unknown as {
  defaultTheme: string; defaultAccent: string; defaultLanguage: string;
  themes: { id: string; label: L }[]; accents: { id: string; dark: string; light: string; label: L }[];
};

export const dashboardCount = projects.reduce((n, p) => n + (p.dashboards?.length ?? 0), 0);
