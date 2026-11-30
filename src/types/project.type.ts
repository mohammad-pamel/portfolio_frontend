import type { ProjectSkill } from "./skill.type";

export interface ProjectImage {
  id: string;
  url: string;
  altText: string | null;
  sortOrder: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string;
  thumbnail: string | null;
  liveUrl: string | null;
  frontendGithubUrl: string | null;
  backendGithubUrl: string | null;
  startDate: string | null;
  endDate: string | null;
  isFeatured: boolean;
  categories: { id: string; name: string; slug: string }[];
  skills: ProjectSkill[];
  galleryImages: ProjectImage[];
}
