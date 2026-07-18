// Re-exports project data with field aliases expected by UI components.
// sector ← category, tagline ← description, coverScreenshot ← screenshots[0]
import { projects as raw, type Project } from "@/data/projects";

export interface ProjectWithAliases extends Project {
  sector: string;
  tagline: string;
  coverScreenshot: string;
}

export const PROJECTS: ProjectWithAliases[] = raw.map((p) => ({
  ...p,
  sector: p.category,
  tagline: p.description,
  // Prefer the explicit home-screen cover; fall back to the first screenshot.
  coverScreenshot: p.coverScreenshot ?? p.screenshots[0],
}));

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);
