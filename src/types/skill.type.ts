export interface Skill {
  id: string;
  name: string;
  icon: string | null;
  level: number;
  isFeatured: boolean;
  category: { id: string; name: string; slug: string };
}

export interface ProjectSkill {
  id: string;
  name: string;
  icon: string | null;
}

// A skill as returned inside /skill-categories/active
export interface CategorySkill {
  id: string;
  name: string;
  icon: string | null;
  level: number;
  isFeatured: boolean;
}

export interface SkillCategoryGroup {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sortOrder: number;
  skills: CategorySkill[];
}
