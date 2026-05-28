import { useMemo } from "preact/hooks";
import { getTermAt, getTermsForSolarYear, solarYearKeyForDate } from "../../shared/currentSolarTerm";

export function useSolarCalendar(now: Date = new Date()) {
  return useMemo(() => {
    const current = getTermAt(now);
    const termsWithStatus = getTermsForSolarYear(now);
    const solarYear = solarYearKeyForDate(now);
    return { now, current, termsWithStatus, solarYear };
  }, [now.getTime()]);
}
