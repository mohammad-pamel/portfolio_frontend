import { apiGet } from "@/lib/apiClient";
import type {
  Certification,
  Education,
  Experience,
  Profile,
  Project,
  Resume,
  Service,
  Skill,
  SocialLink,
  SkillCategoryGroup,
  Testimonial,
} from "@/types";

export const getProfile = () => apiGet<Profile>("/profile", ["profile"]);

export const getActiveResume = () =>
  apiGet<Resume>("/resumes/active", ["resume"]);

export const getActiveSocialLinks = async () =>
  (await apiGet<SocialLink[]>("/social-links/active", ["social"])) ?? [];

export const getActiveSkills = async () =>
  (await apiGet<Skill[]>("/skills/active", ["skills"])) ?? [];

export const getPublishedExperiences = async () =>
  (await apiGet<Experience[]>("/experiences/published", ["experience"])) ?? [];

export const getPublishedEducations = async () =>
  (await apiGet<Education[]>("/educations/published", ["education"])) ?? [];

export const getPublishedCertifications = async () =>
  (await apiGet<Certification[]>("/certifications/published", [
    "certifications",
  ])) ?? [];

export const getPublishedServices = async () =>
  (await apiGet<Service[]>("/services/published", ["services"])) ?? [];

export const getPublishedProjects = async () =>
  (await apiGet<Project[]>("/projects/published", ["projects"])) ?? [];

export const getProjectBySlug = (slug: string) =>
  apiGet<Project>(`/projects/slug/${encodeURIComponent(slug)}`, ["projects"]);

export const getActiveSkillCategories = async () =>
  (await apiGet<SkillCategoryGroup[]>("/skill-categories/active", ["skills"])) ?? [];

export const getPublishedTestimonials = async () =>
  (await apiGet<Testimonial[]>("/testimonials/published", ["testimonials"])) ?? [];
