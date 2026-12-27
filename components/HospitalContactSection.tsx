'use client';

import { Clock, MapPin, Navigation, Siren } from 'lucide-react';
import {
  DEPARTMENTS,
  HospitalTranslations,
  Lang,
} from '@/lib/hospital-data';
import { AnimatedHeading } from './MotionPrimitives';

interface HospitalContactSectionProps {
  lang: Lang;
  t: HospitalTranslations;
  onDemoDirections: () => void;
}

export default function HospitalContactSection({
  lang,
  t,
  onDemoDirections,
}: HospitalContactSectionProps) {
  return (
    <section id="contact" className="py-16 md:py-20 bg-[#ECFDF5]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <AnimatedHeading>{t.contact.heading}</AnimatedHeading>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Address, Timings, Emergency, Departments (NO phone number) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#0F766E] inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading font-semibold text-sm text-slate-900">
                    {t.contact.addressLabel}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{t.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#0F766E] inline-flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading font-semibold text-sm text-slate-900">
                    {t.contact.opdLabel}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{t.timingFull}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-red-50 text-[#DC2626] inline-flex items-center justify-center shrink-0">
                  <Siren className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading font-semibold text-sm text-slate-900">
                    {t.contact.emergencyLabel}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#DC2626]">{t.emergency24x7}</p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100">
              <h3 className="font-heading font-semibold text-xs text-slate-500 mb-2.5">
                {t.contact.deptsLabel}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {DEPARTMENTS.map((d) => d.name[lang]).join(' · ')}
              </p>
            </div>
          </div>

          {/* Right: STRICT SAMPLE MAP PREVIEW DESIGN BOX ONLY (No real map, no link!) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div
              className="relative flex-1 min-h-[320px] rounded-2xl border-2 border-dashed border-[#0F766E]/35 overflow-hidden bg-[#E6EFEA] shadow-sm select-none"
              role="img"
              aria-label={t.contact.mapTitle}
            >
              {/* Stylized Road Grid Design */}
              <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-60" />

              {/* Green park blocks */}
              <div className="absolute top-6 left-6 w-28 h-20 rounded-xl bg-emerald-200/70 border border-emerald-300/60" />
              <div className="absolute bottom-8 right-10 w-36 h-24 rounded-xl bg-emerald-200/60 border border-emerald-300/50" />
              <div className="absolute top-12 right-14 w-24 h-16 rounded-lg bg-slate-200/80" />
              <div className="absolute bottom-14 left-10 w-28 h-14 rounded-lg bg-slate-200/80" />

              {/* Simulated main roads */}
              <div className="absolute top-1/2 -translate-y-1/2 inset-x-0 h-6 bg-white/95 border-y border-slate-300/90 rotate-[-3deg]" />
              <div className="absolute left-1/2 -translate-x-1/2 inset-y-0 w-5 bg-white/95 border-x border-slate-300/90 rotate-[2deg]" />
              <div className="absolute top-[28%] inset-x-0 h-2.5 bg-amber-100/90 border-y border-amber-300/60 rotate-[4deg]" />
              <div className="absolute left-[22%] inset-y-0 w-3 bg-white/80 border-x border-slate-300/70 rotate-[-4deg]" />

              {/* Centered Big Location Pin + Mandatory Sample Text Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                <div className="w-16 h-16 rounded-full bg-[#DC2626]/15 flex items-center justify-center mb-2">
                  <div className="w-11 h-11 rounded-full bg-[#DC2626] text-white shadow-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6" aria-hidden="true" />
                  </div>
                </div>
                <div className="max-w-md bg-white/95 backdrop-blur-sm border border-slate-200 shadow-md rounded-2xl px-5 py-4">
                  <p className="font-heading font-bold text-sm sm:text-base text-slate-900 leading-snug">
                    {t.contact.mapTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{t.contact.mapNote}</p>
                </div>
              </div>
            </div>

            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onDemoDirections();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>{t.contact.directionsBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
