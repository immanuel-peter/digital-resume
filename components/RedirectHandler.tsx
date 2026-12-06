"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { resolveAllowedRedirectUrl } from "@/lib/redirect";

export default function RedirectHandler() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo");

  useEffect(() => {
    if (!redirectTo) return;

    const currentHostname =
      typeof window !== "undefined" ? window.location.hostname : "";
    const targetUrl = resolveAllowedRedirectUrl(redirectTo, currentHostname);

    if (targetUrl) {
      window.location.href = targetUrl;
    } else {
      console.error("Redirect blocked:", redirectTo);
    }
  }, [redirectTo]);

  return null;
}
