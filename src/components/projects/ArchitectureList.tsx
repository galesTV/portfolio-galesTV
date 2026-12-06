export function ArchitectureList({ items }: { items?: string[] }) {
  if (!items?.length) return null;

  return (
    <section className="border-y border-border py-8">
      <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
        Por dentro da implementação
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-text-secondary md:text-base">
        Uma visão direta de como as principais partes do projeto se conectam
        e qual é o papel de cada escolha técnica.
      </p>
      <ol className="mt-8">
        {items.map((item, index) => (
          <li
            key={item}
            className="grid grid-cols-[2rem_1fr] gap-4 border-t border-border py-5"
          >
            <span className="pt-1 font-mono text-xs text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="text-sm leading-7 text-text-secondary md:text-base">
              {item}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
