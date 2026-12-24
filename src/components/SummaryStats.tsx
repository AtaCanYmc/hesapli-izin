'use client';

import { LeaveOpportunity } from '../types/holiday';

interface SummaryStatsProps {
  opportunities: LeaveOpportunity[];
}

export default function SummaryStats({ opportunities }: SummaryStatsProps) {
  if (opportunities.length === 0) return null;

  const scores = opportunities.map((o) => o.efficiencyScore);
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  const formatNumber = (value: number) => value.toLocaleString('tr-TR', { maximumFractionDigits: 2 });

  const stats = [
    { label: 'En uzun blok', value: `${Math.max(...opportunities.map((o) => o.totalOffDays))} gün` },
    { label: 'En yüksek verimlilik', value: `${formatNumber(Math.max(...scores))}x` },
    { label: 'Ortalama verimlilik', value: `${formatNumber(Number(average.toFixed(1)))}x` },
    { label: 'Bulunan paket', value: String(opportunities.length) },
  ];

  return (
    <dl className="mb-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-zinc-200 py-5 dark:border-zinc-800 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt className="text-xs text-zinc-600 dark:text-zinc-400">{stat.label}</dt>
          <dd className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-zinc-900 dark:text-zinc-100">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
