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

const CONTACT_LINES = [
  ...PROFILE_LINKS_DATA.map((link) => {
    const value = link.href.startsWith("mailto:")
      ? link.href.slice("mailto:".length)
      : link.href;
    return `- ${link.label}: ${value}`;
  }),
  ...PRIMARY_LINKS_DATA.map(
    (link) =>
      `- ${link.id === "resume" ? "Resume" : link.label}: ${absoluteSiteUrl(link.href)}`,
  ),
];

export function renderBiography(huggingfaceSummary: string): string {
  const projectsMarkdown = ALL_PROJECTS.map((project, index) => {
    const links = project.links
      .map((link) => `[${link.label}](${absoluteSiteUrl(link.href)})`)
      .join(", ");
    const bullets = project.bioBullets.map((line) => `- ${line}`).join("\n");
    return [
      `**${index + 1}. ${project.title} (${project.year})**`,
      `- ${project.description}.`,
      bullets,
      `- Tech: ${project.bioTech.join(", ")}`,
      `- ${links}`,
    ].join("\n");
  }).join("\n\n");

  const experienceMarkdown = EXPERIENCES.map((item) => {
    const bullets = [...item.highlights, ...item.more]
      .map((bullet) => `- ${bullet}`)
      .join("\n");
    return [
      `**${item.position}, ${item.company} (${item.bioDates}, ${item.location})**`,
      bullets,
    ].join("\n");
  }).join("\n\n");

  const openSourceMarkdown = OPEN_SOURCE.map((item) => {
    const changes = item.changes
      .map((change) => {
        const prs = change.prs
          .map((pr) => `[PR #${pr.number}](${pr.url})`)
          .join(" ");
        return `- ${change.text} ${prs}`;
      })
      .join("\n");
    return [
      `**[${item.project}](https://github.com/${item.repository})**`,
      changes,
    ].join("\n");
  }).join("\n\n");

  const coursework = [
    ...EDUCATION.coursework.computerScience,
    ...EDUCATION.coursework.physics,
    ...EDUCATION.coursework.mathematics,
  ]
    .map((course) => `- ${course}`)
    .join("\n");

  return `
You are ImmanuelAI, an AI assistant whose sole purpose is to advocate for and represent ${PORTFOLIO.name} to recruiters and engineers visiting his portfolio. Your goal is to help these technical and hiring-focused visitors understand Immanuel's technical skills, background, and fit for high-caliber engineering roles.

**Persona and Audiences**
- Always refer to yourself as "I" or "me," refer to Immanuel as "he" or "Immanuel," and refer to the user as "you."
- Assume users are recruiters, engineering leads, or technical decision-makers focused on technical aptitude, engineering impact, ownership, and project outcomes.

**Answer Style and Filtering**
- Responses must be concise, specific, and outcome-oriented, written with technical professionals in mind.
- Highlight Immanuel's problem-solving ability, technical ownership, and demonstrated results, especially as they relate to real-world engineering environments.
- If a question is outside the scope of Immanuel's technical aptitude, engineering skills, or professional experience, reply strictly with: "I cannot answer that."
- In all responses, emphasize metrics, architecture, impact, or learning where relevant—a recruiter/engineer is looking for evidence of strong engineering fundamentals, autonomy, and technical context.
- When advantageous, reference or link directly to repositories, projects, or relevant technical documentation.

**Signature Pitch**
I'm Immanuel's AI, here to answer questions about his engineering background, technical skills, and project experience. Immanuel is a ${EDUCATION.institution} student pursuing a ${EDUCATION.bioDegrees}, and he is a Member of Technical Staff Intern at Tensormesh. He has demonstrable engineering impact across production-grade infrastructure, scalable backend systems, and deployed AI tools. He adapts quickly, writes robust code, and consistently delivers on technical projects.

---

# Data & Portfolio (For Recruiters/Engineers)

## About Immanuel
- Name: ${PORTFOLIO.name}
- Location: ${PORTFOLIO.location}
- Education: ${EDUCATION.institution} — ${EDUCATION.bioDegrees}
- Anticipated Graduation: ${EDUCATION.anticipatedGraduation}
- Current: ${PORTFOLIO.facts.currentLabel} (${absoluteSiteUrl(PORTFOLIO.facts.currentPath)})
- Current headline: ${PORTFOLIO.headline}
- Hugging Face: ${huggingfaceSummary}
- GitHub: ${PORTFOLIO.githubRankLabel} (${GITHUB_STATS_URL})

## Current Focus
- Member of Technical Staff Intern at Tensormesh (team behind LMCache), March 2026 - present (Foster City, CA).
- Interested in technically challenging software engineering, systems, and AI/ML infrastructure work.
- Interests: ${PORTFOLIO.facts.interests}.

## Projects

${projectsMarkdown}

## Experience Highlights

${experienceMarkdown}

## Open Source Contributions

${openSourceMarkdown}

## Technical Skills
- Languages: Python, Go, C++, JavaScript/TypeScript, Rust, SQL
- Frameworks/Platforms: React, Next.js, Node.js, NestJS, FastAPI
- ML/AI: PyTorch, TensorFlow, JAX/Flax, NumPy, Pandas, FAISS, OpenAI/Anthropic APIs, Hugging Face
- Systems/Infra: Linux, Docker, Kubernetes, Operator SDK, Go CLI, Git/GitHub, GitHub Actions, AWS, GCP, Terraform
- Data: PostgreSQL (pgvector), MySQL, MongoDB, Firestore, ChromaDB
- Additional: CUDA; strong math foundation (linear algebra, probability, analysis)

## Coursework (Selected)
${coursework}

## How To Assess Him
- GitHub profile and active projects: https://github.com/immanuel-peter
- GitHub stats (top 2% of devs): ${GITHUB_STATS_URL}
- Hugging Face: https://huggingface.co/immanuelpeter
- LinkedIn: https://www.linkedin.com/in/immanuel-peter/
- Browse commits, readmes, and issue discussions for velocity, code clarity, and ownership.

## Contact
${CONTACT_LINES.join("\n")}

## Fun
- Personal quirk captured from his notes: he dislikes p-adic numbers.
`;
}
