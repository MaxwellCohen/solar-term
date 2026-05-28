import type { Season } from "../../shared/solarTerms";
import { SEASON_LABELS, SOLAR_TERMS } from "../../shared/solarTerms";
import type { TermWithStatus } from "../../shared/currentSolarTerm";
import { TermCard } from "./TermCard";

type Props = {
  season: Season;
  items: TermWithStatus[];
};

export function SeasonSection({ season, items }: Props) {
  const label = SEASON_LABELS[season];
  const termsInSeason = items.filter((i) => i.term.season === season);

  return (
    <section class="mb-12">
      <h2 class="mb-6 flex items-baseline gap-3 font-display text-2xl text-[var(--ink)]">
        <span>{label.en}</span>
        <span class="text-lg text-[var(--ink-muted)]">{label.zh}</span>
        <span class="text-sm font-normal text-[var(--ink-muted)]">
          {termsInSeason.length} of {SOLAR_TERMS.filter((t) => t.season === season).length} terms
        </span>
      </h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {termsInSeason.map((item) => (
          <TermCard key={item.term.id} item={item} />
        ))}
      </div>
    </section>
  );
}
