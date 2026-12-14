import { site } from "@/lib/site";

/** Text logo: the business name. */
export function Logo() {
  return <span className="whitespace-nowrap pl-2 font-display text-base text-gold sm:text-xl">{site.shortName}</span>;
}
