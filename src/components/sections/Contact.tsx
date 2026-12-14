import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "./ContactForm";
import { site, telLink, whatsappLink } from "@/lib/site";

const channels = [
  { icon: "phone", label: "📞 Call", value: site.phone, href: telLink },
  { icon: "whatsapp", label: "💬 WhatsApp", value: `${site.phone} (click to chat)`, href: whatsappLink },
  { icon: "pin", label: "📍 Address", value: site.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}` },
  ...(site.email ? [{ icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` } as const] : []),
] as const;

export function Contact() {
  return (
    <Section id="contact" title="Get a quote" intro={`Tell us how much ${site.product} you need and where. Office hours: ${site.hours}.`}>
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal type="left" className="flex flex-col gap-6">
          <ul className="grid gap-4 sm:grid-cols-2">
            {channels.map((c) => (
              <li key={c.label}>
                <a href={c.href} className="glass card flex h-full items-start gap-4 rounded-3xl p-5">
                  <Icon name={c.icon} className="size-6 shrink-0 text-gold" />
                  <span className="min-w-0"><span className="block font-semibold">{c.label}</span><span className="break-words text-sm text-muted">{c.value}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <iframe title={`Map showing ${site.mapQuery}`} src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="min-h-80 w-full flex-1 rounded-3xl border border-line" />
        </Reveal>
        <Reveal type="right"><ContactForm /></Reveal>
      </div>
    </Section>
  );
}
