import { Link } from "lakebed/client";
import { JIEQI_POEM } from "../../shared/solarTerms";
import { useSolarCalendar } from "../hooks/useSolarCalendar";
import { TermHero } from "../components/TermHero";

export function HomePage() {
  const { current } = useSolarCalendar();
  const { term } = current;

  return (
    <div class="space-y-10">
      <TermHero snapshot={current} />
      <section class="animate-rise delay-1 rounded-2xl border border-[var(--ink)]/10 bg-[var(--card)] p-8">
        <h2 class="mb-4 font-display text-2xl text-[var(--ink)]">About this term</h2>
        <p class="max-w-3xl leading-relaxed text-[var(--ink-soft)]">{term.description}</p>
        <div class="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 class="mb-3 text-xs font-medium tracking-[0.15em] text-[var(--ink-muted)] uppercase">
              In nature
            </h3>
            <ul class="space-y-2 text-[var(--ink-soft)]">
              {term.phenology.map((line) => (
                <li class="flex gap-2" key={line}>
                  <span class="text-[var(--ink-muted)]" aria-hidden="true">
                    ·
                  </span>
                  {line}
                </li>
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
                  <li class="flex gap-2" key={line}>
                    <span class="text-[var(--ink-muted)]" aria-hidden="true">
                      ·
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <p class="mt-8 flex flex-wrap gap-6">
          <Link class="text-sm font-medium text-[var(--ink)] underline-offset-4 hover:underline" to={`/terms/${term.id}`}>
            Full entry for {term.simplified} →
          </Link>
          <Link class="text-sm font-medium text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink)] hover:underline" to="/terms">
            Browse all 24 terms →
          </Link>
        </p>
      </section>
      <footer class="animate-rise delay-2 border-t border-[var(--ink)]/10 pt-8 text-center">
        <p class="mb-2 text-xs tracking-[0.2em] text-[var(--ink-muted)] uppercase">节气歌</p>
        <p class="font-serif-sc text-lg leading-loose text-[var(--ink-soft)]">{JIEQI_POEM.simplified}</p>
        <p class="mt-2 font-serif-tc text-base leading-loose text-[var(--ink-muted)]">{JIEQI_POEM.traditional}</p>
      </footer>
    </div>
  );
}
