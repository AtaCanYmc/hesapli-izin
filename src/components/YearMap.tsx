'use client';

import { useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';
import { buildYearCalendar } from '../lib/optimizerEngine';
import { useLeaveStore } from '../store/useLeaveStore';
import { CalendarDay, LeaveOpportunity } from '../types/holiday';

interface YearMapProps {
  year: number;
  opportunity: LeaveOpportunity | null;
}

const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

const DAY_CLASS: Record<CalendarDay['type'], string> = {
  work: 'bg-zinc-200/70 dark:bg-zinc-800/70',
  weekend: 'bg-zinc-400/70 dark:bg-zinc-600',
  holiday: 'bg-rose-500',
  'half-day': 'bg-amber-500',
  leave: 'bg-blue-600 dark:bg-blue-500',
};

const LEGEND = [
  { label: 'Hafta sonu', className: DAY_CLASS.weekend },
  { label: 'Resmî tatil', className: DAY_CLASS.holiday },
  { label: 'Arefe', className: DAY_CLASS['half-day'] },
  { label: 'İzin günü', className: 'bg-emerald-600 dark:bg-emerald-500' },
];

export default function YearMap({ year, opportunity }: YearMapProps) {
  const { customHolidays, selectedPackages } = useLeaveStore();

  const months = useMemo(() => {
    const days = buildYearCalendar(year, customHolidays, selectedPackages);
    return MONTHS.map((_, month) => days.filter((day) => day.month === month));
  }, [year, customHolidays, selectedPackages]);

  const legend =
    selectedPackages.length > 0 ? [...LEGEND, { label: 'Sepetteki izin', className: DAY_CLASS.leave }] : LEGEND;

  const summary = opportunity
    ? {
        range: `${format(parseISO(opportunity.startDate), 'd MMMM', { locale: tr })} - ${format(
          parseISO(opportunity.endDate),
          'd MMMM',
          { locale: tr }
        )}`,
        leave: opportunity.leaveDaysRequired.toLocaleString('tr-TR'),
        off: opportunity.totalOffDays,
      }
    : null;

  return (
    <figure className="min-w-0">
      <div
        role="img"
        aria-label={
          summary
            ? `${year} yıl haritası. İncelenen plan: ${summary.range}, ${summary.leave} gün izinle ${summary.off} gün tatil.`
            : `${year} yıl haritası.`
        }
        className="space-y-[3px]"
      >
        {months.map((days, month) => (
          <div key={month} className="flex items-center gap-2">
            <span className="w-7 shrink-0 text-[11px] leading-none text-zinc-500 dark:text-zinc-400">
              {MONTHS[month]}
            </span>
            <div className="grid flex-1 grid-cols-[repeat(31,minmax(0,1fr))] gap-[2px] sm:gap-[3px]">
              {days.map((day) => {
                const isLeave = opportunity?.leaveDates.includes(day.date);
                const inRange =
                  opportunity && day.date >= opportunity.startDate && day.date <= opportunity.endDate;
                return (
                  <span
                    key={day.date}
                    className={`h-3 rounded-[2px] sm:h-3.5 ${
                      isLeave ? 'bg-emerald-600 dark:bg-emerald-500' : DAY_CLASS[day.type]
                    } ${inRange ? 'ring-1 ring-zinc-900 dark:ring-zinc-100' : ''}`}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <figcaption className="mt-4 flex flex-col gap-3 pl-9">
        {summary && (
          <p className="text-sm text-zinc-700 dark:text-zinc-300">
            <strong className="font-semibold text-zinc-900 dark:text-zinc-50">
              {summary.leave} gün izin, {summary.off} gün tatil.
            </strong>{' '}
            {summary.range} {year}
          </p>
        )}
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          {legend.map((item) => (
            <li key={item.label} className="flex items-center gap-1.5">
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-[2px] ${item.className}`} />
              {item.label}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
