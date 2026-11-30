import {
  getActiveSkillCategories,
  getProfile,
  getPublishedCertifications,
  getPublishedEducations,
  getPublishedExperiences,
  getPublishedProjects,
  getPublishedServices,
  getPublishedTestimonials,
} from "@/api/public.api";
import { buildAbout } from "@/lib/about";
import { fallbackProfile } from "@/lib/fallback";
import type {
  Certification,
  Education,
  Experience,
  Profile,
  Project,
  Service,
  SkillCategoryGroup,
  Testimonial,
} from "@/types";

export type SectionKey =
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "education"
  | "services"
  | "reviews";

export type VisibleSections = Record<SectionKey, boolean>;

interface SectionData {
  profile: Profile | null;
  categories: SkillCategoryGroup[];
  projects: Project[];
  experiences: Experience[];
  educations: Education[];
  certifications: Certification[];
  services: Service[];
  testimonials: Testimonial[];
}

/** A section is shown only when it has something to show. Hero and Contact are always shown. */
export function computeVisibleSections(data: SectionData): VisibleSections {
  return {
    about: buildAbout(data.profile ?? fallbackProfile, data.categories).hasContent,
    skills: data.categories.some((category) => category.skills.length > 0),
    projects: data.projects.length > 0,
    experience: data.experiences.length > 0,
    education: data.educations.length > 0 || data.certifications.length > 0,
    services: data.services.length > 0,
    reviews: data.testimonials.length > 0,
  };
}

/** Used by the navbar and footer. Requests are cached, so this adds no extra load. */
export async function getVisibleSections(): Promise<VisibleSections> {
  const [
    profile,
    categories,
    projects,
    experiences,
    educations,
    certifications,
    services,
    testimonials,
  ] = await Promise.all([
    getProfile(),
    getActiveSkillCategories(),
    getPublishedProjects(),
    getPublishedExperiences(),
    getPublishedEducations(),
    getPublishedCertifications(),
    getPublishedServices(),
    getPublishedTestimonials(),
  ]);

  return computeVisibleSections({
    profile,
    categories,
    projects,
    experiences,
    educations,
    certifications,
    services,
    testimonials,
  });
}

/** Keeps only the links whose section is visible. Links without a section always stay. */
export function filterLinks<T extends { section?: SectionKey }>(
  links: T[],
  visible: VisibleSections,
) {
  return links.filter((link) => !link.section || visible[link.section]);
}
