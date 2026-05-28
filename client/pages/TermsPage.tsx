import { getTermsForSolarYear } from "../../shared/currentSolarTerm";
import { SeasonSection } from "../components/SeasonSection";

const SEASONS = ["spring", "summer", "autumn", "winter"] as const;

export function TermsPage() {
  const items = getTermsForSolarYear(new Date());

  return (
    <div>
      <header class="mb-10">
        <h1 class="font-display text-4xl text-[var(--ink)]">All 24 solar terms</h1>
        <p class="mt-3 max-w-2xl text-[var(--ink-soft)]">
          The traditional calendar divides the year into twenty-four 节气 (jiéqì), each marking fifteen degrees
          of the Sun&apos;s path along the ecliptic. Browse by season or open any term for its full story.
        </p>
      </header>
      {SEASONS.map((season) => (
        <SeasonSection key={season} season={season} items={items} />
      ))}
    </div>
  );
}
