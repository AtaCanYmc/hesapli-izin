'use client';

import { useEffect, useRef, useState } from 'react';
import { CalendarPlus, Copy, MessageCircle, Printer, Share2 } from 'lucide-react';
import {
  downloadIcsFile,
  formatShareText,
  shareOpportunityNative,
  shareOpportunityWhatsApp,
  triggerPdfPrint,
} from '../lib/exportUtils';
import { LeaveOpportunity } from '../types/holiday';

export default function PackageActions({ opportunity }: { opportunity: LeaveOpportunity }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  const copy = async () => {
    await navigator.clipboard.writeText(formatShareText(opportunity));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const actions = [
    { label: 'Takvime ekle (.ics)', icon: CalendarPlus, run: () => downloadIcsFile(opportunity) },
    { label: 'İzin dilekçesini yazdır', icon: Printer, run: () => triggerPdfPrint(opportunity) },
    { label: 'WhatsApp’ta paylaş', icon: MessageCircle, run: () => shareOpportunityWhatsApp(opportunity) },
    { label: 'Başka uygulamada paylaş', icon: Share2, run: () => shareOpportunityNative(opportunity) },
    { label: 'Metni kopyala', icon: Copy, run: copy },
  ];

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-quiet"
      >
        {copied ? 'Kopyalandı' : 'Paylaş veya indir'}
      </button>
      {isOpen && (
        <ul className="absolute left-0 top-full z-20 mt-2 w-64 rounded-xl border border-line bg-surface p-1.5 shadow-xl shadow-petrol/15">
          {actions.map(({ label, icon: Icon, run }) => (
            <li key={label}>
              <button
                type="button"
                onClick={() => {
                  run();
                  setIsOpen(false);
                }}
                className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm hover:bg-weekend"
              >
                <Icon className="h-4 w-4 text-muted" />
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
