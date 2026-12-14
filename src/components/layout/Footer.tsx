import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-muted">{site.description}</p>
          <ul className="mt-6 flex gap-3">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="glass grid size-11 place-items-center rounded-full hover:text-gold">
                  <Icon name={s.icon} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Quick links">
          <h2 className="text-xl">Quick links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-muted">
            {nav.map((item) => (
              <li key={item.id}><Link href={`/#${item.id}`} className="hover:text-gold">{item.label}</Link></li>
            ))}
            <li><Link href="/privacy" className="hover:text-gold">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-gold">Terms & Conditions</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-xl">Contact</h2>
          <address className="mt-4 space-y-3 not-italic text-muted">
            <p><a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="hover:text-gold">{site.phone}</a></p>
            {site.email && <p><a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a></p>}
            <p>{site.address}</p>
          </address>
        </div>
      </div>
      <p className="border-t border-line px-5 py-6 pb-24 text-center text-sm text-muted sm:pb-6">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}
