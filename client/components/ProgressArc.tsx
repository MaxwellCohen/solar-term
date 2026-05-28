type ProgressArcProps = {
  progress: number;
  label: string;
  seasonClass: string;
};

export function ProgressArc({ progress, label, seasonClass }: ProgressArcProps) {
  const pct = Math.round(progress * 100);
  return (
    <div class="w-full">
      <div class="mb-2 flex justify-between text-sm text-[var(--ink-muted)]">
        <span>{label}</span>
        <span class="font-mono tabular-nums">{pct}%</span>
      </div>
      <div class="h-2 overflow-hidden rounded-full bg-[var(--ink)]/10">
        <div
          class={`h-full rounded-full transition-all duration-700 ${seasonClass}`}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}
