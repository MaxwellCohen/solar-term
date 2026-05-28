import type { SolarTerm } from "../../shared/solarTerms";
import { ChineseName } from "./ChineseName";

type TermHeadingProps = {
  term: SolarTerm;
  size?: "hero" | "card";
};

export function TermHeading({ term, size = "hero" }: TermHeadingProps) {
  const titleClass =
    size === "hero"
      ? "mt-2 font-display text-3xl text-[var(--ink)] md:text-4xl"
      : "mt-2 font-display text-sm text-[var(--ink-muted)]";
  const pinyinClass =
    size === "hero"
      ? "mt-4 font-display text-xl italic text-[var(--ink-muted)] md:text-2xl"
      : "mt-1 text-xs italic text-[var(--ink-muted)]";

  const TitleTag = size === "hero" ? "h1" : "p";

  return (
    <div>
      <ChineseName term={term} size={size === "hero" ? "hero" : "card"} />
      <p class={pinyinClass}>{term.pinyin}</p>
      <TitleTag class={titleClass}>{term.englishName}</TitleTag>
      {term.englishAlt ? (
        <p class={`text-[var(--ink-muted)] ${size === "hero" ? "mt-1 text-sm" : "mt-0.5 text-xs"}`}>
          Also known as: {term.englishAlt}
        </p>
      ) : null}
    </div>
  );
}
