'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Info, Search, X } from 'lucide-react';
import {
  HospitalRateItem,
  HospitalTranslations,
  Lang,
  RateCategory,
} from '@/lib/hospital-data';
import { AnimatedHeading } from './MotionPrimitives';

interface HospitalRateCardProps {
  lang: Lang;
  t: HospitalTranslations;
  rates: HospitalRateItem[];
}

const CATEGORIES: RateCategory[] = [
  'all',
  'consultation',
  'lab',
  'treatment',
  'procedure',
  'rooms',
];

export default function HospitalRateCard({ lang, t, rates }: HospitalRateCardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<RateCategory>('all');

  const filteredRates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rates.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.name.en.toLowerCase().includes(q) ||
        item.name.mr.toLowerCase().includes(q) ||
        item.name.hi.toLowerCase().includes(q) ||
        t.rateCard.tabs[item.category].toLowerCase().includes(q)
      );
    });
  }, [rates, searchQuery, activeCategory, t]);

  return (
    <section id="rate-card" className="py-16 md:py-20 bg-[#ECFDF5]/65">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <AnimatedHeading>{t.rateCard.heading}</AnimatedHeading>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.rateCard.subheading}
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.rateCard.searchPlaceholder}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none"
              aria-label={t.rateCard.searchPlaceholder}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6"
          role="tablist"
          aria-label="Rate categories"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-all active:scale-[0.98] cursor-pointer ${
                  active
                    ? 'bg-[#0F766E] text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {t.rateCard.tabs[cat]}
              </button>
            );
          })}
        </div>

        {/* Table / Cards with Smooth Language-Switch Fade */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lang}-${activeCategory}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-6 w-12">#</th>
                      <th className="py-3.5 px-6">{t.rateCard.colService}</th>
                      <th className="py-3.5 px-6 w-48">{t.rateCard.colCategory}</th>
                      <th className="py-3.5 px-6 w-40 text-right">{t.rateCard.colRate}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredRates.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-12 px-6 text-center text-sm text-slate-500">
                          {t.rateCard.noResults}
                        </td>
                      </tr>
                    ) : (
                      filteredRates.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-[#ECFDF5]/45 transition-colors">
                          <td className="py-3.5 px-6 text-xs font-medium text-slate-400 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </td>
                          <td className="py-3.5 px-6 font-medium text-sm text-slate-900">
                            {item.name[lang]}
                          </td>
                          <td className="py-3.5 px-6 text-xs font-medium text-slate-500">
                            {t.rateCard.tabs[item.category]}
                          </td>
                          <td className="py-3.5 px-6 text-right font-heading font-bold text-base text-[#0F766E] tabular-nums">
                            ₹{item.rate.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="md:hidden divide-y divide-slate-100">
                {filteredRates.length === 0 ? (
                  <div className="py-10 px-4 text-center text-sm text-slate-500">
                    {t.rateCard.noResults}
                  </div>
                ) : (
                  filteredRates.map((item) => (
                    <div key={item.id} className="px-4 py-3.5 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 leading-snug">
                          {item.name[lang]}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {t.rateCard.tabs[item.category]}
                        </p>
                      </div>
                      <div className="font-heading font-bold text-base text-[#0F766E] tabular-nums shrink-0">
                        ₹{item.rate.toLocaleString('en-IN')}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 bg-white rounded-2xl border border-[#0F766E]/25 p-5 sm:p-6 flex items-start gap-3.5 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#0F766E] inline-flex items-center justify-center shrink-0">
            <Info className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-sm sm:text-base text-slate-900">
              {t.rateCard.noteTitle}
            </h3>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">{t.rateCard.noteBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
