import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  className,
}: {
  eyebrow?: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10", className)}>
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-2xl font-semibold text-ink-950 sm:text-3xl">
        {title}
      </h2>
      <div className="mt-4 h-px w-16 bg-ink-950" />
    </div>
  );
}
