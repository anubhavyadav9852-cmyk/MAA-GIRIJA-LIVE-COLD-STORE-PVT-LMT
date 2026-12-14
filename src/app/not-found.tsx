import { ButtonLink } from "@/components/ui/Button";
import { asset } from "@/lib/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="grid min-h-svh place-items-center px-6 text-center">
      <div>
        <p className="font-display text-8xl text-gold">404</p>
        <h1 className="mt-4 text-3xl">This page does not exist</h1>
        <p className="mt-3 text-muted">The link may be old or mistyped.</p>
        <div className="mt-8"><ButtonLink href={asset("/")}>Go to the home page</ButtonLink></div>
      </div>
    </section>
  );
}
