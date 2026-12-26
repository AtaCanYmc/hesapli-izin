'use client';

import { CSSProperties, useState } from 'react';
import { X } from 'lucide-react';
import CustomHolidayModal from './CustomHolidayModal';
import { formatDateList, formatNumber, formatRange } from '../lib/formatDates';
import { sharePlanWhatsApp } from '../lib/exportUtils';
import { useLeaveStore } from '../store/useLeaveStore';
import { OptimizationMode } from '../types/holiday';

const MODES: { id: OptimizationMode; name: string; hint: string }[] = [
  { id: 'max-roi', name: 'En verimli', hint: 'Her izin gününe en çok tatil' },
  { id: 'long-block', name: 'En uzun', hint: 'Bölünmeden en çok gün' },
  { id: 'arefe-focused', name: 'Arefe öncelikli', hint: 'Yarım günleri kullanan tatiller' },
];

const MIN_BUDGET = 1;
const MAX_BUDGET = 25;
const BLOCK_OPTIONS = [5, 7, 9, 10, 14];

interface SwitchProps {
  label: string;
  hint: string;
  checked: boolean;
  onChange: () => void;
}

function Switch({ label, hint, checked, onChange }: SwitchProps) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 py-2.5">
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-sm text-white/70">{hint}</span>
      </span>
      <input type="checkbox" role="switch" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative mt-0.5 h-6 w-10 shrink-0 rounded-full bg-white/25 transition-colors after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-sun peer-checked:after:translate-x-4 peer-checked:after:bg-petrol peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sun"
      />
    </label>
  );
}

export default function ControlPanel() {
  const store = useLeaveStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { leaveBudget, selectedPackages, customHolidays, selectedYear, minBlockDays } = store;
  const used = selectedPackages.reduce((sum, pkg) => sum + pkg.leaveDaysRequired, 0);
  const totalOff = selectedPackages.reduce((sum, pkg) => sum + pkg.totalOffDays, 0);
  const customCount = customHolidays.filter((h) => h.date.startsWith(`${selectedYear}`)).length;
  const fill = ((leaveBudget - MIN_BUDGET) / (MAX_BUDGET - MIN_BUDGET)) * 100;

  const handleReset = () => {
    const hasWork = selectedPackages.length > 0 || customHolidays.length > 0;
    if (!hasWork || window.confirm('Planınız, özel tatilleriniz ve ayarlarınız silinecek. Devam edilsin mi?')) {
      store.resetAll();
    }
  };

  return (
    <aside aria-label="Plan ayarları" className="on-panel rounded-2xl bg-panel p-5 text-white sm:p-6 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="butce" className="text-sm font-semibold">
            Yıllık izin bütçesi
          </label>
          <output htmlFor="butce" className="type-wide text-2xl font-bold tabular-nums">
            {formatNumber(leaveBudget)} gün
          </output>
        </div>
        <input
          id="butce"
          type="range"
          min={MIN_BUDGET}
          max={MAX_BUDGET}
          step={0.5}
          value={leaveBudget}
          onChange={(e) => store.setLeaveBudget(parseFloat(e.target.value))}
          className="range mt-1"
          style={{ '--fill': `${fill}%` } as CSSProperties}
        />
      </div>

      {selectedPackages.length > 0 && (
        <section aria-labelledby="planim" className="mt-4 rounded-xl bg-sun p-4 text-petrol">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="planim" className="font-bold">
              Planınız
            </h2>
            <span className="text-sm font-semibold">{totalOff} gün tatil</span>
          </div>
          <ul className="mt-2 divide-y divide-petrol/20 border-y border-petrol/20">
            {selectedPackages.map((pkg) => (
              <li key={pkg.id} className="flex items-center justify-between gap-2 py-1.5 text-sm">
                <span>
                  <span className="block font-semibold">{formatRange(pkg.startDate, pkg.endDate)}</span>
                  {formatNumber(pkg.leaveDaysRequired)} gün izin, {pkg.totalOffDays} gün tatil
                  <span className="block">İzin günleri: {formatDateList(pkg.leaveDates)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => store.removePackageFromPlan(pkg.id)}
                  aria-label={`${formatRange(pkg.startDate, pkg.endDate)} tatilini plandan çıkar`}
                  className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-petrol/10 focus-visible:outline-petrol"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            Kalan izin: <strong>{formatNumber(Math.max(0, leaveBudget - used))} gün</strong>
          </p>
          <button
            type="button"
            onClick={() => sharePlanWhatsApp(selectedPackages, selectedYear)}
            className="btn mt-3 w-full bg-petrol text-white hover:bg-petrol/85 focus-visible:outline-petrol"
          >
            Planı WhatsApp’ta paylaş
          </button>
        </section>
      )}

      <fieldset className="mt-6 border-t border-white/15 pt-5">
        <legend className="float-left mb-2 text-sm font-semibold">Hangi tatiller önce gelsin?</legend>
        <div className="clear-both grid gap-1">
          {MODES.map((mode) => (
            <label
              key={mode.id}
              className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg px-3 py-2 hover:bg-white/5 has-[:checked]:bg-white/10"
            >
              <input
                type="radio"
                name="mode"
                checked={store.algorithmMode === mode.id}
                onChange={() => store.setAlgorithmMode(mode.id)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-sun"
              />
              <span>
                <span className="block text-sm font-semibold">{mode.name}</span>
                <span className="block text-sm text-white/70">{mode.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <section aria-labelledby="kurallar" className="mt-6 border-t border-white/15 pt-5">
        <h2 id="kurallar" className="mb-1 text-sm font-semibold">
          İşyeri kuralları
        </h2>
        <Switch
          label="Cuma izni 2 gün sayılır"
          hint="Cumartesi de izinden düşüyorsa açın"
          checked={store.includeFridayPenalty}
          onChange={store.toggleFridayPenalty}
        />
        <Switch
          label="Önce uzun blok"
          hint={`Planda en az ${minBlockDays} günlük bir tatil olsun`}
          checked={store.minBlockEnabled}
          onChange={store.toggleMinBlockEnabled}
        />
        {store.minBlockEnabled && (
          <label className="flex items-center justify-between gap-4 pb-2 text-sm">
            Bloğun en kısa süresi
            <select
              value={minBlockDays}
              onChange={(e) => store.setMinBlockDays(parseInt(e.target.value, 10))}
              className="field w-auto"
            >
              {BLOCK_OPTIONS.map((days) => (
                <option key={days} value={days}>
                  {days} gün
                </option>
              ))}
            </select>
          </label>
        )}
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="btn mt-3 w-full border border-white/30 hover:border-white"
        >
          {customCount > 0 ? `Özel tatilleri düzenle (${customCount})` : 'Özel tatil ekle'}
        </button>
      </section>

      <button
        type="button"
        onClick={handleReset}
        className="mt-3 min-h-11 w-full text-sm text-white/70 underline-offset-4 hover:text-white hover:underline"
      >
        Her şeyi sıfırla
      </button>

      <CustomHolidayModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </aside>
  );
}
