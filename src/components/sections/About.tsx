import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { about, site } from "@/lib/site";

export function About() {
  return (
    <Section id="about" title={`About ${site.name}`}>
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal type="left" className="h-full">
          <article className="h-full rounded-[2rem] border border-line bg-linear-to-br from-(--brand-deep) to-(--brand-darker) p-9 text-[#f2efe6] sm:p-12">
            <h3 className="text-3xl">Company story</h3>
            <p className="mt-6 text-xl leading-relaxed">{about.story}</p>
          </article>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {about.cards.map((c, i) => (
            <Reveal key={c.title} type="zoom" delay={i * 0.08}>
              <article className="glass card h-full rounded-3xl p-7">
                <Icon name={c.icon} draw className="size-8 text-gold" />
                <h3 className="mt-5 text-xl">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
