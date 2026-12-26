'use client';

import { useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Bookmark } from 'lucide-react';
import PackageActions from './PackageActions';
import { buildYearCalendar } from '../lib/optimizerEngine';
import { formatDateList, formatNumber, formatRange } from '../lib/formatDates';
import { useLeaveStore } from '../store/useLeaveStore';
import { LeaveOpportunity } from '../types/holiday';

interface ResultHeroProps {
  year: number;
  opportunity: LeaveOpportunity | null;
  onAdd: (opportunity: LeaveOpportunity) => void;
}

const WEEKDAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

function BreakCalendar({ year, opportunity }: { year: number; opportunity: LeaveOpportunity }) {
  const { customHolidays } = useLeaveStore();
  const days = useMemo(
    () =>
      buildYearCalendar(year, customHolidays).filter(
        (day) => day.date >= opportunity.startDate && day.date <= opportunity.endDate
      ),
    [year, customHolidays, opportunity]
  );

  return (
    <div className="rounded-2xl bg-sun p-3 text-petrol sm:p-4">
      <div aria-hidden="true" className="grid grid-cols-7 pb-2 text-center text-xs font-semibold">
        {WEEKDAYS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <ol className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const isLeave = opportunity.leaveDates.includes(day.date);
          const isHalf = day.type === 'half-day';
          let note = '';
          if (isLeave) note = isHalf ? 'Yarım izin' : 'İzin';
          else if (day.type === 'holiday') note = 'Tatil';
          return (
            <li
              key={day.date}
              title={day.holidayName}
              style={index === 0 ? { gridColumnStart: ((day.dayOfWeek + 6) % 7) + 1 } : undefined}
              className={`flex h-14 flex-col items-center justify-center rounded-lg ${
                isLeave ? 'bg-petrol text-white' : 'bg-white/35'
              } ${day.type === 'holiday' ? 'text-brick' : ''}`}
            >
              <span className="sr-only">{format(parseISO(day.date), 'd MMMM EEEE', { locale: tr })}</span>
              <span aria-hidden="true" className="text-xl font-bold leading-none tabular-nums">
                {day.dayNumber}
              </span>
              {note && <span className="type-narrow mt-1 text-[11px] font-semibold leading-none">{note}</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function ResultHero({ year, opportunity, onAdd }: ResultHeroProps) {
  const { selectedPackages, pinnedOpportunities, togglePinOpportunity } = useLeaveStore();

  if (!opportunity) {
    const leave = selectedPackages.reduce((sum, pkg) => sum + pkg.leaveDaysRequired, 0);
    const off = selectedPackages.reduce((sum, pkg) => sum + pkg.totalOffDays, 0);
    return (
      <section aria-live="polite">
        <h1 className="type-wide max-w-[14ch] text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
          {selectedPackages.length > 0
            ? `${formatNumber(leave)} gün izin, ${off} gün tatil.`
            : 'Bu ayarlarla tatil çıkmıyor.'}
        </h1>
        <p className="mt-4 max-w-prose text-muted">
          {selectedPackages.length > 0
            ? 'Kalan bütçeye uyan başka aralık yok. Devam etmek için bütçeyi artırın veya plandan bir tatil çıkarın.'
            : 'İzin bütçesini artırın ya da minimum blok kuralını kapatın.'}
        </p>
      </section>
    );
  }

  const isPinned = pinnedOpportunities.includes(opportunity.id);

  return (
    <section className="grid items-center gap-8 xl:grid-cols-[minmax(0,1fr)_24rem]">
      <div>
        <div aria-live="polite">
          <h1 className="type-wide text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            <span className="block">{formatNumber(opportunity.leaveDaysRequired)} gün izin,</span>
            <span className="block">{opportunity.totalOffDays} gün tatil.</span>
          </h1>
          <p className="mt-5 text-lg font-semibold">
            {formatRange(opportunity.startDate, opportunity.endDate)} {year}
          </p>
          <p className="mt-1 max-w-prose text-muted">
            İzin alacağınız günler: {formatDateList(opportunity.leaveDates)}.
            {opportunity.hasFridayPenalty &&
              ` Cuma kuralı ${formatNumber(opportunity.fridayPenaltyCount)} gün ekledi.`}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={() => onAdd(opportunity)} className="btn btn-primary">
            Plana ekle
          </button>
          <PackageActions opportunity={opportunity} />
          <button
            type="button"
            aria-pressed={isPinned}
            onClick={() => togglePinOpportunity(opportunity.id)}
            className="btn btn-quiet"
          >
            <Bookmark className={`h-4 w-4 ${isPinned ? 'fill-current' : ''}`} />
            {isPinned ? 'Kaydedildi' : 'Kaydet'}
          </button>
        </div>
      </div>
      <BreakCalendar year={year} opportunity={opportunity} />
    </section>
  );
}
