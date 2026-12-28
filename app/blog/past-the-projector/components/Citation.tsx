"use client";

import { useEffect, useRef, useState } from "react";

const BIBTEX = `@misc{peter2026pasttheprojector,
  title={Past the Projector},
  author={Peter, Immanuel},
  year={2026},
  howpublished={Blog post}
}`;

export default function Citation() {
  const ref = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState<"copied" | "failed" | null>(null);

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(null), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX);
      setStatus("copied");
    } catch {
      window.getSelection()!.selectAllChildren(ref.current!);
      setStatus("failed");
    }
  };

  return (
    <section className="cite" aria-labelledby="h-cite">
      <div className="ch">
        <h2 className="st" id="h-cite">
          Cite this post
        </h2>
        <span className="copied" role="status" aria-live="polite">
          {status === "copied" ? "Copied" : status === "failed" ? "Couldn't copy, text selected" : ""}
        </span>
        <button type="button" className={status === "copied" ? "copy ok" : "copy"} onClick={copy} aria-label="Copy citation" title="Copy citation">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {status === "copied" ? (
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            ) : (
              <>
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M5 15H4V6a2 2 0 0 1 2-2h9v1" />
              </>
            )}
          </svg>
        </button>
      </div>
      <pre ref={ref} tabIndex={0} aria-label="BibTeX entry">
        <code>{BIBTEX}</code>
      </pre>
    </section>
  );
}
