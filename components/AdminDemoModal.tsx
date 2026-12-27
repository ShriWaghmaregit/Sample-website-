'use client';

import { useState } from 'react';
import { Check, RotateCcw, Save, X } from 'lucide-react';
import { Lang, RateItem, TranslationPack } from '@/lib/clinic-data';

interface AdminDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  t: TranslationPack;
  rates: RateItem[];
  onSaveRates: (updated: RateItem[]) => void;
  onResetRates: () => void;
}

export default function AdminDemoModal({
  isOpen,
  onClose,
  lang,
  t,
  rates,
  onSaveRates,
  onResetRates,
}: AdminDemoModalProps) {
  const [inputOverrides, setInputOverrides] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setInputOverrides({});
    setSavedNotice(false);
    onClose();
  };

  const handlePriceChange = (id: string, value: string) => {
    const clean = value.replace(/[^0-9]/g, '');
    setInputOverrides((prev) => ({ ...prev, [id]: clean }));
    // Apply instant live preview while editing so doctors see immediate updates
    const num = Number(clean);
    if (clean !== '' && Number.isFinite(num) && num >= 0) {
      onSaveRates(
        rates.map((item) => (item.id === id ? { ...item, rate: num } : item))
      );
    }
  };

  const handleSave = () => {
    const nextRates = rates.map((item) => {
      const raw = inputOverrides[item.id];
      if (raw === undefined) return item;
      const num = Number(raw);
      return {
        ...item,
        rate: raw !== '' && Number.isFinite(num) && num >= 0 ? num : item.rate,
      };
    });
    onSaveRates(nextRates);
    setInputOverrides({});
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleReset = () => {
    setInputOverrides({});
    onResetRates();
    setSavedNotice(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.admin.title}
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#0F766E] text-white flex items-start justify-between gap-4">
          <div>
            <h2 className="font-heading font-bold text-lg sm:text-xl">{t.admin.title}</h2>
            <p className="text-xs sm:text-sm text-teal-50 mt-0.5">{t.admin.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-xl bg-teal-800/50 hover:bg-teal-800 inline-flex items-center justify-center text-white shrink-0 cursor-pointer"
            aria-label={t.admin.closeBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info Banner */}
        <div className="px-6 py-3 bg-[#ECFDF5] border-b border-teal-100 flex items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-[#0F766E]">{t.admin.note}</p>
          {savedNotice && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
              <Check className="w-4 h-4" aria-hidden="true" />
              {t.admin.savedToast}
            </span>
          )}
        </div>

        {/* Scrollable Rate List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2 pr-4">{t.admin.serviceHeader}</th>
                <th className="py-2 w-32 text-right">{t.admin.rateHeader}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rates.map((item) => (
                <tr key={item.id}>
                  <td className="py-2.5 pr-4">
                    <div className="text-sm font-medium text-slate-900">{item.name[lang]}</div>
                    <div className="text-xs text-slate-500">
                      {t.rateCard.tabs[item.category]}
                    </div>
                  </td>
                  <td className="py-2.5 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <span className="text-sm font-medium text-slate-500">₹</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={inputOverrides[item.id] ?? String(item.rate)}
                        onChange={(e) => handlePriceChange(item.id, e.target.value)}
                        className="w-24 px-2.5 py-1.5 text-right text-sm font-semibold tabular-nums rounded-lg border border-slate-300 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none"
                        aria-label={`${item.name[lang]} fee in rupees`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t.admin.resetBtn}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
            >
              {t.admin.closeBtn}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>{t.admin.saveBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
