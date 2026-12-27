'use client';

import { useState, useSyncExternalStore } from 'react';
import { motion } from 'motion/react';
import { Download, Globe2, QrCode, RefreshCw, Smartphone, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { HospitalTranslations, Lang } from '@/lib/hospital-data';
import { EXTRAS_TRANSLATIONS } from '@/lib/hospital-extras-data';
import { AnimatedHeading } from './MotionPrimitives';

interface QrRateCardSectionProps {
  lang: Lang;
  hospitalT: HospitalTranslations;
}

const subscribeNoop = () => () => {};
const getRateCardUrlSnapshot = () =>
  `${window.location.origin}${window.location.pathname}#rate-card`;
const getServerRateCardUrl = () => '#rate-card';

export default function QrRateCardSection({ lang, hospitalT }: QrRateCardSectionProps) {
  const [standeePopupOpen, setStandeePopupOpen] = useState(false);
  const qrValue = useSyncExternalStore(
    subscribeNoop,
    getRateCardUrlSnapshot,
    getServerRateCardUrl
  );

  const t = EXTRAS_TRANSLATIONS[lang].qrRate;

  const pointIcons = [
    <Smartphone key="phone" className="w-5 h-5" aria-hidden="true" />,
    <Globe2 key="globe" className="w-5 h-5" aria-hidden="true" />,
    <RefreshCw key="refresh" className="w-5 h-5" aria-hidden="true" />,
  ];

  return (
    <section id="qr-rate-card" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <AnimatedHeading>{t.heading}</AnimatedHeading>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Reception Table Standee Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            {/* Standee Acrylic Body */}
            <div className="w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#0F766E] to-[#115E59] p-1.5 shadow-xl">
              <div className="rounded-[20px] bg-white overflow-hidden">
                {/* Standee Top Band */}
                <div className="bg-[#0F766E] text-white px-5 py-4 text-center">
                  <p className="font-heading font-bold text-sm tracking-wide uppercase">
                    {hospitalT.hospitalName}
                  </p>
                  <p className="text-xs text-teal-100 mt-0.5 font-medium">
                    {t.standeeHeader}
                  </p>
                </div>

                {/* Big Vector QR Code generated strictly in code */}
                <div className="p-6 sm:p-7 flex flex-col items-center text-center bg-white">
                  <div className="p-4 rounded-2xl border-2 border-[#0F766E]/25 bg-[#ECFDF5]/40 shadow-inner">
                    <QRCodeSVG
                      value={qrValue}
                      size={200}
                      bgColor="#FFFFFF"
                      fgColor="#0F172A"
                      level="M"
                      className="w-44 h-44 sm:w-52 sm:h-52 block"
                    />
                  </div>

                  <p className="mt-4 font-heading font-bold text-base text-[#0F766E]">
                    {t.scanCaption}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {hospitalT.tagline}
                  </p>
                </div>
              </div>
            </div>

            {/* Standee Table Base Visual */}
            <div
              className="w-56 h-3.5 rounded-b-xl bg-slate-300/90 shadow-md -mt-0.5"
              aria-hidden="true"
            />
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <QrCode className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>{t.standeeTag}</span>
            </div>
          </motion.div>

          {/* Right: 3 Clear Points + Download Button */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-5">
            <div className="space-y-4">
              {t.points.map((pt, idx) => (
                <motion.div
                  key={pt.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-[#ECFDF5]/60 rounded-2xl border border-[#0F766E]/15 p-5 flex items-start gap-4"
                >
                  <span className="w-11 h-11 rounded-xl bg-[#0F766E] text-white inline-flex items-center justify-center shrink-0">
                    {pointIcons[idx]}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-base text-slate-900">
                      {pt.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{pt.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setStandeePopupOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.98] text-white font-heading font-semibold text-sm sm:text-base transition-all shadow-sm cursor-pointer"
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                <span>{t.downloadBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Download Demo Popup */}
      {standeePopupOpen && (
        <div
          className="fixed inset-0 z-[60] bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.demoPopupTitle}
          onClick={() => setStandeePopupOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setStandeePopupOpen(false)}
              className="absolute right-3.5 top-3.5 w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label={t.closeBtn}
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-12 h-12 mx-auto rounded-full bg-[#ECFDF5] text-[#0F766E] border border-teal-200 flex items-center justify-center mb-3.5">
              <QrCode className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900">
              {t.demoPopupTitle}
            </h3>
            <p className="mt-2 text-sm font-semibold text-[#0F766E]">{t.demoPopupMessage}</p>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">{t.demoPopupNote}</p>
            <button
              type="button"
              onClick={() => setStandeePopupOpen(false)}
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
