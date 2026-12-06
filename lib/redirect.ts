export const ALLOWED_REDIRECT_DOMAINS = ["eduspheretech.com"] as const;

export function resolveAllowedRedirectUrl(
  redirectTo: string,
  currentHostname: string,
): string | null {
  try {
    const decodedUrl = decodeURIComponent(redirectTo);
    let url: URL;
    try {
      const urlString = decodedUrl.includes("://")
        ? decodedUrl
        : `https://${decodedUrl}`;
      url = new URL(urlString);
    } catch {
      url = new URL(`https://${decodedUrl}`);
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    const redirectHostname = url.hostname.toLowerCase();
    const normalizedCurrent = currentHostname.toLowerCase();
    const isSameOrigin =
      normalizedCurrent.length > 0 && redirectHostname === normalizedCurrent;
    const isAllowedDomain = ALLOWED_REDIRECT_DOMAINS.some((domain) => {
      const lower = domain.toLowerCase();
      return redirectHostname === lower || redirectHostname.endsWith(`.${lower}`);
    });

    return isSameOrigin || isAllowedDomain ? url.toString() : null;
  } catch {
    return null;
  }
}
