"use client";

import { Printer } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

export function PrintButton({
  className,
  label = "Print / Save as PDF",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => window.print()}
      className={cn("print:hidden", className)}
    >
      <Printer className="h-4 w-4" />
      {label}
    </Button>
  );
}
