"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

/**
 * When the page is visited with `?print=1` (used by the "Download CV" /
 * "Download Cover Letter" links), automatically opens the browser's print
 * dialog on load so the user lands straight in "Save as PDF" without an
 * extra click. Renders nothing.
 */
export function AutoPrint() {
  const searchParams = useSearchParams();
  const shouldPrint = searchParams.get("print") === "1";

  useEffect(() => {
    if (!shouldPrint) return;
    const timer = setTimeout(() => window.print(), 300);
    return () => clearTimeout(timer);
  }, [shouldPrint]);

  return null;
}
