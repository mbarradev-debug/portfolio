"use client";

import { useEffect } from "react";
import { AppLink } from "@/components/app-link";
import { useErrorCopy } from "@/components/layout/error-copy";

/** Unexpected runtime error inside a page. The header (root layout) stays in place. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const copy = useErrorCopy();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="wide message">
      <h1>{copy.heading}</h1>
      <p>{copy.body}</p>
      <div className="actions">
        <button type="button" className="button" onClick={() => retry()}>
          {copy.retry}
        </button>
        <AppLink href={copy.back.href}>{copy.back.label}</AppLink>
      </div>
    </div>
  );
}
