import Link from "next/link";
import {
  COMPACT_PROJECTS,
  FEATURED_PROJECTS,
  type ProjectLink,
} from "@/lib/portfolio";
import Section from "./Section";
import TechIcons, { type TechKey } from "./TechIcons";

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
    {FEATURED_PROJECTS.map((project) => (
      <article key={project.id} id={project.id} className="mb-[76px]">
        <div className="flex gap-2">
          {project.images.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              className={`mn-shot h-auto w-full min-w-0 flex-1 ${project.images.length > 1 ? "rounded-[10px]" : "rounded-xl"} ${image.pixelated ? "[image-rendering:pixelated]" : ""}`}
            />
          ))}
        </div>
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
      {COMPACT_PROJECTS.map((project) => (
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
