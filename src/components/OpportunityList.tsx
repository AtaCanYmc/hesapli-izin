'use client';

import { useEffect, useState } from 'react';
import { Bookmark, Plus } from 'lucide-react';
import { downloadCsvExport } from '../lib/exportUtils';
import { formatNumber, formatRange } from '../lib/formatDates';
import { useLeaveStore } from '../store/useLeaveStore';
import { LeaveOpportunity } from '../types/holiday';

interface OpportunityListProps {
  year: number;
  opportunities: LeaveOpportunity[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onAdd: (opportunity: LeaveOpportunity) => void;
}

const PAGE_SIZE = 8;

/** Leave spent against days gained, one mark per day. */
function Ratio({ opportunity }: { opportunity: LeaveOpportunity }) {
  const spent = Math.min(opportunity.leaveDaysRequired / opportunity.totalOffDays, 1) * 100;
  return (
    <span
      aria-hidden="true"
      className="block h-3.5 rounded bg-sun p-0.5"
      style={{ width: `${(opportunity.totalOffDays / 17) * 100}%` }}
    >
      <span className="block h-full rounded-[2px] bg-petrol" style={{ width: `${spent}%` }} />
    </span>
  );
}

export default function OpportunityList({
  year,
  opportunities,
  selectedId,
  onSelect,
  onAdd,
}: OpportunityListProps) {
  const { pinnedOpportunities, selectedPackages } = useLeaveStore();
  const [showAll, setShowAll] = useState(false);
  const [onlyPinned, setOnlyPinned] = useState(false);

  const pinned = opportunities.filter((opp) => pinnedOpportunities.includes(opp.id));
  const isFiltered = onlyPinned && pinned.length > 0;
  const source = isFiltered ? pinned : opportunities;
  const visible = showAll ? source : source.slice(0, PAGE_SIZE);

  useEffect(() => setShowAll(false), [opportunities]);

  if (opportunities.length === 0) return null;

  return (
    <section aria-labelledby="secenekler">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 id="secenekler" className="type-wide text-xl font-bold">
          {selectedPackages.length > 0 ? 'Kalan izninizle' : 'Seçenekler'}{' '}
          <span className="font-normal text-muted">{source.length}</span>
        </h2>
        <div className="flex flex-wrap gap-2">
          {pinned.length > 0 && (
            <button
              type="button"
              aria-pressed={isFiltered}
              onClick={() => setOnlyPinned(!onlyPinned)}
              className={`btn ${isFiltered ? 'btn-primary' : 'btn-quiet'}`}
            >
              Kaydedilenler ({pinned.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => downloadCsvExport(opportunities, year)}
            className="btn btn-quiet"
          >
            Excel için indir
          </button>
        </div>
      </div>

      <ul className="divide-y divide-line border-y border-line">
        {visible.map((opp) => {
          const isSelected = opp.id === selectedId;
          const range = formatRange(opp.startDate, opp.endDate);
          return (
            <li key={opp.id} className={`flex items-center gap-2 ${isSelected ? 'bg-surface' : ''}`}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(opp.id)}
                className="grid min-w-0 flex-1 grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-3 py-3 text-left hover:bg-surface focus-visible:-outline-offset-2 sm:grid-cols-[11rem_1fr_11rem]"
              >
                <span className="flex items-center gap-2 font-semibold">
                  {range}
                  {pinnedOpportunities.includes(opp.id) && (
                    <Bookmark aria-label="Kaydedildi" className="h-3.5 w-3.5 shrink-0 fill-current" />
                  )}
                </span>
                <span className="order-last col-span-2 sm:order-none sm:col-span-1">
                  <Ratio opportunity={opp} />
                </span>
                <span className="text-right text-sm tabular-nums text-muted">
                  {formatNumber(opp.leaveDaysRequired)} izin,{' '}
                  <strong className="text-base text-ink">{opp.totalOffDays} tatil</strong>
                </span>
              </button>
              <button
                type="button"
                onClick={() => onAdd(opp)}
                aria-label={`${range} tatilini plana ekle`}
                title="Plana ekle"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-ink hover:text-paper"
              >
                <Plus className="h-5 w-5" />
              </button>
            </li>
          );
        })}
      </ul>

      {source.length > PAGE_SIZE && (
        <button type="button" onClick={() => setShowAll(!showAll)} className="btn btn-quiet mt-4">
          {showAll ? 'Daha az göster' : `${source.length - PAGE_SIZE} seçenek daha göster`}
        </button>
      )}
    </section>
  );
}
