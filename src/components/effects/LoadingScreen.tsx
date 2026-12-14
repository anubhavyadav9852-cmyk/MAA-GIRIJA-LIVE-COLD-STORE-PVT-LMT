import { site } from "@/lib/site";

export function LoadingScreen() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="text-center">
        <p className="mb-4 font-display text-2xl text-[#f2efe6]">{site.name}</p>
        <div className="loader-bar mx-auto" />
      </div>
    </div>
  );
}
