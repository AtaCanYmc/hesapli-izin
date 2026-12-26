import { format, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';

export const formatNumber = (value: number) =>
  value.toLocaleString('tr-TR', { maximumFractionDigits: 2 });

export function formatRange(start: string, end: string): string {
  const [from, to] = [parseISO(start), parseISO(end)];
  if (start === end) return format(from, 'd MMMM', { locale: tr });
  const sameMonth = from.getMonth() === to.getMonth();
  return `${format(from, sameMonth ? 'd' : 'd MMMM', { locale: tr })}${sameMonth ? '–' : ' – '}${format(
    to,
    'd MMMM',
    { locale: tr }
  )}`;
}

/** ['2027-03-08', '2027-03-12'] -> "8, 12 Mart" */
export function formatDateList(dates: string[]): string {
  const months = new Map<string, string[]>();
  for (const date of dates) {
    const month = format(parseISO(date), 'MMMM', { locale: tr });
    months.set(month, [...(months.get(month) ?? []), String(parseISO(date).getDate())]);
  }
  return Array.from(months, ([month, days]) => `${days.join(', ')} ${month}`).join(', ');
}
