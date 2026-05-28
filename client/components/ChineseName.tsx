import { scriptsDiffer, type SolarTerm } from "../../shared/solarTerms";

type ChineseNameProps = {
  term: SolarTerm;
  size?: "hero" | "card" | "inline";
};

export function ChineseName({ term, size = "inline" }: ChineseNameProps) {
  const dual = scriptsDiffer(term);
  const sizeClass =
    size === "hero"
      ? "text-6xl sm:text-7xl md:text-8xl"
      : size === "card"
        ? "text-3xl"
        : "text-2xl";

  if (!dual) {
    return (
      <span class={`font-serif-sc font-medium leading-none tracking-wide ${sizeClass}`} lang="zh">
        {term.simplified}
      </span>
    );
  }

  return (
    <div class="flex flex-col gap-1 sm:flex-row sm:items-end sm:gap-4">
      <span class={`font-serif-sc font-medium leading-none ${sizeClass}`} lang="zh-Hans">
        {term.simplified}
      </span>
      <span
        class={`font-serif-tc font-medium leading-none text-[var(--ink-muted)] ${size === "hero" ? "text-4xl sm:text-5xl" : "text-xl"}`}
        lang="zh-Hant"
      >
        {term.traditional}
      </span>
    </div>
  );
}
