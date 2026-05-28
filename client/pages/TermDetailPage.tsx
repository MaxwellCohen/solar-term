import { Link, useParams } from "lakebed/client";
import {
  formatDateRange,
  formatInTimeZone,
  getAdjacentTerms,
  getTermAt,
  getTermWindowForYear,
  solarYearKeyForDate,
} from "../../shared/currentSolarTerm";
import { SOLAR_TERM_BY_ID } from "../../shared/solarTerms";
import { TermHero } from "../components/TermHero";
import { useSolarCalendar } from "../hooks/useSolarCalendar";

export function TermDetailPage() {
  const params = useParams();
  const id = params.id ?? "";
  const term = SOLAR_TERM_BY_ID[id];
  const { current: today } = useSolarCalendar();

  if (!term) {
    return (
      <section>
        <h1 class="font-display text-3xl text-[var(--ink)]">Term not found</h1>
        <Link class="mt-4 inline-block text-[var(--ink-muted)] hover:text-[var(--ink)]" to="/terms">
          ← All terms
        </Link>
      </section>
    );
  }

  const solarYear = solarYearKeyForDate(new Date());
  const { startMs, endMs } = getTermWindowForYear(term.order, solarYear);
  const { prev, next } = getAdjacentTerms(term.id);
  const isCurrent = today.term.id === term.id;

  const snapshot = isCurrent
    ? today
    : {
        ...getTermAt(new Date(Math.min(endMs - 1, startMs + 86400000))),
        term,
        termIndex: term.order,
        startedAt: startMs,
        nextTerm: next,
        nextStartsAt: endMs,
        progress: 0.5,
        daysUntilNext: 0,
      };

  return (
    <div class="space-y-10">
      <nav class="text-sm text-[var(--ink-muted)]">
        <Link class="hover:text-[var(--ink)]" to="/terms">
          All terms
        </Link>
        <span class="mx-2">/</span>
        <span class="text-[var(--ink)]">{term.simplified}</span>
      </nav>
      <TermHero snapshot={{ ...snapshot, term }} showMeta={isCurrent} />
      {!isCurrent ? (
        <p class="rounded-lg border border-[var(--ink)]/10 bg-[var(--card)] px-4 py-3 text-sm text-[var(--ink-muted)]">
          {solarYear} solar-year window: {formatDateRange(startMs, endMs)} (starts{" "}
          {formatInTimeZone(startMs)})
        </p>
      ) : null}
      <section class="rounded-2xl border border-[var(--ink)]/10 bg-[var(--card)] p-8">
        <h2 class="mb-4 font-display text-2xl text-[var(--ink)]">Description</h2>
        <p class="max-w-3xl leading-relaxed text-[var(--ink-soft)]">{term.description}</p>
        <div class="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 class="mb-3 text-xs font-medium tracking-[0.15em] text-[var(--ink-muted)] uppercase">
              Phenology
            </h3>
            <ul class="space-y-2 text-[var(--ink-soft)]">
              {term.phenology.map((line) => (
                <li key={line}>· {line}</li>
              ))}
            </ul>
          </div>
          {term.customs?.length ? (
            <div>
              <h3 class="mb-3 text-xs font-medium tracking-[0.15em] text-[var(--ink-muted)] uppercase">
                Customs
              </h3>
              <ul class="space-y-2 text-[var(--ink-soft)]">
                {term.customs.map((line) => (
                  <li key={line}>· {line}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <p class="mt-6 text-sm text-[var(--ink-muted)]">
          Sun&apos;s ecliptic longitude: {term.longitude}°
        </p>
      </section>
      <nav class="flex flex-wrap justify-between gap-4 border-t border-[var(--ink)]/10 pt-8">
        <Link
          class="rounded-lg border border-[var(--ink)]/15 px-4 py-3 text-sm transition hover:border-[var(--ink)]/30"
          to={`/terms/${prev.id}`}
        >
          ← {prev.simplified}
          {prev.simplified !== prev.traditional ? ` / ${prev.traditional}` : ""}
        </Link>
        <Link
          class="rounded-lg border border-[var(--ink)]/15 px-4 py-3 text-sm transition hover:border-[var(--ink)]/30"
          to={`/terms/${next.id}`}
        >
          {next.simplified}
          {next.simplified !== next.traditional ? ` / ${next.traditional}` : ""} →
        </Link>
      </nav>
    </div>
  );
}
