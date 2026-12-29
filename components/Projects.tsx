import Link from "next/link";
import type { ReactNode } from "react";
import { ENCODERS } from "@/app/blog/late-not-last/data";
import PhotoSymbols from "@/app/blog/past-the-projector/components/PhotoSymbols";
import { DATA, DEFAULT_MODEL, MODELS } from "@/app/blog/past-the-projector/data";
import { getVTBVersion, POSTPLAN_ASSETS, VTB_DEFAULT_VERSION } from "@/app/blog/vision-tower-bench/versions";
import LayerRace from "./playables/LayerRace";
import PatchMatch from "./playables/PatchMatch";
import ProjectorScrub from "./playables/ProjectorScrub";
import Section from "./Section";
import TechIcons, { type TechKey } from "./TechIcons";

type ProjectLink = { label: string; href: string };

type FeaturedProject = {
  id: string;
  title: string;
  year: string;
  description: string;
  visual: ReactNode;
  caption: string;
  links: ProjectLink[];
  tech: TechKey[];
};

type CompactProject = {
  title: string;
  year: string;
  description: string;
  image: { src: string; alt: string; position?: "top" | "left-top" };
  links: ProjectLink[];
  tech: TechKey[];
};

const projectorModel = MODELS[DEFAULT_MODEL];

const towers = getVTBVersion(VTB_DEFAULT_VERSION)
  .explorerTowers.map(({ key, plateSrc, plateLabel }) => {
    const [name, , grid] = plateLabel.split(" · ");
    return { key, name, plateSrc, grid: parseInt(grid) };
  })
  .reverse();

const peaksLast = (e: (typeof ENCODERS)[number]) => e.bestGqa === e.layers[e.layers.length - 1].layer;
const raceEncoders = [...ENCODERS.filter(peaksLast), ...ENCODERS.filter((e) => !peaksLast(e))].map(({ name, layers }) => ({
  name,
  layers: layers.map(({ layer, depth, gqa }) => ({ layer, depth, gqa })),
}));

const featured: FeaturedProject[] = [
  {
    id: "past-the-projector",
    title: "Past the Projector",
    year: "2026",
    description: "It learns the word, but forgets where it is",
    visual: (
      <>
        <PhotoSymbols />
        <ProjectorScrub layers={projectorModel.l} layerCount={projectorModel.layers} naming={DATA.e1.name1[DEFAULT_MODEL]} depth={DATA.e1.diode[DEFAULT_MODEL]} />
      </>
    ),
    caption:
      `Drag through the layers of ${projectorModel.n}. The teapot is an illustration, but its blur follows the measured scores.`,
    links: [
      { label: "Report", href: "/blog/past-the-projector" },
      { label: "Code", href: "https://github.com/immanuel-peter/vision-decoder-probe" },
    ],
    tech: ["python", "pytorch", "huggingface", "uv"],
  },
  {
    id: "vtb",
    title: "Vision Tower Bench",
    year: "2026",
    description: "A benchmark for evaluating vision head capabilities",
    visual: <PatchMatch photo={POSTPLAN_ASSETS.explorerSource} towers={towers} />,
    caption:
      "Pick a patch on the eagle to see which others the tower colors alike. Colors are its top three PCA components.",
    links: [
      { label: "Report", href: "/blog/vision-tower-bench" },
      { label: "Code", href: "https://github.com/immanuel-peter/vision-tower-bench" },
      { label: "Towers", href: "https://huggingface.co/collections/immanuelpeter/vision-heads" },
    ],
    tech: ["python", "pytorch", "huggingface", "uv"],
  },
  {
    id: "late-not-last",
    title: "Late ≠ last",
    year: "2026",
    description: "Do spatial questions want a middle layer?",
    visual: <LayerRace encoders={raceEncoders} />,
    caption: "Drag to see which layer answers general questions best. Three of the six encoders peak before the last layer.",
    links: [{ label: "Report", href: "/blog/late-not-last" }],
    tech: ["python", "pytorch", "huggingface", "uv"],
  },
];

const compact: CompactProject[] = [
  {
    title: "AutoMoE",
    year: "2025",
    description: "A MoE self-driving model in PyTorch",
    image: { src: "https://assets.postplan.link/01M4EVN85S3Z77H29RZ5E2M4Q8.png", alt: "CARLA autopilot front-camera view with ego speed, throttle, brake, and steering telemetry", position: "left-top" },
    links: [
      { label: "Code", href: "https://github.com/immanuel-peter/self-driving-model" },
      { label: "Data", href: "https://huggingface.co/datasets/immanuelpeter/carla-autopilot-multimodal-dataset" },
    ],
    tech: ["python", "pytorch", "cuda", "huggingface"],
  },
  {
    title: "Hostess",
    year: "2026",
    description: "Docker Compose for Production",
    image: { src: "https://assets.postplan.link/01M42QZ085ZS18A7X6JW8G1MHG.png", alt: "Hostess Studio trace waterfall with labeled spans and durations", position: "left-top" },
    links: [{ label: "hostess.sh", href: "https://hostess.sh" }],
    tech: ["go", "kubernetes", "opentelemetry", "prometheus"],
  },
  {
    title: "Redis Operator",
    year: "2026",
    description: "CloudNativePG for Redis",
    image: { src: "https://assets.postplan.link/01M4YTJ1H0HEYAE710MMG80GRC.svg", alt: "Fencing-first failover sequence in the Redis operator", position: "top" },
    links: [{ label: "Code", href: "https://github.com/howl-cloud/redis-operator" }],
    tech: ["go", "kubernetes", "redis"],
  },
  {
    title: "Postplan",
    year: "2026",
    description: "Easy toolchain to upload static files",
    image: { src: "https://assets.postplan.link/01M4JB1CYY7G69RYB8CC9K8V3V.png", alt: "Postplan assets page with the upload bar and asset table", position: "left-top" },
    links: [{ label: "Code", href: "https://github.com/immanuel-peter/postplan" }],
    tech: ["typescript", "fastify", "postgresql", "cloudflare"],
  },
  {
    title: "Grok Review",
    year: "2026",
    description: "Review your PRs with Grok",
    image: { src: "https://assets.postplan.link/01M4JEM46E8KKCNZDVPD1PBNX0.png", alt: "Grok Review verdict on LMCache pull request 5568", position: "left-top" },
    links: [
      { label: "grokreq.com", href: "https://grokreq.com" },
      { label: "Code", href: "https://github.com/immanuel-peter/grok-review" },
    ],
    tech: ["nextjs", "typescript", "postgresql", "github"],
  },
];

const THUMB_POSITION = {
  top: "object-top",
  "left-top": "object-left-top",
};

function ProjectLinks({ links }: { links: ProjectLink[] }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[14.5px]">
      {links.map(({ label, href }) =>
        href.startsWith("/") ? (
          <Link key={label} href={href} className="mn-link">
            {label}
          </Link>
        ) : (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="mn-link">
            {label}
          </a>
        ),
      )}
    </div>
  );
}

function ProjectFooter({ links, tech }: { links: ProjectLink[]; tech: TechKey[] }) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <ProjectLinks links={links} />
      <TechIcons items={tech} />
    </div>
  );
}

const Projects = () => (
  <Section id="work" label="Work">
    {featured.map((project) => (
      <article key={project.id} id={project.id} className="mb-[76px]">
        {project.visual}
        <p className="mt-2.5 text-[13px] leading-normal text-[#8c8c88]">{project.caption}</p>
        <div className="mt-[22px] flex items-baseline justify-between gap-3">
          <h3 className="text-2xl leading-[1.2] font-semibold tracking-[-0.02em]">{project.title}</h3>
          <span className="tabular-nums text-[#74746f]">{project.year}</span>
        </div>
        <p className="mt-1 text-[17px] text-[#74746f]">{project.description}</p>
        <ProjectFooter links={project.links} tech={project.tech} />
      </article>
    ))}

    <div className="border-b border-[#e8e8e5]">
      {compact.map((project) => (
        <article key={project.title} className="flex flex-wrap gap-x-6 gap-y-4 border-t border-[#e8e8e5] py-7">
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={200}
            height={126}
            className={`mn-shot h-[126px] w-[200px] shrink-0 rounded-[10px] object-cover ${THUMB_POSITION[project.image.position ?? "left-top"]}`}
          />
          <div className="flex min-w-0 flex-[1_1_260px] flex-col">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-xl leading-[1.2] font-semibold tracking-[-0.02em]">{project.title}</h3>
              <span className="tabular-nums text-[#74746f]">{project.year}</span>
            </div>
            <p className="mt-1 text-[15.5px] text-[#74746f]">{project.description}</p>
            <ProjectFooter links={project.links} tech={project.tech} />
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export default Projects;
