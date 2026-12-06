import { OPEN_SOURCE } from "@/lib/portfolio";
import Section from "./Section";

const OpenSource = () => (
  <Section id="oss" label="Open source">
    <div className="border-b border-[#e8e8e5]">
      {OPEN_SOURCE.map(({ project, repository, changes }) => (
        <div key={repository} className="border-t border-[#e8e8e5] pt-[18px] pb-3">
          <h3 className="font-medium">
            <a href={`https://github.com/${repository}`} target="_blank" rel="noopener noreferrer" className="mn-link">
              {project}
            </a>
          </h3>
          <ul className="mn-bl mt-2">
            {changes.map(({ text, prs }) => (
              <li key={text}>
                {text}{" "}
                {prs.map(({ number, url }) => (
                  <a key={number} href={url} target="_blank" rel="noopener noreferrer" className="mn-link">
                    #{number}
                  </a>
                ))}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default OpenSource;
