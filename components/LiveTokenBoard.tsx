'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { TranslationPack } from '@/lib/clinic-data';

interface LiveTokenBoardProps {
  t: TranslationPack;
}

const INITIAL_SERVING = 14;
const INITIAL_WAITING = 6;
const AVG_MINUTES_PER_PATIENT = 4.2;

export default function LiveTokenBoard({ t }: LiveTokenBoardProps) {
  const [nowServing, setNowServing] = useState(INITIAL_SERVING);
  const [waitingCount, setWaitingCount] = useState(INITIAL_WAITING);

  const nextToken = nowServing + 1;
  const estMinutes = waitingCount === 0 ? 0 : Math.max(5, Math.round(waitingCount * AVG_MINUTES_PER_PATIENT));

  const handleSimulateNext = () => {
    setNowServing((prev) => prev + 1);
    setWaitingCount((prev) => Math.max(0, prev - 1));
  };

  const handleReset = () => {
    setNowServing(INITIAL_SERVING);
    setWaitingCount(INITIAL_WAITING);
  };

  return (
    <section id="live-token" className="py-16 md:py-20 bg-[#ECFDF5]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight [text-wrap:balance]">
            {t.token.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.token.subheading}
          </p>
        </div>

        {/* Digital Token Display Board */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 lg:p-10 shadow-lg"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Now Serving */}
            <div className="rounded-2xl bg-[#0F766E] p-5 sm:p-6 flex flex-col justify-between">
              <p className="text-xs sm:text-sm font-medium text-teal-100">
                {t.token.nowServing}
              </p>
              <p
                key={nowServing}
                className="mt-3 font-heading font-bold text-5xl sm:text-6xl text-white tabular-nums tracking-tight"
              >
                {String(nowServing).padStart(2, '0')}
              </p>
            </div>

            {/* Next Token */}
            <div className="rounded-2xl bg-slate-800 border border-slate-700 p-5 sm:p-6 flex flex-col justify-between">
              <p className="text-xs sm:text-sm font-medium text-slate-300">
                {t.token.nextToken}
              </p>
              <p className="mt-3 font-heading font-bold text-5xl sm:text-6xl text-teal-300 tabular-nums tracking-tight">
                {String(nextToken).padStart(2, '0')}
              </p>
            </div>

            {/* Waiting Patients */}
            <div className="rounded-2xl bg-slate-800 border border-slate-700 p-5 sm:p-6 flex flex-col justify-between">
              <p className="text-xs sm:text-sm font-medium text-slate-300">
                {t.token.waitingCount}
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-heading font-bold text-4xl sm:text-5xl text-white tabular-nums tracking-tight">
                  {waitingCount}
                </span>
                <span className="text-xs sm:text-sm text-slate-400">
                  {t.token.patients}
                </span>
              </div>
            </div>

            {/* Estimated Waiting Time */}
            <div className="rounded-2xl bg-slate-800 border border-slate-700 p-5 sm:p-6 flex flex-col justify-between">
              <p className="text-xs sm:text-sm font-medium text-slate-300">
                {t.token.estTime}
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-heading font-bold text-4xl sm:text-5xl text-amber-400 tabular-nums tracking-tight">
                  {estMinutes}
                </span>
                <span className="text-xs sm:text-sm text-slate-400">
                  {t.token.minutes}
                </span>
              </div>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="mt-6 pt-6 border-t border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-300">
              {waitingCount === 0 ? t.token.queueEmptyMsg : t.token.demoNote}
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.token.resetBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleSimulateNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.token.simulateBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
