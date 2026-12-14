import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { reasons } from "@/lib/site";

export function WhyUs() {
  return (
    <Section id="why-us" title="Why choose us">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <Reveal key={r.title} delay={(i % 3) * 0.1}>
            <article className="glass card group h-full rounded-3xl p-8">
              <span className="grid size-14 place-items-center rounded-2xl bg-emerald/12 text-emerald transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon name={r.icon} draw className="size-7" />
              </span>
              <h3 className="mt-6 text-2xl">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{r.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
