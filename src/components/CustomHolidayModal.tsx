'use client';

import { FormEvent, useState } from 'react';
import { Trash2 } from 'lucide-react';
import Dialog from './Dialog';
import { formatDateList } from '../lib/formatDates';
import { useLeaveStore } from '../store/useLeaveStore';

interface CustomHolidayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CustomHolidayModal({ isOpen, onClose }: CustomHolidayModalProps) {
  const { selectedYear, customHolidays, addCustomHoliday, removeCustomHoliday } = useLeaveStore();
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [duration, setDuration] = useState<1.0 | 0.5>(1.0);

  const holidays = customHolidays
    .filter((h) => h.date.startsWith(`${selectedYear}`))
    .sort((a, b) => a.date.localeCompare(b.date));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !date) return;
    addCustomHoliday({
      name: name.trim(),
      date,
      duration,
      isArefe: duration === 0.5,
      type: 'public',
    });
    setName('');
    setDate('');
  };

  return (
    <Dialog isOpen={isOpen} title={`${selectedYear} özel tatilleri`} onClose={onClose}>
      <p className="text-sm leading-relaxed text-muted">
        Şirketinizin kapalı olduğu günleri ekleyin. Bu günler izninizden düşmez.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold sm:col-span-2">
          Tatilin adı
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Şirket kuruluş günü"
            className="field mt-1.5 font-normal placeholder:text-muted"
          />
        </label>
        <label className="text-sm font-semibold">
          Tarih
          <input
            type="date"
            required
            min={`${selectedYear}-01-01`}
            max={`${selectedYear}-12-31`}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="field mt-1.5 font-normal"
          />
        </label>
        <label className="text-sm font-semibold">
          Süre
          <select
            value={duration}
            onChange={(e) => setDuration(parseFloat(e.target.value) as 1.0 | 0.5)}
            className="field mt-1.5 font-normal"
          >
            <option value={1.0}>Tam gün</option>
            <option value={0.5}>Yarım gün</option>
          </select>
        </label>
        <button type="submit" className="btn btn-primary sm:col-span-2">
          Tatili ekle
        </button>
      </form>

      {holidays.length > 0 && (
        <ul className="mt-6 max-h-48 divide-y divide-line overflow-y-auto border-t border-line">
          {holidays.map((h) => (
            <li key={h.id} className="flex items-center justify-between gap-3 py-1">
              <span className="min-w-0 text-sm">
                <span className="block truncate font-semibold">{h.name}</span>
                <span className="text-muted">
                  {formatDateList([h.date])}
                  {h.duration === 0.5 && ', yarım gün'}
                </span>
              </span>
              <button
                type="button"
                onClick={() => removeCustomHoliday(h.id)}
                aria-label={`${h.name} tatilini sil`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted hover:text-holiday"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Dialog>
  );
}
