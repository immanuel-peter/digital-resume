export type LinkId =
  | "resume"
  | "blog"
  | "github"
  | "huggingface"
  | "x"
  | "linkedin"
  | "email";

export type PortfolioLink = {
  id: LinkId;
  href: string;
  label: string;
  profileLabel?: string;
};

export const SITE_URL = "https://ipeter.dev";

export const PRIMARY_LINKS_DATA: readonly PortfolioLink[] = [
  { id: "resume", href: "/resume.pdf", label: "Résumé" },
  { id: "blog", href: "/blog", label: "Blog" },
];

export const PROFILE_LINKS_DATA: readonly PortfolioLink[] = [
  { id: "github", href: "https://github.com/immanuel-peter", label: "GitHub" },
  {
    id: "huggingface",
    href: "https://huggingface.co/immanuelpeter",
    label: "Hugging Face",
  },
  {
    id: "x",
    href: "https://x.com/moby763canary21",
    label: "X",
    profileLabel: "Twitter/X",
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/immanuel-peter/",
    label: "LinkedIn",
  },
  { id: "email", href: "mailto:hello@ipeter.dev", label: "Email" },
];

export const GITHUB_STATS_URL = "https://git-wrapped.com/profiles/immanuel-peter";

export const HUGGINGFACE_PROFILE_URL = "https://huggingface.co/immanuelpeter";

export function absoluteSiteUrl(href: string): string {
  return href.startsWith("/") ? `${SITE_URL}${href}` : href;
}
