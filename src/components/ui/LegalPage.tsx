export function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <article className="prose-legal mx-auto max-w-3xl px-6 pb-24 pt-44">
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      <p className="mt-4">Last updated: 14 December 2026</p>
      {sections.map(([heading, text]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
    </article>
  );
}
