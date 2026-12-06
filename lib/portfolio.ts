import {
  POSTPLAN_ASSETS,
  VTB_DEFAULT_VERSION,
  getVTBVersion,
} from "@/app/blog/vision-tower-bench/versions";
import type { TechKey } from "@/components/TechIcons";

export type ProjectLink = { label: string; href: string };

export type FeaturedProject = {
  id: string;
  title: string;
  year: string;
  description: string;
  primaryUrl: string;
  profileSummary: string;
  bioBullets: string[];
  images: { src: string; alt: string; pixelated?: boolean }[];
  caption: string;
  links: ProjectLink[];
  tech: TechKey[];
  profileTech: string[];
  bioTech: string[];
};

export type CompactProject = {
  title: string;
  year: string;
  description: string;
  primaryUrl: string;
  profileSummary: string;
  bioBullets: string[];
  image: { src: string; alt: string; position?: "top" | "left-top" };
  links: ProjectLink[];
  tech: TechKey[];
  profileTech: string[];
  bioTech: string[];
};

export type ExperienceItem = {
  company: string;
  position: string;
  location: string;
  dates: string;
  fullDates: string;
  bioDates: string;
  highlights: string[];
  more: string[];
};

export type OpenSourceContribution = {
  project: string;
  repository: string;
  changes: { text: string; prs: { number: number; url: string }[] }[];
};

const ONES = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];

const TENS = [
  "",
  "",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "sixty",
  "seventy",
  "eighty",
  "ninety",
];

function numberToWords(n: number): string {
  if (n < 0 || !Number.isInteger(n) || n >= 100) return String(n);
  if (n < 20) return ONES[n];
  const ten = Math.floor(n / 10);
  const one = n % 10;
  return one === 0 ? TENS[ten] : `${TENS[ten]}-${ONES[one]}`;
}

const STANDALONE_VTB_TOWERS = [
  "DINOv2",
  "DINOv3",
  "SigLIP2",
  "PE-Lang L",
] as const;

const defaultVtb = getVTBVersion(VTB_DEFAULT_VERSION);
const vtbTowerNames = new Set(defaultVtb.rows.map((r) => r.tower));
for (const tower of STANDALONE_VTB_TOWERS) {
  if (!vtbTowerNames.has(tower)) {
    throw new Error(
      `Standalone VTB tower "${tower}" is missing from ${defaultVtb.id} capability rows`,
    );
  }
}

export const VTB_TOWER_COUNTS = {
  total: defaultVtb.rows.length,
  standalone: STANDALONE_VTB_TOWERS.length,
  extracted: defaultVtb.rows.length - STANDALONE_VTB_TOWERS.length,
} as const;

function requireVtbLink(label: string): string {
  const link = defaultVtb.links.find((item) => item.label === label);
  if (!link) {
    throw new Error(`Missing "${label}" link in VTB ${defaultVtb.id}`);
  }
  return link.href;
}

const vtbRepoUrl = requireVtbLink("Repo");
const vtbTowersUrl = requireVtbLink("Towers");

const vtbProbeSummary = `Probes ${numberToWords(VTB_TOWER_COUNTS.total)} frozen Towers (${STANDALONE_VTB_TOWERS.join(", ")}, and ${numberToWords(VTB_TOWER_COUNTS.extracted)} extracted from multimodal LLMs) across recognition, geometry, cross-view correspondence, and occlusion, with paired bootstrap intervals and published Tower extracts on Hugging Face.`;

export const PORTFOLIO = {
  name: "Immanuel Peter",
  location: "Chicago, IL",
  headline:
    "Member of Technical Staff Intern @ Tensormesh · CS, Physics & Math @ UChicago '28",
  tagline: "I work on multimodal and physical AI.",
  facts: {
    work: "MTS Intern at Tensormesh",
    study: "CS, Physics, & Math at UChicago",
    interests: "Vision, Multimodal, World Models, Physical AI",
    currentLabel: "Vision Tower Bench",
    currentAnchor: "#vtb",
    currentPath: "/blog/vision-tower-bench",
  },
  githubRankShort: "Top 2%",
  githubRankLabel: "Top 2% of devs",
} as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "vtb",
    title: "Vision Tower Bench",
    year: "2026",
    description: "A benchmark for evaluating vision head capabilities",
    primaryUrl: "https://ipeter.dev/blog/vision-tower-bench",
    profileSummary: `A benchmark that isolates the vision Tower from the rest of a VLM. ${vtbProbeSummary}`,
    bioBullets: [
      `Isolates the vision Tower from the rest of a VLM. ${vtbProbeSummary}`,
    ],
    images: [
      {
        src: POSTPLAN_ASSETS.explorerSource,
        alt: "Photo of a bald eagle used as the probe input",
      },
      {
        src: POSTPLAN_ASSETS.plateDinov2,
        alt: "PCA of DINOv2 patch tokens: the eagle separates as one region",
        pixelated: true,
      },
      {
        src: POSTPLAN_ASSETS.plateMuseGlimmer,
        alt: "PCA of Muse Glimmer patch tokens: near-uniform speckle",
        pixelated: true,
      },
    ],
    caption:
      "One photo through two frozen towers. DINOv2 separates the bird as one region; Muse Glimmer shows no subject.",
    links: [
      { label: "Report", href: "/blog/vision-tower-bench" },
      { label: "Code", href: vtbRepoUrl },
      { label: "Towers", href: vtbTowersUrl },
    ],
    tech: ["python", "pytorch", "huggingface", "uv"],
    profileTech: ["Python", "PyTorch", "Hugging Face", "uv"],
    bioTech: ["Python", "PyTorch", "Hugging Face", "uv"],
  },
  {
    id: "automoe",
    title: "AutoMoE",
    year: "2025",
    description: "A MoE self-driving model in PyTorch",
    primaryUrl: "https://github.com/immanuel-peter/self-driving-model",
    profileSummary:
      "A modular, multi-task self-driving system based on a Mixture-of-Experts (MoE) architecture, trained on a CARLA autopilot dataset with recorded speed, throttle, brake, and steering. Uses specialized neural networks for specific perception tasks and a gating network to combine their outputs, aiming for a more modular, interpretable, and efficient model for navigating complex environments.",
    bioBullets: [
      "Modular, multi-task self-driving system based on a Mixture-of-Experts (MoE) architecture, trained on a CARLA autopilot dataset with recorded speed, throttle, brake, and steering.",
      "Uses specialized expert networks for perception and planning subtasks, with a gating network to route inputs.",
      "Built with PyTorch (DDP), CUDA, and Linux. Designed for interpretability, scalability, and clean handoffs between modules.",
    ],
    images: [
      {
        src: "https://assets.postplan.link/01M4EVN85S3Z77H29RZ5E2M4Q8.png",
        alt: "CARLA autopilot front-camera view with ego speed, throttle, brake, and steering telemetry",
      },
    ],
    caption:
      "A frame from the CARLA autopilot dataset AutoMoE trains on, with the recorded speed, throttle, brake, and steering.",
    links: [
      {
        label: "Code",
        href: "https://github.com/immanuel-peter/self-driving-model",
      },
      {
        label: "Data",
        href: "https://huggingface.co/datasets/immanuelpeter/carla-autopilot-multimodal-dataset",
      },
    ],
    tech: ["python", "pytorch", "cuda", "huggingface"],
    profileTech: ["Python", "PyTorch", "CUDA", "CARLA", "Hugging Face"],
    bioTech: ["Python", "PyTorch", "CUDA", "CARLA", "Hugging Face"],
  },
];

export const COMPACT_PROJECTS: CompactProject[] = [
  {
    title: "Hostess",
    year: "2026",
    description: "Docker Compose for Production",
    primaryUrl: "https://hostess.sh/",
    profileSummary:
      "Hostess turns a single declarative stack file into a production deployment on Kubernetes. I built the end-to-end platform: a Go CLI and API that compile hostess.yml into multi-service workloads, a controller that reconciles database connection secrets after operators provision passwords, multi-cloud image builds (BuildKit / Cloud Build / ACR Tasks), GitHub App deploy-on-push with isolated PR preview environments, TLS-terminated external database access, Infisical-backed secrets, RBAC, and a Next.js Studio with service-specific metrics, traces, OpenAPI playground, and database admin.",
    bioBullets: [
      "Hostess turns a single declarative stack file into a production deployment on Kubernetes. I built the end-to-end platform: a Go CLI and API that compile hostess.yml into multi-service workloads, a controller that reconciles database connection secrets after operators provision passwords, multi-cloud image builds (BuildKit / Cloud Build / ACR Tasks), GitHub App deploy-on-push with isolated PR preview environments, TLS-terminated external database access, Infisical-backed secrets, RBAC, and a Next.js Studio with service-specific metrics, traces, OpenAPI playground, and database admin.",
    ],
    image: {
      src: "https://assets.postplan.link/01M42QZ085ZS18A7X6JW8G1MHG.png",
      alt: "Hostess Studio trace waterfall with labeled spans and durations",
      position: "left-top",
    },
    links: [{ label: "hostess.sh", href: "https://hostess.sh" }],
    tech: ["go", "kubernetes", "opentelemetry", "prometheus"],
    profileTech: [
      "Go",
      "Gin",
      "Cobra",
      "controller-runtime",
      "Kubernetes",
      "CloudNativePG",
      "Redis Operator",
      "BuildKit",
      "Cloud Build",
      "ACR Tasks",
      "Infisical",
      "Prometheus",
      "OpenTelemetry",
      "Tempo",
      "Next.js",
      "Pulumi",
      "GCP",
      "Azure",
    ],
    bioTech: [
      "Go",
      "Gin",
      "Cobra",
      "controller-runtime",
      "Kubernetes",
      "CloudNativePG",
      "HoWL Redis Operator",
      "BuildKit",
      "Pulumi",
      "GCP/Azure",
      "Infisical",
      "Prometheus/OTel/Tempo",
      "Next.js",
    ],
  },
  {
    title: "Redis Operator",
    year: "2026",
    description: "CloudNativePG for Redis",
    primaryUrl: "https://github.com/howl-cloud/redis-operator",
    profileSummary:
      "A Kubernetes operator for Redis, inspired by CloudNativePG. Supports standalone, sentinel, and cluster modes with direct pod and PVC management. Implements a fencing-first failover strategy to prevent split-brain scenarios and ensure data consistency during node failures.",
    bioBullets: [
      "A Kubernetes operator for Redis, inspired by CloudNativePG. Supports standalone, sentinel, and cluster modes with direct pod and PVC management.",
      "Implements a fencing-first failover strategy to prevent split-brain scenarios and ensure data consistency during node failures.",
    ],
    image: {
      src: "https://assets.postplan.link/01M4YTJ1H0HEYAE710MMG80GRC.svg",
      alt: "Fencing-first failover sequence in the Redis operator",
      position: "top",
    },
    links: [
      { label: "Code", href: "https://github.com/howl-cloud/redis-operator" },
    ],
    tech: ["go", "kubernetes", "redis"],
    profileTech: ["Go", "Kubernetes", "Redis", "Operator SDK", "Sentinel"],
    bioTech: ["Go", "Kubernetes", "Redis"],
  },
  {
    title: "Postplan",
    year: "2026",
    description: "Easy toolchain to upload static files",
    primaryUrl: "https://github.com/immanuel-peter/postplan",
    profileSummary:
      "A publishing service for HTML documents and static assets, built for agents. Each document gets its own subdomain and an append-only version history via a token-authenticated API, and uploaded assets get stable public URLs, with S3-compatible storage and Cloudflared tunneling.",
    bioBullets: [
      "A publishing service for HTML documents and static assets, built for agents. Each document gets its own subdomain and an append-only version history via a token-authenticated API, and uploaded assets get stable public URLs, with S3-compatible storage and Cloudflared tunneling.",
    ],
    image: {
      src: "https://assets.postplan.link/01M4JB1CYY7G69RYB8CC9K8V3V.png",
      alt: "Postplan assets page with the upload bar and asset table",
      position: "left-top",
    },
    links: [
      { label: "Code", href: "https://github.com/immanuel-peter/postplan" },
    ],
    tech: ["typescript", "fastify", "postgresql", "cloudflare"],
    profileTech: [
      "TypeScript",
      "Fastify",
      "Drizzle",
      "PostgreSQL",
      "S3",
      "Garage",
      "Cloudflared",
    ],
    bioTech: [
      "TypeScript",
      "Fastify",
      "Drizzle",
      "PostgreSQL",
      "S3",
      "Garage",
      "Cloudflared",
    ],
  },
  {
    title: "Grok Review",
    year: "2026",
    description: "Review your PRs with Grok",
    primaryUrl: "https://grokreq.com/",
    profileSummary:
      "Turns any public GitHub PR URL into a streaming AI code review powered by Grok 4.5. Paste a PR link, and get instant, line-by-line feedback on logic, style, and potential bugs — streamed in real time.",
    bioBullets: [
      "Turns any public GitHub PR URL into a streaming AI code review powered by Grok 4.5. Paste a PR link and get instant, line-by-line feedback on logic, style, and potential bugs—streamed in real time.",
    ],
    image: {
      src: "https://assets.postplan.link/01M4JEM46E8KKCNZDVPD1PBNX0.png",
      alt: "Grok Review verdict on LMCache pull request 5568",
      position: "left-top",
    },
    links: [
      { label: "grokreq.com", href: "https://grokreq.com" },
      { label: "Code", href: "https://github.com/immanuel-peter/grok-review" },
    ],
    tech: ["nextjs", "typescript", "postgresql", "github"],
    profileTech: ["Next.js", "TypeScript", "Grok API", "GitHub API", "PostgreSQL"],
    bioTech: ["Next.js", "TypeScript", "PostgreSQL", "GitHub API"],
  },
];

export const ALL_PROJECTS = [...FEATURED_PROJECTS, ...COMPACT_PROJECTS] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Tensormesh",
    position: "Member of Technical Staff Intern",
    location: "Foster City, CA",
    dates: "Mar 2026 – now",
    fullDates: "March 2026 – Present",
    bioDates: "March 2026 - Present",
    highlights: [
      "Contributed upstream to LMCache, adding a coordinator endpoint for listing pinned cache entries and per-key access tracking in the key directory.",
      "Shipped 35 PRs and 100+ commits across 9 company repos spanning LLM observability and inference optimization.",
    ],
    more: [
      "Integrated Arize Phoenix into Tensormesh’s observability stack, emitting OpenInference LLM traces from the router for all requests, and shipped SDK and CLI tooling for inspecting traces and spans.",
      "Reworked the Prometheus metrics for TTFT, throughput, and other rollups that power the serverless observability dashboards.",
      "Built an orchestrator microservice that pins prompts in LMCache asynchronously during inference, and exposed pin management through the API, SDK, and CLI.",
      "Built a KV cache discovery interface on top of the LMCache Coordinator API to browse cached keys, tokens, and utilization across engines.",
      "Led an internal research effort on key weighting for long-context inference, from evals to writeups.",
    ],
  },
  {
    company: "Quantum Rings",
    position: "Software Engineer Intern",
    location: "Chicago, IL",
    dates: "Jun – Aug 2025",
    fullDates: "June 2025 – August 2025",
    bioDates: "June 2025 - August 2025",
    highlights: [],
    more: [
      "Delivered 19 PRs, 43 contributions, and 15 completed GitHub issues across the internship, adding ~15K LOC and removing ~3.6K LOC while reviewing code and driving schema refactors.",
      "Migrated execution data from the user entity to a dedicated relational table with FKs, modularizing schema and ensuring test suite stability with no performance regression.",
      "Implemented a telemetry aggregation background worker (AWS SQS + TypeORM) to asynchronously roll up user execution activity, improving scalability and simplifying downstream analytics queries.",
      "Designed and deployed queue-driven execution processing to decouple heavy telemetry operations from the API, reducing request latency and enabling horizontal scaling.",
      "Built full-stack admin analytics dashboards with NestJS, Next.js, and Recharts, integrating SQL time-bucket aggregation and timezone-safe filtering to track user growth, active usage, and execution volume.",
    ],
  },
];

export const OPEN_SOURCE: OpenSourceContribution[] = [
  {
    project: "LMCache",
    repository: "LMCache/LMCache",
    changes: [
      {
        text: "Added a coordinator endpoint for listing pinned cache entries.",
        prs: [
          { number: 4960, url: "https://github.com/LMCache/LMCache/pull/4960" },
        ],
      },
      {
        text: "Added per-key access tracking to the coordinator key directory.",
        prs: [
          { number: 4873, url: "https://github.com/LMCache/LMCache/pull/4873" },
        ],
      },
    ],
  },
  {
    project: "vLLM Production Stack",
    repository: "vllm-project/production-stack",
    changes: [
      {
        text: "Added router volume and mount support for read-only root filesystems.",
        prs: [
          {
            number: 975,
            url: "https://github.com/vllm-project/production-stack/pull/975",
          },
        ],
      },
      {
        text: "Corrected the default NVIDIA runtime class, with regenerated CRD manifests.",
        prs: [
          {
            number: 974,
            url: "https://github.com/vllm-project/production-stack/pull/974",
          },
        ],
      },
    ],
  },
  {
    project: "Brev CLI",
    repository: "brevdev/brev-cli",
    changes: [
      {
        text: "Authored the core rsync-first file-transfer implementation, with automatic SCP fallback and unit coverage.",
        prs: [
          { number: 423, url: "https://github.com/brevdev/brev-cli/pull/423" },
        ],
      },
    ],
  },
  {
    project: "Pyrefly",
    repository: "facebook/pyrefly",
    changes: [
      {
        text: "Upstream Rust cleanup standardizing the error-summary module and imports from “summarise” to “summarize”.",
        prs: [
          { number: 1370, url: "https://github.com/facebook/pyrefly/pull/1370" },
        ],
      },
    ],
  },
];

export const EDUCATION = {
  institution: "University of Chicago",
  years: "2024 – 2028",
  anticipatedGraduation: "June 2028",
  degrees: "B.S. Computer Science, B.A. Physics, B.A. Mathematics",
  bioDegrees:
    "BS in Computer Science, BA in Physics, and BA in Mathematics",
  coursework: {
    computerScience: [
      "Introduction to Computer Science I",
      "Introduction to Computer Science II",
      "Systems Programming I",
      "Systems Programming II",
      "Mathematical Foundations of Machine Learning",
      "Discrete Mathematics",
      "Theory of Algorithms",
      "Machine Learning",
      "Foundations of Distributed Systems",
    ],
    physics: [
      "Mechanics",
      "Electricity and Magnetism",
      "Waves, Optics, and Heat",
      "Intermediate Mechanics",
      "Quantum Mechanics I",
      "Quantum Mechanics II",
      "Statistical and Thermal Physics",
      "Experimental Physics I",
    ],
    mathematics: [
      "Introduction to Proofs in Analysis",
      "Abstract Linear Algebra",
      "Analysis in Rn I",
      "Analysis in Rn II",
      "Analysis in Rn III",
      "Basic Algebra I",
    ],
  },
} as const;
