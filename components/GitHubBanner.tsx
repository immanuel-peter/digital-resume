import { BsArrowRight } from "react-icons/bs";
import { GITHUB_STATS_URL } from "@/lib/links";

const GitHubBanner = () => (
  <a
    href={GITHUB_STATS_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="group mt-1.5 inline-flex max-w-full items-center gap-2.5 rounded-full bg-white py-[5px] pr-1.5 pl-[5px] text-[14px] leading-[1.3] shadow-[0_0_0_1px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_0_0_1px_rgba(0,0,0,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
  >
    <span className="shrink-0 rounded-full bg-[#141414] px-2.5 py-1 text-[12.5px] font-semibold tracking-[0.01em] text-white">
      Top 2%
    </span>
    <span className="min-w-0">
      <span className="sm:hidden">of devs on GitHub</span>
      <span className="hidden sm:inline">
        I&apos;m in the top 2% of devs on GitHub. <span className="text-[#74746f]">Check out my stats</span>
      </span>
    </span>
    <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-[#f1f1ef] transition-transform group-hover:translate-x-0.5">
      <BsArrowRight aria-hidden="true" className="size-3.5" />
    </span>
  </a>
);

export default GitHubBanner;
