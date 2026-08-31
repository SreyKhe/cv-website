export function EntryBlock({
  title,
  subtitle,
  meta,
  bullets,
  description,
}: {
  title: string;
  subtitle?: string;
  meta?: string;
  bullets?: string[];
  description?: string;
}) {
  return (
    <div className="a4-section break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
        <h3 className="font-serif text-base font-semibold text-ink-950">{title}</h3>
        {meta && <span className="text-sm text-ink-500">{meta}</span>}
      </div>
      {subtitle && <p className="text-sm font-medium text-ink-600">{subtitle}</p>}
      {description && <p className="mt-1.5 text-sm text-ink-700">{description}</p>}
      {bullets && bullets.length > 0 && (
        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-ink-700">
          {bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
