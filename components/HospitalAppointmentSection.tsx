'use client';

import { FormEvent, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MessageCircle, X } from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentId,
  HOSPITAL_DOCTORS,
  HospitalTranslations,
  Lang,
  TIME_SLOTS,
} from '@/lib/hospital-data';
import { AnimatedHeading } from './MotionPrimitives';

interface HospitalAppointmentSectionProps {
  lang: Lang;
  t: HospitalTranslations;
  selectedDepartmentId: DepartmentId;
  onSelectDepartmentId: (deptId: DepartmentId) => void;
  selectedDoctorId: string;
  onSelectDoctorId: (docId: string) => void;
  reasonValue: string;
  onChangeReason: (val: string) => void;
  onDemoWhatsApp: () => void;
}

interface BookingSummary {
  patientName: string;
  mobile: string;
  departmentName: string;
  doctorName: string;
  date: string;
  slot: string;
  reason: string;
  tokenNumber: number;
}

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function HospitalAppointmentSection({
  lang,
  t,
  selectedDepartmentId,
  onSelectDepartmentId,
  selectedDoctorId,
  onSelectDoctorId,
  reasonValue,
  onChangeReason,
  onDemoWhatsApp,
}: HospitalAppointmentSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [mobile, setMobile] = useState('');
  const [date, setDate] = useState(() => getTodayDateString());
  const [selectedSlot, setSelectedSlot] = useState('10:00 AM');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<BookingSummary | null>(null);

  // Filter doctor dropdown dynamically by selected department
  const departmentDoctors = useMemo(() => {
    return HOSPITAL_DOCTORS.filter((d) => d.departmentId === selectedDepartmentId);
  }, [selectedDepartmentId]);

  const effectiveDoctorId = useMemo(() => {
    const exists = departmentDoctors.some((d) => d.id === selectedDoctorId);
    return exists ? selectedDoctorId : (departmentDoctors[0]?.id ?? '');
  }, [departmentDoctors, selectedDoctorId]);

  const handleDepartmentChange = (deptId: DepartmentId) => {
    onSelectDepartmentId(deptId);
    const firstDoc = HOSPITAL_DOCTORS.find((d) => d.departmentId === deptId);
    if (firstDoc) {
      onSelectDoctorId(firstDoc.id);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = patientName.trim();
    const cleanMobile = mobile.replace(/\D/g, '');

    if (!cleanName || !cleanMobile || !date || !selectedSlot) {
      setErrorMsg(t.booking.errorRequired);
      return;
    }

    if (cleanMobile.length !== 10) {
      setErrorMsg(t.booking.errorMobile);
      return;
    }

    const dept = DEPARTMENTS.find((d) => d.id === selectedDepartmentId) ?? DEPARTMENTS[0];
    const doc =
      HOSPITAL_DOCTORS.find((d) => d.id === effectiveDoctorId) ?? HOSPITAL_DOCTORS[0];
    const tokenNumber = Math.floor(Math.random() * 10) + 21;

    setConfirmation({
      patientName: cleanName,
      mobile: cleanMobile,
      departmentName: dept.name[lang],
      doctorName: doc.name[lang],
      date,
      slot: selectedSlot,
      reason: reasonValue.trim(),
      tokenNumber,
    });
  };

  return (
    <section id="book" className="py-16 md:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <AnimatedHeading align="center">{t.booking.heading}</AnimatedHeading>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.booking.subheading}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 md:p-10 space-y-6"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="hp-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                {t.booking.nameLabel} *
              </label>
              <input
                id="hp-name"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder={t.booking.namePlaceholder}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="hp-mobile" className="block text-sm font-medium text-slate-800 mb-1.5">
                {t.booking.mobileLabel} *
              </label>
              <input
                id="hp-mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                placeholder={t.booking.mobilePlaceholder}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 tabular-nums focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="hp-dept" className="block text-sm font-medium text-slate-800 mb-1.5">
                {t.booking.deptLabel} *
              </label>
              <select
                id="hp-dept"
                value={selectedDepartmentId}
                onChange={(e) => handleDepartmentChange(e.target.value as DepartmentId)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="hp-doc" className="block text-sm font-medium text-slate-800 mb-1.5">
                {t.booking.doctorLabel} *
              </label>
              <select
                id="hp-doc"
                value={effectiveDoctorId}
                onChange={(e) => onSelectDoctorId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none"
              >
                {departmentDoctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name[lang]} — {doc.degree} (₹{doc.fee})
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="hp-date" className="block text-sm font-medium text-slate-800 mb-1.5">
                {t.booking.dateLabel} *
              </label>
              <div className="relative sm:max-w-xs">
                <Calendar
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hp-date"
                  type="date"
                  value={date}
                  min={getTodayDateString()}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 tabular-nums focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none"
                  required
                />
              </div>
            </div>
          </div>

          {/* Time Slot Selector */}
          <div>
            <p className="block text-sm font-medium text-slate-800 mb-2.5">
              {t.booking.slotLabel} *
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {TIME_SLOTS.map((slot) => {
                const isSelected = selectedSlot === slot.label;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={slot.booked}
                    onClick={() => setSelectedSlot(slot.label)}
                    className={`px-3 py-2.5 rounded-xl border text-sm font-semibold tabular-nums transition-colors flex flex-col items-center justify-center ${
                      slot.booked
                        ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed line-through'
                        : isSelected
                          ? 'bg-[#0F766E] border-[#0F766E] text-white cursor-pointer shadow-sm'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {slot.label}
                    </span>
                    {slot.booked && (
                      <span className="text-[10px] font-medium no-underline text-slate-500 mt-0.5">
                        {t.booking.bookedTag}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="hp-reason" className="block text-sm font-medium text-slate-800 mb-1.5">
              {t.booking.reasonLabel}
            </label>
            <textarea
              id="hp-reason"
              rows={3}
              value={reasonValue}
              onChange={(e) => onChangeReason(e.target.value)}
              placeholder={t.booking.reasonPlaceholder}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none resize-none"
            />
          </div>

          {errorMsg && (
            <p className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white font-heading font-semibold text-base transition-colors shadow-sm cursor-pointer"
          >
            {t.booking.submitBtn}
          </button>
        </form>
      </div>

      {/* Confirmation Modal */}
      {confirmation && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.booking.successTitle}
          onClick={() => setConfirmation(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="absolute right-4 top-4 w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label={t.booking.closeBtn}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 mx-auto rounded-full bg-[#ECFDF5] text-[#0F766E] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>

            <h3 className="font-heading font-bold text-xl text-slate-900">
              {t.booking.successTitle}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">{t.booking.successSub}</p>

            <div className="mt-5 rounded-2xl bg-[#ECFDF5] border border-teal-200 p-4">
              <p className="text-xs font-medium text-[#0F766E]">{t.booking.tokenLabel}</p>
              <p className="mt-1 font-heading font-bold text-5xl text-[#0F766E] tabular-nums">
                #{confirmation.tokenNumber}
              </p>
            </div>

            <div className="mt-5 text-left text-sm space-y-2 border-t border-b border-slate-100 py-4">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.booking.nameLabel}</span>
                <span className="font-semibold text-slate-900 text-right">{confirmation.patientName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.booking.deptLabel}</span>
                <span className="font-semibold text-slate-900 text-right">{confirmation.departmentName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.booking.doctorLabel}</span>
                <span className="font-semibold text-slate-900 text-right">{confirmation.doctorName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.booking.dateLabel}</span>
                <span className="font-semibold text-slate-900 tabular-nums">{confirmation.date}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.booking.slotLabel}</span>
                <span className="font-semibold text-slate-900 tabular-nums">{confirmation.slot}</span>
              </div>
              {confirmation.reason && (
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500 shrink-0">{t.booking.reasonLabel}</span>
                  <span className="font-medium text-slate-800 text-right truncate">{confirmation.reason}</span>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onDemoWhatsApp();
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.booking.whatsappConfirmBtn}</span>
              </a>
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="w-full py-2.5 px-5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-sm cursor-pointer"
              >
                {t.booking.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
