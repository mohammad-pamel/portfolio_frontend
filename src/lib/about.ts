import { findSection, parseSections } from "@/lib/utils";
import type { CategorySkill, Profile, SkillCategoryGroup } from "@/types";

export interface Highlight {
  title: string;
  text: string;
}

export interface AboutData {
  intro: string[];
  quote: string | null;
  highlights: Highlight[];
  tags: string[];
  hasContent: boolean;
}

/** Turns the profile "about" text and skills into what the About section shows. */
export function buildAbout(
  profile: Profile,
  categories: SkillCategoryGroup[],
): AboutData {
  const parsed = parseSections(profile.about ?? profile.shortBio);

  const quoteSection = findSection(parsed.sections, /quote|tagline/i);
  const custom = findSection(parsed.sections, /highlight|values|what i do/i);
  const rest = parsed.sections.filter(
    (section) => section !== quoteSection && section !== custom,
  );

  const skills: CategorySkill[] = categories.flatMap((category) => category.skills);
  const featuredOnly = skills.filter((skill) => skill.isFeatured);
  const featured = (featuredOnly.length > 0 ? featuredOnly : skills).slice(0, 6);

  let highlights: Highlight[];
  if (custom && custom.bullets.length > 0) {
    highlights = custom.bullets.map((bullet) => {
      const [title, ...text] = bullet.split(/:\s+/);
      return { title, text: text.join(": ") };
    });
  } else {
    highlights = rest.map((section) => ({
      title: section.title,
      text: section.paragraphs[0] ?? section.bullets.slice(0, 3).join(", "),
    }));
    if (!findSection(rest, /skill/i) && featured.length > 0) {
      highlights.splice(1, 0, {
        title: "Skill set",
        text: featured.map((skill) => skill.name).join(", "),
      });
    }
  }
  highlights = highlights.slice(0, 6);

  return {
    intro: parsed.intro,
    quote: quoteSection ? (quoteSection.paragraphs[0] ?? quoteSection.bullets[0] ?? null) : null,
    highlights,
    tags: categories.map((category) => category.name).slice(0, 4),
    hasContent: parsed.intro.length > 0 || highlights.length > 0,
  };
}
