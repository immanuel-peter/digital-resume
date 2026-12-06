export type MonthNumber =
  | "01"
  | "02"
  | "03"
  | "04"
  | "05"
  | "06"
  | "07"
  | "08"
  | "09"
  | "10"
  | "11"
  | "12";

export type BlogMonthDate = `${number}-${MonthNumber}`;

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: BlogMonthDate;
}

const MONTHS: Record<MonthNumber, string> = {
  "01": "Jan",
  "02": "Feb",
  "03": "Mar",
  "04": "Apr",
  "05": "May",
  "06": "Jun",
  "07": "Jul",
  "08": "Aug",
  "09": "Sep",
  "10": "Oct",
  "11": "Nov",
  "12": "Dec",
};

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "vision-tower-bench",
    title: "Vision Tower Bench",
    description: "Choosing a vision tower for a text-only LLM",
    date: "2026-09",
  },
];

export function formatBlogDate(date: BlogMonthDate): string {
  const [year, month] = date.split("-") as [string, MonthNumber];
  return `${MONTHS[month]} ${year}`;
}

export function getSitemapPaths(): string[] {
  return ["/", "/blog", ...BLOG_POSTS.map((post) => `/blog/${post.slug}`)];
}
