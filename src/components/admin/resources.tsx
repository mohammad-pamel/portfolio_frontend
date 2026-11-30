"use client";

// One config per backend module. The generic ResourceManager renders
// the table, the add/edit dialog and the delete action from these.

import { formatMonthYear, formatRange } from "@/lib/utils";
import type { Field } from "./form-fields";
import ResourceManager, { type ResourceConfig } from "./resource-manager";
import { Badge } from "./ui";

const flag = (value: boolean, yes: string, no: string) => (
  <Badge tone={value ? "accent" : "neutral"}>{value ? yes : no}</Badge>
);

const published = (value: boolean) => flag(value, "Published", "Hidden");
const active = (value: boolean) => flag(value, "Active", "Inactive");

const sortOrder: Field = {
  name: "sortOrder",
  label: "Sort order",
  type: "number",
  defaultValue: "0",
  hint: "Lower numbers appear first.",
};

// ---------------------------------------------------------------- skills
interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
}

const skillCategories: ResourceConfig<CategoryRow> = {
  title: "Skill categories",
  description: "Groups used on the Skills section, for example Frontend or Database.",
  singular: "category",
  endpoint: "/skill-categories",
  fields: [
    { name: "name", label: "Name", type: "text", required: true },
    { name: "slug", label: "Slug", type: "text", slugFrom: "name", hint: "Leave blank to generate from the name." },
    { name: "description", label: "Subtitle", type: "textarea", rows: 2, hint: "Shown under the category name on the site, for example UI & Interaction." },
    sortOrder,
    { name: "isActive", label: "Active", type: "checkbox", defaultValue: true },
  ],
  columns: [
    { header: "Name", cell: (row) => <span className="font-medium">{row.name}</span> },
    { header: "Slug", cell: (row) => row.slug },
    { header: "Status", cell: (row) => active(row.isActive) },
  ],
};

interface SkillRow {
  id: string;
  name: string;
  icon: string | null;
  isFeatured: boolean;
  isActive: boolean;
  category?: { name: string };
}

const skills: ResourceConfig<SkillRow> = {
  title: "Skills",
  description: "Icons appear automatically from the skill name (React, Next.js, PostgreSQL...).",
  singular: "skill",
  endpoint: "/skills",
  fields: [
    { name: "name", label: "Name", type: "text", required: true },
    {
      name: "categoryId",
      label: "Category",
      type: "select",
      required: true,
      optionsFrom: { endpoint: "/skill-categories", label: "name" },
    },
    {
      name: "icon",
      label: "Custom icon (optional)",
      type: "image",
      uploadFolder: "skills",
      wide: true,
      hint: "Leave this empty. The icon is picked automatically from the skill name (React, Next.js, PostgreSQL...). Upload one only if the icon does not show on the site.",
    },
    { name: "level", label: "Level (0 to 100)", type: "number" },
    sortOrder,
    { name: "isFeatured", label: "Featured (shown in About)", type: "checkbox" },
    { name: "isActive", label: "Active", type: "checkbox", defaultValue: true },
  ],
  columns: [
    { header: "Name", cell: (row) => <span className="font-medium">{row.name}</span> },
    { header: "Category", cell: (row) => row.category?.name ?? "" },
    {
      header: "Icon",
      cell: (row) =>
        row.icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={row.icon} alt="" className="size-6 object-contain" />
        ) : (
          <span className="text-muted">Auto</span>
        ),
    },
    { header: "Featured", cell: (row) => (row.isFeatured ? "Yes" : "") },
    { header: "Status", cell: (row) => active(row.isActive) },
  ],
};

// ---------------------------------------------------------------- career
interface ExperienceRow {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  isPublished: boolean;
}

const experience: ResourceConfig<ExperienceRow> = {
  title: "Experience",
  description: "Work history shown on the home page.",
  singular: "experience",
  endpoint: "/experiences",
  fields: [
    { name: "position", label: "Position", type: "text", required: true },
    { name: "company", label: "Company", type: "text", required: true },
    { name: "employmentType", label: "Employment type", type: "text", placeholder: "Full-time, Internship, Freelance" },
    { name: "location", label: "Location", type: "text" },
    { name: "startDate", label: "Start date", type: "date", required: true },
    { name: "endDate", label: "End date", type: "date", nullable: true, nullIf: "isCurrent" },
    { name: "isCurrent", label: "I currently work here", type: "checkbox" },
    { name: "companyLogo", label: "Company logo (optional)", type: "image", uploadFolder: "experience", wide: true },
    {
      name: "description",
      label: "Key responsibilities",
      type: "textarea",
      required: true,
      rows: 6,
      hint: "A short summary, then bullet lines starting with a dash. Add a last line like “Tech: Next.js, TypeScript” to show tech chips (minimum 10 characters).",
    },
    sortOrder,
    { name: "isPublished", label: "Published", type: "checkbox", defaultValue: true },
  ],
  columns: [
    { header: "Position", cell: (row) => <span className="font-medium">{row.position}</span> },
    { header: "Company", cell: (row) => row.company },
    { header: "Period", cell: (row) => formatRange(row.startDate, row.endDate, row.isCurrent) },
    { header: "Status", cell: (row) => published(row.isPublished) },
  ],
};

interface EducationRow {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  isPublished: boolean;
}

const education: ResourceConfig<EducationRow> = {
  title: "Education",
  description: "Shown in the Journey part of the home page.",
  singular: "education",
  endpoint: "/educations",
  fields: [
    { name: "degree", label: "Degree", type: "text", required: true },
    { name: "institution", label: "Institution", type: "text", required: true },
    { name: "fieldOfStudy", label: "Field of study", type: "text" },
    { name: "location", label: "Location", type: "text" },
    { name: "startDate", label: "Start date", type: "date", required: true },
    { name: "endDate", label: "End date", type: "date", nullable: true, nullIf: "isCurrent" },
    { name: "isCurrent", label: "Currently studying", type: "checkbox" },
    { name: "institutionLogo", label: "Institution logo (optional)", type: "image", uploadFolder: "education", wide: true },
    { name: "description", label: "Description", type: "textarea", rows: 4, hint: "A short paragraph. Lines starting with a dash become the course/topic list." },
    sortOrder,
    { name: "isPublished", label: "Published", type: "checkbox", defaultValue: true },
  ],
  columns: [
    { header: "Degree", cell: (row) => <span className="font-medium">{row.degree}</span> },
    { header: "Institution", cell: (row) => row.institution },
    { header: "Period", cell: (row) => formatRange(row.startDate, row.endDate, row.isCurrent) },
    { header: "Status", cell: (row) => published(row.isPublished) },
  ],
};

interface CertificationRow {
  id: string;
  name: string;
  issuingOrganization: string;
  issueDate: string | null;
  isPublished: boolean;
}

const certifications: ResourceConfig<CertificationRow> = {
  title: "Certificates",
  description: "Courses and credentials shown in the Journey part of the home page.",
  singular: "certificate",
  endpoint: "/certifications",
  fields: [
    { name: "name", label: "Certificate name", type: "text", required: true },
    { name: "issuingOrganization", label: "Issued by", type: "text", required: true },
    { name: "issueDate", label: "Issue date", type: "date", nullable: true },
    { name: "expiryDate", label: "Expiry date", type: "date", nullable: true, nullIf: "doesNotExpire" },
    { name: "doesNotExpire", label: "Does not expire", type: "checkbox", defaultValue: true },
    { name: "credentialId", label: "Credential ID", type: "text" },
    { name: "credentialUrl", label: "Credential URL", type: "text" },
    { name: "certificateImage", label: "Certificate image", type: "image", uploadFolder: "certificates", wide: true, hint: "Upload a JPG, PNG or WEBP of the certificate (max 5 MB)." },
    { name: "description", label: "Description", type: "textarea", rows: 3 },
    sortOrder,
    { name: "isPublished", label: "Published", type: "checkbox", defaultValue: true },
  ],
  columns: [
    { header: "Name", cell: (row) => <span className="font-medium">{row.name}</span> },
    { header: "Issued by", cell: (row) => row.issuingOrganization },
    { header: "Issued", cell: (row) => formatMonthYear(row.issueDate) },
    { header: "Status", cell: (row) => published(row.isPublished) },
  ],
};

// ---------------------------------------------------------------- services, testimonials
interface ServiceRow {
  id: string;
  title: string;
  slug: string;
  isFeatured: boolean;
  isPublished: boolean;
}

const services: ResourceConfig<ServiceRow> = {
  title: "Services",
  description: "What you offer, shown in the Services section.",
  singular: "service",
  endpoint: "/services",
  fields: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "slug", label: "Slug", type: "text", slugFrom: "title", hint: "Leave blank to generate from the title." },
    { name: "shortDescription", label: "Short description", type: "textarea", rows: 2 },
    { name: "description", label: "Description", type: "textarea", required: true, rows: 5, hint: "Minimum 10 characters." },
    { name: "image", label: "Service image (optional)", type: "image", uploadFolder: "services", wide: true },
    { name: "startingPrice", label: "Starting price (৳)", type: "number", nullable: true },
    sortOrder,
    { name: "isFeatured", label: "Featured", type: "checkbox" },
    { name: "isPublished", label: "Published", type: "checkbox", defaultValue: true },
  ],
  columns: [
    { header: "Title", cell: (row) => <span className="font-medium">{row.title}</span> },
    { header: "Slug", cell: (row) => row.slug },
    { header: "Status", cell: (row) => published(row.isPublished) },
  ],
};

interface TestimonialRow {
  id: string;
  clientName: string;
  company: string | null;
  rating: number | null;
  isPublished: boolean;
}

const testimonials: ResourceConfig<TestimonialRow> = {
  title: "Testimonials",
  description: "Client feedback. This is stored for later; it is not shown on the home page yet.",
  singular: "testimonial",
  endpoint: "/testimonials",
  fields: [
    { name: "clientName", label: "Client name", type: "text", required: true },
    { name: "clientPosition", label: "Position", type: "text" },
    { name: "company", label: "Company", type: "text" },
    { name: "clientImage", label: "Client photo (optional)", type: "image", uploadFolder: "testimonials", wide: true },
    { name: "message", label: "Message", type: "textarea", required: true, rows: 5, hint: "Minimum 10 characters." },
    { name: "rating", label: "Rating (1 to 5)", type: "number", nullable: true },
    sortOrder,
    { name: "isFeatured", label: "Featured", type: "checkbox" },
    { name: "isPublished", label: "Published", type: "checkbox", defaultValue: true },
  ],
  columns: [
    { header: "Client", cell: (row) => <span className="font-medium">{row.clientName}</span> },
    { header: "Company", cell: (row) => row.company ?? "" },
    { header: "Rating", cell: (row) => row.rating ?? "" },
    { header: "Status", cell: (row) => published(row.isPublished) },
  ],
};

// ---------------------------------------------------------------- social, categories, settings
interface SocialRow {
  id: string;
  platform: string;
  label: string | null;
  url: string;
  isActive: boolean;
}

const platforms = ["github", "linkedin", "facebook", "whatsapp", "twitter", "instagram", "youtube", "telegram"];

const socialLinks: ResourceConfig<SocialRow> = {
  title: "Social links",
  description: "Shown in the Contact section and the footer.",
  singular: "social link",
  endpoint: "/social-links",
  fields: [
    {
      name: "platform",
      label: "Platform",
      type: "select",
      required: true,
      options: platforms.map((value) => ({ value, label: value.charAt(0).toUpperCase() + value.slice(1) })),
    },
    { name: "label", label: "Label (optional)", type: "text" },
    { name: "url", label: "URL", type: "text", required: true, wide: true, hint: "For WhatsApp use https://wa.me/8801XXXXXXXXX" },
    sortOrder,
    { name: "isActive", label: "Active", type: "checkbox", defaultValue: true },
  ],
  columns: [
    { header: "Platform", cell: (row) => <span className="font-medium capitalize">{row.label ?? row.platform}</span> },
    { header: "URL", cell: (row) => <span className="break-all text-muted">{row.url}</span> },
    { header: "Status", cell: (row) => active(row.isActive) },
  ],
};

const projectCategories: ResourceConfig<CategoryRow> = {
  title: "Project categories",
  description: "Types of projects, for example Web App or Landing Page.",
  singular: "category",
  endpoint: "/project-categories",
  fields: skillCategories.fields,
  columns: skillCategories.columns,
};

interface SettingRow {
  id: string;
  key: string;
  value: unknown;
  description: string | null;
}

const siteSettings: ResourceConfig<SettingRow> = {
  title: "Site settings",
  description: "Free-form key and value pairs stored as JSON.",
  singular: "setting",
  endpoint: "/site-settings",
  fields: [
    { name: "key", label: "Key", type: "text", required: true, createOnly: true, hint: "Cannot be changed later." },
    { name: "description", label: "Description", type: "text" },
    { name: "value", label: "Value (JSON)", type: "json", required: true, rows: 6, hint: 'Valid JSON only, for example "My text", true, 12 or {"a": 1}.' },
  ],
  columns: [
    { header: "Key", cell: (row) => <span className="font-medium">{row.key}</span> },
    { header: "Value", cell: (row) => <code className="break-all text-xs text-muted">{JSON.stringify(row.value).slice(0, 80)}</code> },
    { header: "Description", cell: (row) => row.description ?? "" },
  ],
};

export const SkillCategoriesAdmin = () => <ResourceManager config={skillCategories} />;
export const SkillsAdmin = () => <ResourceManager config={skills} />;
export const ExperienceAdmin = () => <ResourceManager config={experience} />;
export const EducationAdmin = () => <ResourceManager config={education} />;
export const CertificationsAdmin = () => <ResourceManager config={certifications} />;
export const ServicesAdmin = () => <ResourceManager config={services} />;
export const TestimonialsAdmin = () => <ResourceManager config={testimonials} />;
export const SocialLinksAdmin = () => <ResourceManager config={socialLinks} />;
export const ProjectCategoriesAdmin = () => <ResourceManager config={projectCategories} />;
export const SiteSettingsAdmin = () => <ResourceManager config={siteSettings} />;
