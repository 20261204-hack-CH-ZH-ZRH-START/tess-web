export const EVALUATION_DATE_ISO = "2026-12-05";
export const EVALUATION_DATE_CH = "05.12.2026" as const;
export const PACK_FREEZE_DATE_CH = "02.12.2026" as const;
export const KLV_EFFECTIVE_DATE_CH = "01.01.2027" as const;
export const SEASON_2026_START_ISO = "2026-09-01";

export interface CalendarTuple {
  readonly year: number;
  readonly month: number;
  readonly day: number;
}

export function parseIsoDate(iso: string): CalendarTuple | null {
  const trimmed = iso.trim();
  if (/^\d{4}$/.test(trimmed)) {
    return { year: Number(trimmed), month: 7, day: 1 };
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  return { year, month, day };
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function toIsoString(tuple: CalendarTuple): string {
  const y = String(tuple.year).padStart(4, "0");
  const m = String(tuple.month).padStart(2, "0");
  const d = String(tuple.day).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatSwissDate(iso: string): string {
  if (/^\d{4}$/.test(iso.trim())) {
    return iso.trim();
  }
  const parsed = parseIsoDate(iso);
  if (!parsed) {
    return iso;
  }
  const d = String(parsed.day).padStart(2, "0");
  const m = String(parsed.month).padStart(2, "0");
  return `${d}.${m}.${parsed.year}`;
}

export function computeCompletedYears(
  birthIso: string,
  targetIso: string = EVALUATION_DATE_ISO,
): number {
  const birth = parseIsoDate(birthIso);
  const target = parseIsoDate(targetIso);
  if (!birth || !target) {
    return 0;
  }
  let years = target.year - birth.year;
  if (
    target.month < birth.month ||
    (target.month === birth.month && target.day < birth.day)
  ) {
    years -= 1;
  }
  return Math.max(0, years);
}

export function addYearsIso(iso: string, yearsToAdd: number): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) {
    return iso;
  }
  const year = parsed.year + yearsToAdd;
  const day = Math.min(parsed.day, daysInMonth(year, parsed.month));
  return toIsoString({ year, month: parsed.month, day });
}

export function addMonthsIso(iso: string, monthsToAdd: number): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) {
    return iso;
  }
  const totalMonths = parsed.year * 12 + (parsed.month - 1) + monthsToAdd;
  const year = Math.floor(totalMonths / 12);
  const month = (totalMonths % 12) + 1;
  const day = Math.min(parsed.day, daysInMonth(year, month));
  return toIsoString({ year, month, day });
}

export function diffCalendarDays(fromIso: string, toIso: string): number {
  const a = parseIsoDate(fromIso);
  const b = parseIsoDate(toIso);
  if (!a || !b) {
    return 0;
  }
  const utcA = Date.UTC(a.year, a.month - 1, a.day);
  const utcB = Date.UTC(b.year, b.month - 1, b.day);
  return Math.round((utcB - utcA) / 86_400_000);
}
