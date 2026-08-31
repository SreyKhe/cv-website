export function CVSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="a4-section mt-8 first:mt-0">
      <h2 className="a4-heading font-serif text-sm font-bold uppercase tracking-[0.12em] text-accent-700">
        {title}
      </h2>
      <div className="mt-3 h-px bg-ink-200" />
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}
