import { SOLAR_TERMS, type SolarTerm } from "./solarTerms";
import { TERM_BOUNDARY_YEARS, termBoundaries, type TermBoundaryYear } from "./termBoundaries";

export type TermStatus = "past" | "current" | "upcoming";

export type TermAtResult = {
  term: SolarTerm;
  termIndex: number;
  startedAt: number;
  nextTerm: SolarTerm;
  nextStartsAt: number;
  progress: number;
  daysUntilNext: number;
};

export type TermWithStatus = {
  term: SolarTerm;
  status: TermStatus;
  startedAt: number;
  endsAt: number;
};

const MS_PER_DAY = 86_400_000;

function isBoundaryYear(y: number): y is TermBoundaryYear {
  return (TERM_BOUNDARY_YEARS as readonly number[]).includes(y);
}

/** Solar year key: Gregorian year in which 立春 (Feb) occurs. */
export function solarYearKeyForDate(date: Date): number {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth();
  return m === 0 ? y - 1 : y;
}

function boundariesForSolarYear(solarYear: number): readonly number[] {
  if (isBoundaryYear(solarYear)) {
    return termBoundaries[solarYear];
  }
  const years = TERM_BOUNDARY_YEARS;
  if (solarYear < years[0]) return termBoundaries[years[0]];
  return termBoundaries[years[years.length - 1]];
}

function findNextLichunMs(solarYear: number): number {
  const next = boundariesForSolarYear(solarYear + 1);
  return next[0];
}

type BoundaryEvent = { ms: number; termIndex: number };

function collectEventsAround(date: Date): BoundaryEvent[] {
  const center = solarYearKeyForDate(date);
  const events: BoundaryEvent[] = [];
  for (let y = center - 1; y <= center + 1; y++) {
    const bounds = boundariesForSolarYear(y);
    for (let i = 0; i < 24; i++) {
      events.push({ ms: bounds[i], termIndex: i });
    }
  }
  events.sort((a, b) => a.ms - b.ms);
  return events;
}

export function getTermAt(date: Date = new Date()): TermAtResult {
  const ms = date.getTime();
  const events = collectEventsAround(date);
  let current = events[0];
  for (const e of events) {
    if (e.ms <= ms) current = e;
    else break;
  }

  const currentIdx = events.indexOf(current);
  const nextEvent = events[currentIdx + 1] ?? {
    ms: current.ms + 15 * MS_PER_DAY,
    termIndex: (current.termIndex + 1) % 24,
  };

  const term = SOLAR_TERMS[current.termIndex];
  const nextTerm = SOLAR_TERMS[nextEvent.termIndex];
  const span = nextEvent.ms - current.ms;
  const progress = span > 0 ? Math.min(1, Math.max(0, (ms - current.ms) / span)) : 0;
  const daysUntilNext = Math.max(0, Math.ceil((nextEvent.ms - ms) / MS_PER_DAY));

  return {
    term,
    termIndex: current.termIndex,
    startedAt: current.ms,
    nextTerm,
    nextStartsAt: nextEvent.ms,
    progress,
    daysUntilNext,
  };
}

export function getTermsForSolarYear(date: Date = new Date()): TermWithStatus[] {
  const solarYear = solarYearKeyForDate(date);
  const bounds = boundariesForSolarYear(solarYear);
  const ms = date.getTime();
  const current = getTermAt(date);

  return SOLAR_TERMS.map((term, i) => {
    const startedAt = bounds[i];
    const endsAt = i < 23 ? bounds[i + 1] : findNextLichunMs(solarYear);
    let status: TermStatus;
    if (term.id === current.term.id) {
      status = "current";
    } else if (ms >= endsAt) {
      status = "past";
    } else if (ms < startedAt) {
      status = "upcoming";
    } else {
      status = "past";
    }
    return { term, status, startedAt, endsAt };
  });
}

export function formatInTimeZone(ms: number, timeZone = "Asia/Shanghai"): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(ms));
}

export function formatDateRange(startMs: number, endMs: number, timeZone = "Asia/Shanghai"): string {
  const opts: Intl.DateTimeFormatOptions = { timeZone, month: "short", day: "numeric" };
  const a = new Intl.DateTimeFormat("en-US", opts).format(new Date(startMs));
  const b = new Intl.DateTimeFormat("en-US", opts).format(new Date(endMs - 1));
  return `${a} – ${b}`;
}

export function getTermWindowForYear(termIndex: number, solarYear: number): { startMs: number; endMs: number } {
  const bounds = boundariesForSolarYear(solarYear);
  const startMs = bounds[termIndex];
  const endMs = termIndex < 23 ? bounds[termIndex + 1] : findNextLichunMs(solarYear);
  return { startMs, endMs };
}

export function getAdjacentTerms(termId: string): { prev: SolarTerm; next: SolarTerm } {
  const idx = SOLAR_TERMS.findIndex((t) => t.id === termId);
  const prev = SOLAR_TERMS[(idx + 23) % 24];
  const next = SOLAR_TERMS[(idx + 1) % 24];
  return { prev, next };
}
