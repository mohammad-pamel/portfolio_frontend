import {
  getActiveResume,
  getActiveSkillCategories,
  getActiveSocialLinks,
  getProfile,
  getPublishedCertifications,
  getPublishedEducations,
  getPublishedExperiences,
  getPublishedProjects,
  getPublishedServices,
  getPublishedTestimonials,
} from "@/api/public.api";
import About from "@/components/sections/about";
import ContactSection from "@/components/sections/contact";
import EducationCertifications from "@/components/sections/education-certifications";
import Experience from "@/components/sections/experience";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import Services from "@/components/sections/services";
import Skills from "@/components/sections/skills";
import Testimonials from "@/components/sections/testimonials";
import { fallbackProfile } from "@/lib/fallback";
import { getResumeLinks } from "@/lib/resume";
import { computeVisibleSections } from "@/lib/sections";

export default async function HomePage() {
  // All requests run in parallel on the server and are cached (see apiClient.ts).
  const [
    profile,
    resume,
    categories,
    experiences,
    projects,
    educations,
    certifications,
    services,
    testimonials,
    socials,
  ] = await Promise.all([
    getProfile(),
    getActiveResume(),
    getActiveSkillCategories(),
    getPublishedExperiences(),
    getPublishedProjects(),
    getPublishedEducations(),
    getPublishedCertifications(),
    getPublishedServices(),
    getPublishedTestimonials(),
    getActiveSocialLinks(),
  ]);

  const current = profile ?? fallbackProfile;
  const resumeLinks = getResumeLinks(resume, current.resumeUrl);

  // Sections with no data are not rendered at all (and not linked in the navbar).
  const show = computeVisibleSections({
    profile,
    categories,
    projects,
    experiences,
    educations,
    certifications,
    services,
    testimonials,
  });

  return (
    <>
      <Hero profile={current} resume={resumeLinks} socials={socials} />
      {show.about && <About profile={current} categories={categories} resume={resumeLinks} />}
      {show.skills && <Skills categories={categories} />}
      {show.projects && <Projects projects={projects} />}
      {show.experience && <Experience items={experiences} />}
      {show.education && (
        <EducationCertifications educations={educations} certifications={certifications} />
      )}
      {show.services && <Services items={services} />}
      {show.reviews && <Testimonials items={testimonials} />}
      <ContactSection profile={current} socials={socials} />
    </>
  );
}
