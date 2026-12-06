import { EXPERIENCES } from "@/lib/portfolio";
import Section from "./Section";

const Experience = () => (
  <Section id="experience" label="Experience">
    {EXPERIENCES.map((item) => (
      <article key={item.company} className="mb-[52px] last:mb-0">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl leading-[1.2] font-semibold tracking-[-0.02em]">{item.company}</h3>
          <span className="text-[14.5px] tabular-nums text-[#74746f]">{item.dates}</span>
        </div>
        <p className="mt-1 text-[15.5px] text-[#74746f]">
          {item.position} · {item.location}
        </p>
        {item.highlights.length > 0 && (
          <ul className="mn-bl">
            {item.highlights.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        )}
        <details className="mn-more">
          <summary>
            <span className="mn-more-open">+ More</span>
            <span className="mn-more-close">− Less</span>
          </summary>
          <ul className="mn-bl mt-1.5">
            {item.more.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </details>
      </article>
    ))}
  </Section>
);

export default Experience;
