'use client';

import { useEffect, useMemo, useState } from 'react';
import BlockLeaveWarningModal from '../components/BlockLeaveWarningModal';
import ControlPanel from '../components/ControlPanel';
import Header from '../components/Header';
import OpportunityList from '../components/OpportunityList';
import ResultHero from '../components/ResultHero';
import { HowItWorks, SiteFooter } from '../components/SiteInfo';
import YearPlanner from '../components/YearPlanner';
import { calculateLeaveOpportunities } from '../lib/optimizerEngine';
import { getDefaultYear } from '../lib/turkeyHolidays';
import { useLeaveStore } from '../store/useLeaveStore';
import { LeaveOpportunity } from '../types/holiday';

// Shorter first packages trigger the advice to plan a long block first.
const SHORT_BREAK_DAYS = 7;

export default function Home() {
  const {
    leaveBudget,
    selectedYear,
    algorithmMode,
    includeFridayPenalty,
    minBlockEnabled,
    minBlockDays,
    customHolidays,
    selectedPackages,
    selectedOpportunityId,
    setSelectedOpportunityId,
    addPackageToPlan,
  } = useLeaveStore();
  const [shortBreak, setShortBreak] = useState<LeaveOpportunity | null>(null);

  // Statik HTML ile uyum için yıl, ilk çizimden sonra güncellenir. Geçmiş yıla ait sepet varsa korunur.
  useEffect(() => {
    const { selectedYear: storedYear, selectedPackages: storedPackages, setSelectedYear } =
      useLeaveStore.getState();
    const defaultYear = getDefaultYear();
    if (storedYear < defaultYear && storedPackages.length === 0) setSelectedYear(defaultYear);
  }, []);

  const opportunities = useMemo(
    () =>
      calculateLeaveOpportunities(
        selectedYear,
        leaveBudget,
        algorithmMode,
        includeFridayPenalty,
        minBlockEnabled,
        minBlockDays,
        customHolidays,
        selectedPackages
      ),
    [
      selectedYear,
      leaveBudget,
      algorithmMode,
      includeFridayPenalty,
      minBlockEnabled,
      minBlockDays,
      customHolidays,
      selectedPackages,
    ]
  );

  const selected =
    opportunities.find((opp) => opp.id === selectedOpportunityId) ?? opportunities[0] ?? null;

  const handleAdd = (opportunity: LeaveOpportunity) => {
    if (selectedPackages.length === 0 && opportunity.totalOffDays < SHORT_BREAK_DAYS) {
      setShortBreak(opportunity);
    } else {
      addPackageToPlan(opportunity);
    }
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[84rem] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid items-start gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-x-12">
          <div className="lg:col-start-2 lg:row-start-1">
            <ResultHero year={selectedYear} opportunity={selected} onAdd={handleAdd} />
          </div>
          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-stretch">
            <ControlPanel />
          </div>
          <div className="min-w-0 space-y-12 lg:col-start-2 lg:row-start-2">
            <YearPlanner
              year={selectedYear}
              selected={selected}
              opportunities={opportunities}
              onSelect={setSelectedOpportunityId}
            />
            <OpportunityList
              year={selectedYear}
              opportunities={opportunities}
              selectedId={selected?.id ?? null}
              onSelect={setSelectedOpportunityId}
              onAdd={handleAdd}
            />
          </div>
        </div>
        <HowItWorks />
      </main>
      <SiteFooter />
      <BlockLeaveWarningModal opportunity={shortBreak} onClose={() => setShortBreak(null)} />
    </>
  );
}
