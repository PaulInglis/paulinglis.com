const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface YM {
  year: number;
  /** 1–12, or undefined when only a year is known. */
  month?: number;
}

function parse(value: string): YM {
  const [y, m] = value.split('-');
  return { year: Number(y), month: m ? Number(m) : undefined };
}

export function formatDate(value: string | null): string {
  if (value === null) return 'Present';
  const { year, month } = parse(value);
  return month ? `${MONTHS[month - 1]} ${year}` : String(year);
}

export function formatRange(start: string, end: string | null): string {
  return `${formatDate(start)} – ${formatDate(end)}`;
}

/** Human duration such as "2 yrs 4 mos", inclusive of both months (LinkedIn style). */
export function formatDuration(start: string, end: string | null, now = new Date()): string {
  const s = parse(start);
  const e = end === null ? { year: now.getFullYear(), month: now.getMonth() + 1 } : parse(end);
  if (s.month === undefined || e.month === undefined) {
    const years = Math.max(1, e.year - s.year);
    return `${years} yr${years === 1 ? '' : 's'}`;
  }
  const total = (e.year - s.year) * 12 + (e.month - s.month) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years === 1 ? '' : 's'}`);
  if (months) parts.push(`${months} mo${months === 1 ? '' : 's'}`);
  return parts.join(' ') || '1 mo';
}

export function yearsSince(year: number, now = new Date()): number {
  return now.getFullYear() - year;
}
