import "server-only";
import { getHuggingFaceSummary } from "./huggingface";
import {
  GITHUB_STATS_URL,
  PRIMARY_LINKS_DATA,
  PROFILE_LINKS_DATA,
  absoluteSiteUrl,
} from "./links";
import {
  ALL_PROJECTS,
  EDUCATION,
  EXPERIENCES,
  OPEN_SOURCE,
  PORTFOLIO,
} from "./portfolio";

export function renderProfileMarkdown(huggingface: string): string {
  const headerLinks = [...PRIMARY_LINKS_DATA, ...PROFILE_LINKS_DATA]
    .map(
      (link) =>
        `[${link.profileLabel ?? link.label}](${absoluteSiteUrl(link.href)})`,
    )
    .join(" · ");

  const projectsMarkdown = ALL_PROJECTS.map((project) => {
    const techTags = project.profileTech.map((t) => `\`${t}\``).join(" ");
    const projectLinks = project.links
      .map((link) => `[${link.label}](${absoluteSiteUrl(link.href)})`)
      .join(" · ");
    return [
      `### [${project.title}](${project.primaryUrl}) · ${project.year}`,
      `> ${project.description}.`,
      "",
      project.profileSummary,
      "",
      `${techTags} · ${projectLinks}`,
    ].join("\n");
  }).join("\n\n---\n\n");

  const experienceMarkdown = EXPERIENCES.map((item) => {
    const bullets = [...item.highlights, ...item.more]
      .map((bullet) => `- ${bullet}`)
      .join("\n");
    return [
      `### ${item.position}`,
      `**${item.company}** · ${item.fullDates} · ${item.location}`,
      "",
      bullets,
    ].join("\n");
  }).join("\n\n---\n\n");

  const openSourceMarkdown = OPEN_SOURCE.map((item) => {
    const changes = item.changes
      .map((change) => {
        const prs = change.prs
          .map((pr) => `[#${pr.number}](${pr.url})`)
          .join(" ");
        return `- ${change.text} ${prs}`;
      })
      .join("\n");
    return [
      `### [${item.project}](https://github.com/${item.repository})`,
      "",
      changes,
    ].join("\n");
  }).join("\n\n---\n\n");

  const formatCourses = (heading: string, courses: readonly string[]) =>
    [heading, ...courses.map((course) => `- ${course}`)].join("\n");

  return [
    `# ${PORTFOLIO.name}`,
    "",
    PORTFOLIO.headline,
    "",
    headerLinks,
    "",
    "---",
    "",
    `**${PORTFOLIO.tagline}**`,
    "",
    `- **Work:** ${PORTFOLIO.facts.work}`,
    `- **Study:** ${PORTFOLIO.facts.study}`,
    `- **Interests:** ${PORTFOLIO.facts.interests}`,
    `- **Current:** [${PORTFOLIO.facts.currentLabel}](${absoluteSiteUrl(PORTFOLIO.facts.currentPath)})`,
    `- **Hugging Face:** ${huggingface}`,
    `- **GitHub:** ${PORTFOLIO.githubRankLabel} · [GitHub stats](${GITHUB_STATS_URL})`,
    "",
    `Need a quick crash course on me? Check out my [resume](${absoluteSiteUrl("/resume.pdf")}).`,
    "",
    "---",
    "",
    "## Work",
    "",
    projectsMarkdown,
    "",
    "---",
    "",
    "## Experience",
    "",
    experienceMarkdown,
    "",
    "---",
    "",
    "## Open Source",
    "",
    openSourceMarkdown,
    "",
    "---",
    "",
    "## Education",
    "",
    `### ${EDUCATION.institution} · ${EDUCATION.years}`,
    EDUCATION.degrees,
    "",
    formatCourses("**Computer Science courses:**", EDUCATION.coursework.computerScience),
    "",
    formatCourses("**Physics courses:**", EDUCATION.coursework.physics),
    "",
    formatCourses("**Mathematics courses:**", EDUCATION.coursework.mathematics),
    "",
  ].join("\n");
}

export async function getProfileMarkdown() {
  return renderProfileMarkdown(await getHuggingFaceSummary());
}
