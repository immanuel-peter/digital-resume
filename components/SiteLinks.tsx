import Link from "next/link";
import type { IconType } from "react-icons";
import {
  BsEnvelope,
  BsFileEarmarkText,
  BsJournalText,
  BsLinkedin,
  BsTwitterX,
} from "react-icons/bs";
import { SiGithub, SiHuggingface } from "react-icons/si";
import {
  PRIMARY_LINKS_DATA,
  PROFILE_LINKS_DATA,
  type LinkId,
  type PortfolioLink,
} from "@/lib/links";

export type SiteLink = { href: string; label: string; Icon: IconType };

const LINK_ICONS: Record<LinkId, IconType> = {
  resume: BsFileEarmarkText,
  blog: BsJournalText,
  github: SiGithub,
  huggingface: SiHuggingface,
  x: BsTwitterX,
  linkedin: BsLinkedin,
  email: BsEnvelope,
};

const toSiteLink = ({ id, href, label }: PortfolioLink): SiteLink => ({
  href,
  label,
  Icon: LINK_ICONS[id],
});

export const PRIMARY_LINKS: SiteLink[] = PRIMARY_LINKS_DATA.map(toSiteLink);

export const PROFILE_LINKS: SiteLink[] = PROFILE_LINKS_DATA.map(toSiteLink);

export function IconLink({
  link: { href, label, Icon },
  current = false,
  className = "mn-hi",
  onClick,
}: {
  link: SiteLink;
  current?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const cls = current ? `${className} mn-hi-current` : className;
  const icon = <Icon aria-hidden="true" />;

  if (href.startsWith("/") && !href.endsWith(".pdf")) {
    return (
      <Link
        href={href}
        aria-label={label}
        aria-current={current ? "page" : undefined}
        title={label}
        className={cls}
        onClick={onClick}
      >
        {icon}
      </Link>
    );
  }

  const opensNewTab = !href.startsWith("mailto:");

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className={cls}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
      onClick={onClick}
    >
      {icon}
    </a>
  );
}
