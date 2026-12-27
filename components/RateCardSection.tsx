'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Info, Search, X } from 'lucide-react';
import { Lang, RateCategory, RateItem, TranslationPack } from '@/lib/clinic-data';

interface RateCardSectionProps {
  lang: Lang;
  t: TranslationPack;
  rates: RateItem[];
}

const CATEGORIES: RateCategory[] = ['all', 'consultation', 'lab', 'treatment', 'procedure'];

export default function RateCardSection({ lang, t, rates }: RateCardSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<RateCategory>('all');

  const filteredRates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rates.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      // Search across all 3 languages so users can type in Marathi, Hindi, or English
      return (
        item.name.en.toLowerCase().includes(q) ||
        item.name.mr.toLowerCase().includes(q) ||
        item.name.hi.toLowerCase().includes(q) ||
        t.rateCard.tabs[item.category].toLowerCase().includes(q)
      );
    });
  }, [rates, searchQuery, activeCategory, t]);

  return (
    <section id="rate-card" className="py-16 md:py-20 bg-[#ECFDF5]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight [text-wrap:balance]">
              {t.rateCard.heading}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.rateCard.subheading}
            </p>
          </div>

          {/* Search Input */}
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
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none transition-colors"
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
          aria-label="Service categories"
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
                className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                  active
                    ? 'bg-[#0F766E] text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {t.rateCard.tabs[cat]}
              </button>
            );
          })}
        </div>

        {/* Main Rate Card Surface */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden"
        >
          {/* Desktop Table */}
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
                    <tr
                      key={item.id}
                      className="hover:bg-[#ECFDF5]/45 transition-colors"
                    >
                      <td className="py-3.5 px-6 text-xs font-medium text-slate-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-6">
                        <span className="font-medium text-sm text-slate-900">
                          {item.name[lang]}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-xs font-medium text-slate-500">
                        {t.rateCard.tabs[item.category]}
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <span className="font-heading font-bold text-base text-[#0F766E] tabular-nums">
                          ₹{item.rate.toLocaleString('en-IN')}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Rows */}
          <div className="md:hidden divide-y divide-slate-100">
            {filteredRates.length === 0 ? (
              <div className="py-10 px-4 text-center text-sm text-slate-500">
                {t.rateCard.noResults}
              </div>
            ) : (
              filteredRates.map((item) => (
                <div
                  key={item.id}
                  className="px-4 py-3.5 flex items-center justify-between gap-4"
                >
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

        {/* Bottom Note + In-House Lab Visual Context */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-[#0F766E]/25 p-5 sm:p-6 flex items-start gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#0F766E] inline-flex items-center justify-center shrink-0">
              <Info className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-sm sm:text-base text-slate-900">
                {t.rateCard.noteTitle}
              </h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                {t.rateCard.noteBody}
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-sm border border-slate-200/80 min-h-[140px]">
            <Image
              src="/images/clinic-lab.jpg"
              alt={t.rateCard.labCaption}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/25 to-transparent flex items-end p-4">
              <p className="text-xs font-medium text-white leading-snug">
                {t.rateCard.labCaption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
