'use client';

import { useState, useSyncExternalStore } from 'react';
import { motion } from 'motion/react';
import { Award, QrCode, Smartphone, Star, TrendingUp, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { HospitalTranslations, Lang } from '@/lib/hospital-data';
import { EXTRAS_TRANSLATIONS } from '@/lib/hospital-extras-data';
import { AnimatedHeading } from './MotionPrimitives';

interface GoogleReviewQrSectionProps {
  lang: Lang;
  hospitalT: HospitalTranslations;
}

const subscribeNoop = () => () => {};
const getReviewUrlSnapshot = () =>
  `${window.location.origin}${window.location.pathname}#reviews`;
const getServerReviewUrl = () => '#reviews';

export default function GoogleReviewQrSection({
  lang,
  hospitalT,
}: GoogleReviewQrSectionProps) {
  const [popupOpen, setPopupOpen] = useState(false);
  const qrValue = useSyncExternalStore(
    subscribeNoop,
    getReviewUrlSnapshot,
    getServerReviewUrl
  );

  const t = EXTRAS_TRANSLATIONS[lang].googleReview;

  const pointIcons = [
    <Smartphone key="scan" className="w-4 h-4" aria-hidden="true" />,
    <Award key="star" className="w-4 h-4" aria-hidden="true" />,
    <TrendingUp key="rank" className="w-4 h-4" aria-hidden="true" />,
  ];

  return (
    <section id="google-review" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <AnimatedHeading>{t.heading}</AnimatedHeading>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Big Google-style Rating Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden flex flex-col justify-between"
          >
            {/* Google 4-color accent bar */}
            <div className="grid grid-cols-4 h-2" aria-hidden="true">
              <span className="bg-[#4285F4]" />
              <span className="bg-[#EA4335]" />
              <span className="bg-[#FBBC05]" />
              <span className="bg-[#34A853]" />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="font-heading font-bold text-lg tracking-tight">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                  <span className="ml-2 text-sm font-semibold text-slate-600">
                    {t.googleRatingLabel}
                  </span>
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <span className="font-heading font-bold text-5xl sm:text-6xl text-slate-900 tabular-nums">
                    4.8
                  </span>
                  <div>
                    <div className="flex items-center gap-1" aria-label="4.8 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className="w-6 h-6 fill-[#FBBC05] text-[#FBBC05]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-600">{t.ratingCount}</p>
                  </div>
                </div>

                {/* 3 concise value points */}
                <div className="mt-7 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {t.points.map((pt, idx) => (
                    <div key={pt.title} className="space-y-1">
                      <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] text-[#0F766E] inline-flex items-center justify-center mb-1">
                        {pointIcons[idx]}
                      </div>
                      <p className="font-heading font-semibold text-sm text-slate-900">
                        {pt.title}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed">{pt.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setPopupOpen(true);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.98] text-white font-heading font-semibold text-sm sm:text-base transition-all shadow-sm cursor-pointer"
                >
                  <Star className="w-5 h-5 fill-[#FBBC05] text-[#FBBC05]" aria-hidden="true" />
                  <span>{t.writeReviewBtn}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Reception Standee QR Card for Google Review */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#0F766E] to-[#115E59] p-1.5 shadow-xl">
              <div className="rounded-[20px] bg-white overflow-hidden">
                <div className="grid grid-cols-4 h-1.5" aria-hidden="true">
                  <span className="bg-[#4285F4]" />
                  <span className="bg-[#EA4335]" />
                  <span className="bg-[#FBBC05]" />
                  <span className="bg-[#34A853]" />
                </div>
                <div className="px-5 py-4 text-center border-b border-slate-100">
                  <p className="font-heading font-bold text-sm text-slate-900 uppercase">
                    {hospitalT.hospitalName}
                  </p>
                  <p className="text-xs font-semibold text-[#0F766E] mt-0.5">
                    {t.standeeHeader}
                  </p>
                </div>
                <div className="p-6 flex flex-col items-center text-center">
                  <div className="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50">
                    <QRCodeSVG
                      value={qrValue}
                      size={180}
                      bgColor="#FFFFFF"
                      fgColor="#0F172A"
                      level="M"
                      className="w-40 h-40 sm:w-44 sm:h-44 block"
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-0.5" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#FBBC05] text-[#FBBC05]"
                      />
                    ))}
                  </div>
                  <p className="mt-2 font-heading font-bold text-base text-[#0F766E]">
                    {t.scanCaption}
                  </p>
                </div>
              </div>
            </div>
            <div className="w-48 h-3 rounded-b-xl bg-slate-300/90 shadow-md -mt-0.5" aria-hidden="true" />
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <QrCode className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>Demo QR · #reviews</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Demo Popup */}
      {popupOpen && (
        <div
          className="fixed inset-0 z-[60] bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.popupTitle}
          onClick={() => setPopupOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPopupOpen(false)}
              className="absolute right-3.5 top-3.5 w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label={t.closeBtn}
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-12 h-12 mx-auto rounded-full bg-amber-50 text-[#FBBC05] border border-amber-200 flex items-center justify-center mb-3.5">
              <Star className="w-6 h-6 fill-[#FBBC05]" aria-hidden="true" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900">
              {t.popupTitle}
            </h3>
            <p className="mt-2 text-sm font-semibold text-[#0F766E]">{t.popupMessage}</p>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">{t.popupNote}</p>
            <button
              type="button"
              onClick={() => setPopupOpen(false)}
              className="mt-5 w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold cursor-pointer"
            >
              {t.closeBtn}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
