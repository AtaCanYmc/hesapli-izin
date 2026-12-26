'use client';

import { useMemo } from 'react';
import { buildYearCalendar } from '../lib/optimizerEngine';
import { formatNumber, formatRange } from '../lib/formatDates';
import { useLeaveStore } from '../store/useLeaveStore';
import { CalendarDay, LeaveOpportunity } from '../types/holiday';

interface YearPlannerProps {
  year: number;
  selected: LeaveOpportunity | null;
  opportunities: LeaveOpportunity[];
  onSelect: (id: string) => void;
}

const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const WEEKDAYS = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'];
// A month starting on Sunday and lasting 31 days needs 37 weekday-aligned columns.
const COLUMNS = Array.from({ length: 37 }, (_, i) => i);
const GRID = 'grid flex-1 grid-cols-[repeat(37,minmax(0,1fr))]';

const covers = (pkg: LeaveOpportunity, date: string) => date >= pkg.startDate && date <= pkg.endDate;

export default function YearPlanner({ year, selected, opportunities, onSelect }: YearPlannerProps) {
  const { customHolidays, selectedPackages } = useLeaveStore();

  const months = useMemo(() => {
    const days = buildYearCalendar(year, customHolidays);
    return MONTHS.map((_, month) => days.filter((day) => day.month === month));
  }, [year, customHolidays]);

  const renderDay = (day: CalendarDay, _index: number, monthDays: CalendarDay[]) => {
    const firstWeekday = (monthDays[0].dayOfWeek + 6) % 7;
    const planned = selectedPackages.find((pkg) => covers(pkg, day.date));
    const previewed = selected && covers(selected, day.date) ? selected : null;
    const band = planned ?? previewed;
    const isLeave = Boolean(
      planned?.leaveDates.includes(day.date) || previewed?.leaveDates.includes(day.date)
    );
    const isHalf = day.type === 'half-day';
    const match = band ? undefined : opportunities.find((opp) => covers(opp, day.date));

    let surface = '';
    if (band) {
      surface = `bg-sun text-petrol ${day.date === band.startDate ? 'rounded-l-md' : ''} ${
        day.date === band.endDate ? 'rounded-r-md' : ''
      }`;
    } else if (day.type === 'holiday') {
      surface = 'max-sm:bg-holiday';
    } else if (day.type === 'weekend') {
      surface = 'bg-weekend text-muted';
    }

    const outline = previewed
      ? `border-y-2 border-ink ${day.date === previewed.startDate ? 'border-l-2' : ''} ${
          day.date === previewed.endDate ? 'border-r-2' : ''
        }`
      : '';

    let number = '';
    if (isLeave && !isHalf) number = 'bg-petrol text-white font-bold';
    else if (day.type === 'holiday') number = `font-bold ${band ? 'text-brick' : 'text-holiday'}`;

    return (
      <span
        key={previewed ? `${day.date}-${previewed.id}` : day.date}
        title={day.holidayName}
        onClick={match ? () => onSelect(match.id) : undefined}
        style={{
          gridColumnStart: firstWeekday + day.dayNumber,
          animationDelay: previewed
            ? `${Math.max(0, day.dayNumber - Number(previewed.startDate.slice(8))) * 25}ms`
            : undefined,
          gridRowStart: 1,
        }}
        className={`relative flex h-4 items-stretch sm:h-7 ${surface} ${outline} ${
          previewed ? 'band-day' : ''
        } ${match ? 'cursor-pointer hover:bg-sun/40' : ''}`}
      >
        {isHalf && (
          <span
            className={`absolute h-1/3 ${isLeave ? 'inset-x-px bottom-px rounded-sm bg-petrol' : 'inset-x-0 bottom-0 bg-holiday/60'}`}
          />
        )}
        <span
          className={`flex w-full justify-center text-[11px] leading-none tabular-nums ${
            isHalf ? 'pt-1' : 'items-center'
          } ${isLeave && !isHalf ? 'm-px rounded-[3px]' : ''} ${number}`}
        >
          <span className="hidden sm:inline">{day.dayNumber}</span>
        </span>
      </span>
    );
  };

  const description = [
    ...selectedPackages.map((pkg) => `Planda: ${formatRange(pkg.startDate, pkg.endDate)}`),
    ...(selected
      ? [
          `İncelenen: ${formatRange(selected.startDate, selected.endDate)}, ${formatNumber(
            selected.leaveDaysRequired
          )} gün izinle ${selected.totalOffDays} gün tatil`,
        ]
      : []),
  ].join('. ');

  return (
    <section aria-labelledby="yil-plani">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="yil-plani" className="type-wide text-xl font-bold">
          {year} planı
        </h2>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-3 w-5 rounded-sm bg-sun" /> Kesintisiz tatil
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-3 w-3 rounded-[3px] bg-petrol dark:ring-1 dark:ring-muted" /> İzin
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-3 w-3 rounded-[3px] bg-holiday" /> Resmî tatil
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="flex h-3 w-3 items-end rounded-[3px] border border-line">
              <span className="h-1/2 w-full bg-holiday/60" />
            </span>
            Yarım gün
          </li>
        </ul>
      </div>

      <div role="img" aria-label={`${year} yıl planı. ${description}`} className="type-narrow">
        <div className="mb-1 hidden gap-2 text-[11px] text-muted sm:flex">
          <span className="w-8 shrink-0" />
          <span className={GRID}>
            {COLUMNS.map((column) => (
              <span key={column} className="text-center">
                {WEEKDAYS[column % 7]}
              </span>
            ))}
          </span>
        </div>
        {months.map((days, month) => (
          <div key={month} className="flex items-center gap-2 border-t border-line py-[3px] last:border-b">
            <span className="w-8 shrink-0 text-xs font-semibold text-muted">{MONTHS[month]}</span>
            <div className={GRID}>{days.map(renderDay)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
