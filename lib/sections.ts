export const HOME_SECTIONS = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "oss", label: "Open source" },
  { id: "education", label: "Education" },
] as const;

export type HomeSectionId = (typeof HOME_SECTIONS)[number]["id"];

export const HOME_SECTION_IDS: readonly HomeSectionId[] = HOME_SECTIONS.map(
  (section) => section.id,
);

export const HOME_SECTION_ID = {
  work: "work",
  experience: "experience",
  oss: "oss",
  education: "education",
} as const satisfies Record<HomeSectionId, HomeSectionId>;

export const FEATURED_PROJECT_IDS = {
  vtb: "vtb",
  automoe: "automoe",
} as const;

export type FeaturedProjectId =
  (typeof FEATURED_PROJECT_IDS)[keyof typeof FEATURED_PROJECT_IDS];
