export function CaseSection({ label, text }: { label: string; text?: string }) {
  if (!text) return null;
  return (
    <section>
      <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-text-muted">{label}</h2>
      <p className="text-base leading-8 text-text-secondary md:text-lg">{text}</p>
    </section>
  );
}

export function CaseList({ label, items }: { label: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <section>
      <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-text-muted">{label}</h2>
      <ul className="space-y-4">
        {items.map((item) => <li key={item} className="border-l border-border pl-5 text-sm leading-7 text-text-secondary md:text-base">{item}</li>)}
      </ul>
    </section>
  );
}
