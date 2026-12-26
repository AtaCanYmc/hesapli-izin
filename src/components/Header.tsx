'use client';

import { useEffect, useState } from 'react';
import { Check, Download, Moon, Share2, Sun, WifiOff } from 'lucide-react';
import logo from '../app/icon1.png';
import { SUPPORTED_YEARS } from '../lib/turkeyHolidays';
import { SITE_URL } from '../lib/site';
import { useLeaveStore } from '../store/useLeaveStore';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const ICON_BUTTON = 'flex h-11 w-11 items-center justify-center rounded-lg text-ink hover:bg-weekend';

export default function Header() {
  const { selectedYear, setSelectedYear, theme, toggleTheme } = useLeaveStore();
  const [isOnline, setIsOnline] = useState(true);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const updateOnline = () => setIsOnline(navigator.onLine);
    const captureInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    updateOnline();
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    window.addEventListener('beforeinstallprompt', captureInstall);
    return () => {
      window.removeEventListener('online', updateOnline);
      window.removeEventListener('offline', updateOnline);
      window.removeEventListener('beforeinstallprompt', captureInstall);
    };
  }, []);

  const handleInstall = async () => {
    await installPrompt?.prompt();
    setInstallPrompt(null);
  };

  const handleShare = async () => {
    if (navigator.share) {
      // Rejects when the person closes the share sheet, which needs no response.
      await navigator.share({ title: 'Hesaplı İzin', url: SITE_URL }).catch(() => undefined);
      return;
    }
    await navigator.clipboard.writeText(SITE_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img src={logo.src} alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
          <p className="type-wide font-bold max-[400px]:sr-only">Hesaplı İzin</p>
        </div>

        <div className="flex items-center gap-1">
          {!isOnline && (
            <span className="mr-2 flex items-center gap-1.5 text-sm text-muted">
              <WifiOff className="h-4 w-4" /> Çevrimdışı
            </span>
          )}
          {installPrompt && (
            <button type="button" onClick={handleInstall} className="btn btn-quiet mr-1">
              <Download className="h-4 w-4" /> Yükle
            </button>
          )}
          <select
            aria-label="Yıl"
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value, 10))}
            className="field mr-1 w-auto font-semibold tabular-nums"
          >
            {SUPPORTED_YEARS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleShare}
            aria-label={copied ? 'Bağlantı kopyalandı' : 'Uygulamayı paylaş'}
            title={copied ? 'Bağlantı kopyalandı' : 'Uygulamayı paylaş'}
            className={ICON_BUTTON}
          >
            {copied ? <Check className="h-5 w-5" /> : <Share2 className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
            title={theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
            className={ICON_BUTTON}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
