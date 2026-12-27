'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { RefreshCw, RotateCcw } from 'lucide-react';
import { Lang } from '@/lib/hospital-data';
import {
  BedCategoryItem,
  EXTRAS_TRANSLATIONS,
  INITIAL_BED_AVAILABILITY,
} from '@/lib/hospital-extras-data';
import { AnimatedHeading } from './MotionPrimitives';

interface LiveBedAvailabilitySectionProps {
  lang: Lang;
}

function getBedStatus(available: number, total: number) {
  const ratio = available / total;
  if (ratio <= 0.2) {
    return {
      key: 'almostFull' as const,
      barColor: 'bg-red-600',
      badgeText: 'text-red-700',
      dotColor: 'bg-red-600',
      cardRing: 'border-red-200/80',
    };
  }
  if (ratio <= 0.35) {
    return {
      key: 'limited' as const,
      barColor: 'bg-amber-500',
      badgeText: 'text-amber-700',
      dotColor: 'bg-amber-500',
      cardRing: 'border-amber-200/80',
    };
  }
  return {
    key: 'available' as const,
    barColor: 'bg-emerald-600',
    badgeText: 'text-emerald-700',
    dotColor: 'bg-emerald-600',
    cardRing: 'border-slate-200',
  };
}

export default function LiveBedAvailabilitySection({
  lang,
}: LiveBedAvailabilitySectionProps) {
  const [beds, setBeds] = useState<BedCategoryItem[]>(INITIAL_BED_AVAILABILITY);
  const [pulseKey, setPulseKey] = useState(0);

  const t = EXTRAS_TRANSLATIONS[lang].beds;

  const handleSimulateUpdate = () => {
    setBeds((prev) =>
      prev.map((item) => {
        const delta = Math.floor(Math.random() * 3) - 1; // -1, 0, or +1
        const nextAvail = Math.max(0, Math.min(item.total, item.available + delta));
        // Guarantee visible motion by nudging by 1 if delta hit 0 or boundary
        const finalAvail =
          nextAvail === item.available
            ? item.available > 1
              ? item.available - 1
              : item.available + 1
            : nextAvail;
        return { ...item, available: finalAvail };
      })
    );
    setPulseKey((k) => k + 1);
  };

  const handleReset = () => {
    setBeds(INITIAL_BED_AVAILABILITY);
    setPulseKey((k) => k + 1);
  };

  return (
    <section id="bed-availability" className="py-16 md:py-20 bg-[#ECFDF5]/55">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <AnimatedHeading>{t.heading}</AnimatedHeading>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>
                {t.lastUpdated}: {t.justNow}
              </span>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 active:scale-[0.98] text-slate-700 text-xs sm:text-sm font-medium transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.resetBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleSimulateUpdate}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.simulateBtn}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {beds.map((item, idx) => {
            const status = getBedStatus(item.available, item.total);
            const pct = Math.round((item.available / item.total) * 100);
            const statusLabel =
              status.key === 'almostFull'
                ? t.statusAlmostFull
                : status.key === 'limited'
                  ? t.statusLimited
                  : t.statusAvailable;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`bg-white rounded-2xl border ${status.cardRing} p-6 shadow-sm flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading font-bold text-base text-slate-900">
                      {item.label[lang]}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${status.badgeText} whitespace-nowrap shrink-0`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${status.dotColor}`}
                        aria-hidden="true"
                      />
                      {statusLabel}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <motion.span
                      key={`${item.id}-${item.available}-${pulseKey}`}
                      initial={{ scale: 1.12, opacity: 0.6 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.28 }}
                      className="font-heading font-bold text-4xl sm:text-5xl text-slate-900 tabular-nums"
                    >
                      {item.available}
                    </motion.span>
                    <span className="text-sm text-slate-500 tabular-nums">
                      / {item.total}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    {item.unitLabel[lang]} {t.outOf} {item.total}
                  </p>
                </div>

                {/* Smooth Animated Progress Bar */}
                <div className="mt-5 h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${status.barColor}`}
                    initial={false}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-6 text-xs sm:text-sm text-slate-600 text-center">{t.note}</p>
      </div>
    </section>
  );
}
