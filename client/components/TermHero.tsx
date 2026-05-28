import { formatDateRange, formatInTimeZone } from "../../shared/currentSolarTerm";
import type { TermAtResult } from "../../shared/currentSolarTerm";
import { SEASON_LABELS } from "../../shared/solarTerms";
import { ProgressArc } from "./ProgressArc";
import { TermHeading } from "./TermHeading";

const SEASON_RING: Record<string, string> = {
  spring: "from-[var(--spring)]/25 via-transparent to-transparent",
  summer: "from-[var(--summer)]/25 via-transparent to-transparent",
  autumn: "from-[var(--autumn)]/25 via-transparent to-transparent",
  winter: "from-[var(--winter)]/25 via-transparent to-transparent",
};

type Props = {
  snapshot: TermAtResult;
  showMeta?: boolean;
};

export function TermHero({ snapshot, showMeta = true }: Props) {
  const { term, startedAt, nextTerm, nextStartsAt, progress, daysUntilNext } = snapshot;
  const season = SEASON_LABELS[term.season];

  return (
    <header class="relative overflow-hidden rounded-2xl border border-[var(--ink)]/10 bg-[var(--card)] p-8 md:p-12 animate-rise">
      <div
        class={`pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-radial ${SEASON_RING[term.season]}`}
        aria-hidden="true"
      />
      <p class="mb-4 text-xs font-medium tracking-[0.2em] text-[var(--ink-muted)] uppercase">
        {season.en} · {season.zh} · 节气
      </p>
      <TermHeading term={term} size="hero" />
      <p class="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">{term.summary}</p>
      {showMeta ? (
        <div class="mt-8 space-y-4 border-t border-[var(--ink)]/10 pt-8">
          <ProgressArc
            progress={progress}
            seasonClass={`bg-[var(--${term.season})]`}
            label={`Through ${term.englishName} · ${daysUntilNext} day${daysUntilNext === 1 ? "" : "s"} until ${nextTerm.englishName}`}
          />
          <p class="text-sm text-[var(--ink-muted)]">
            Began {formatInTimeZone(startedAt)} · Next term {formatInTimeZone(nextStartsAt)} (
            {formatDateRange(startedAt, nextStartsAt)})
          </p>
        </div>
      ) : null}
    </header>
  );
}
