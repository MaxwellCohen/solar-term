import { Link } from "lakebed/client";
import { formatDateRange } from "../../shared/currentSolarTerm";
import type { TermWithStatus } from "../../shared/currentSolarTerm";
import { TermHeading } from "./TermHeading";

const STATUS_STYLES = {
  past: "opacity-55 hover:opacity-75",
  current: "ring-2 ring-[var(--ink)]/25 shadow-md shadow-[var(--ink)]/5",
  upcoming: "opacity-80 hover:opacity-100",
};

const SEASON_BORDER: Record<string, string> = {
  spring: "border-l-[var(--spring)]",
  summer: "border-l-[var(--summer)]",
  autumn: "border-l-[var(--autumn)]",
  winter: "border-l-[var(--winter)]",
};

type Props = {
  item: TermWithStatus;
};

export function TermCard({ item }: Props) {
  const { term, status, startedAt, endsAt } = item;
  return (
    <Link
      to={`/terms/${term.id}`}
      class={`block rounded-xl border border-[var(--ink)]/10 border-l-4 bg-[var(--card)] p-4 transition-all duration-300 ${SEASON_BORDER[term.season]} ${STATUS_STYLES[status]}`}
      aria-current={status === "current" ? "true" : undefined}
    >
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0 flex-1">
          <TermHeading term={term} size="card" />
        </div>
        {status === "current" ? (
          <span class="shrink-0 rounded-full bg-[var(--ink)] px-2 py-0.5 text-[10px] font-medium tracking-wide text-[var(--paper)] uppercase">
            Now
          </span>
        ) : null}
      </div>
      <p class="mt-3 text-xs text-[var(--ink-muted)]">{formatDateRange(startedAt, endsAt)}</p>
    </Link>
  );
}
