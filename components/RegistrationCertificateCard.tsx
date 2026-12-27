'use client';

import { Award, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import {
  CLINIC_REG_NO,
  CLINIC_VALIDITY,
  DOCTORS,
  Lang,
  TranslationPack,
} from '@/lib/clinic-data';

interface CertificateSheetProps {
  lang: Lang;
  t: TranslationPack;
  compact?: boolean;
}

export function CertificateSheet({ lang, t, compact = false }: CertificateSheetProps) {
  return (
    <div
      className={`certificate-frame relative overflow-hidden rounded-2xl border-2 border-[#0F766E]/40 shadow-sm ${
        compact ? 'p-5 sm:p-8' : 'p-6 sm:p-10'
      }`}
    >
      {/* Inner Ornamental Double Border */}
      <div className="pointer-events-none absolute inset-2 sm:inset-3 rounded-xl border border-[#0F766E]/30" />
      <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-lg border border-dashed border-[#0F766E]/25" />

      {/* Mandatory Big Diagonal SAMPLE Watermark */}
      <div
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden z-10"
        aria-hidden="true"
      >
        <span className="-rotate-[26deg] font-heading font-bold tracking-[0.22em] text-red-600/18 text-6xl sm:text-8xl md:text-9xl uppercase whitespace-nowrap">
          {t.certificate.sampleWatermark}
        </span>
      </div>

      {/* Certificate Content */}
      <div className="relative z-20 flex flex-col items-center text-center">
        {/* Official Emblem Header */}
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0F766E]/10 border border-[#0F766E]/30 flex items-center justify-center text-[#0F766E] mb-3">
          <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
        </div>

        <p className="text-xs sm:text-sm font-semibold text-[#0F766E] tracking-wide">
          {t.certificate.govHeader}
        </p>
        <h3 className="mt-1.5 font-heading font-bold text-xl sm:text-2xl md:text-3xl text-slate-900">
          {t.certificate.certTitle}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">{t.certificate.stateLine}</p>

        <div className="mt-6 w-full border-t border-b border-slate-200 py-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-left">
          <div>
            <p className="text-xs font-medium text-slate-500">{t.certificate.clinicLabel}</p>
            <p className="mt-0.5 font-heading font-semibold text-base text-slate-900">
              {t.clinicName}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">{t.certificate.regNoLabel}</p>
            <p className="mt-0.5 font-mono font-bold text-base text-[#0F766E] tabular-nums">
              {CLINIC_REG_NO} (SAMPLE)
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">{t.certificate.doctorsLabel}</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">
              {DOCTORS[0].name[lang]} ({DOCTORS[0].degree})
            </p>
            <p className="text-sm font-medium text-slate-700">
              {DOCTORS[1].name[lang]} ({DOCTORS[1].degree})
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">{t.certificate.validityLabel}</p>
            <p className="mt-0.5 font-mono font-semibold text-base text-slate-900 tabular-nums">
              {CLINIC_VALIDITY}
            </p>
            <p className="mt-0.5 text-xs text-emerald-700 inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.certificate.issuedLabel}</span>
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs font-medium text-slate-500">{t.certificate.addressLabel}</p>
            <p className="mt-0.5 text-sm text-slate-800">{t.address}</p>
          </div>
        </div>

        {/* Seal Stamp & Issuing Authority Footer */}
        <div className="mt-6 w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="text-left">
            <p className="text-xs font-medium text-slate-500">{t.certificate.authorityLabel}</p>
            <p className="text-sm font-semibold text-slate-900">{t.certificate.authorityValue}</p>
          </div>

          {/* Official Seal Stamp Design */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-20 h-20 rounded-full border-2 border-double border-[#0F766E] flex flex-col items-center justify-center text-[#0F766E] bg-white/80 rotate-[-6deg] p-1">
              <Award className="w-5 h-5" aria-hidden="true" />
              <span className="text-[9px] font-bold tracking-wider uppercase leading-tight mt-0.5">
                OFFICIAL
              </span>
              <span className="text-[8px] font-semibold tracking-wider uppercase text-slate-600">
                SEAL · DEMO
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface RegistrationCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  t: TranslationPack;
}

export function RegistrationCertificateModal({
  isOpen,
  onClose,
  lang,
  t,
}: RegistrationCertificateModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t.certificate.certTitle}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-4 sm:p-6 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-200">
          <h2 className="font-heading font-semibold text-lg text-slate-900">
            {t.certificate.certTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl border border-slate-200 inline-flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            aria-label={t.certificate.closeBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <CertificateSheet lang={lang} t={t} />

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600">{t.certificate.disclaimer}</p>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.certificate.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
