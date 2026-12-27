'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentId,
  HOSPITAL_DOCTORS,
  HospitalTranslations,
  Lang,
  TIME_SLOTS,
} from '@/lib/hospital-data';

interface AppointmentPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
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

interface FieldErrors {
  name?: string;
  mobile?: string;
  doctor?: string;
  date?: string;
  slot?: string;
}

interface PopupSummary {
  tokenNumber: number;
  patientName: string;
  mobile: string;
  departmentName: string;
  doctorName: string;
  date: string;
  slot: string;
  reason: string;
}

const POPUP_COPY: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    confirmBtn: string;
    cancelBtn: string;
    orWhatsapp: string;
    errName: string;
    errMobile: string;
    errDoctor: string;
    errDate: string;
    errSlot: string;
    successTitle: string;
    successSub: string;
  }
> = {
  en: {
    title: 'Book an Appointment',
    subtitle: 'Select your doctor and slot in 30 seconds',
    confirmBtn: 'Confirm Appointment',
    cancelBtn: 'Cancel',
    orWhatsapp: 'Or book on WhatsApp',
    errName: 'Please enter patient name.',
    errMobile: 'Please enter a valid 10-digit mobile number.',
    errDoctor: 'Please select a doctor.',
    errDate: 'Please choose an appointment date.',
    errSlot: 'Please select an available time slot.',
    successTitle: 'Appointment Confirmed!',
    successSub: 'Please arrive 10 minutes prior to your scheduled time.',
  },
  mr: {
    title: 'अपॉइंटमेंट बुक करा',
    subtitle: '३० सेकंदात तुमचे डॉक्टर आणि वेळ निवडा',
    confirmBtn: 'अपॉइंटमेंट निश्चित करा',
    cancelBtn: 'रद्द करा',
    orWhatsapp: 'किंवा व्हॉट्सअ‍ॅपवर बुक करा',
    errName: 'कृपया रुग्णाचे नाव टाका.',
    errMobile: 'कृपया वैध १० अंकी मोबाईल नंबर टाका.',
    errDoctor: 'कृपया डॉक्टर निवडा.',
    errDate: 'कृपया तारीख निवडा.',
    errSlot: 'कृपया उपलब्ध वेळेचा स्लॉट निवडा.',
    successTitle: 'अपॉइंटमेंट निश्चित झाली!',
    successSub: 'कृपया वेळेच्या १० मिनिटे आधी रुग्णालयात उपस्थित राहा.',
  },
  hi: {
    title: 'अपॉइंटमेंट बुक करें',
    subtitle: '30 सेकंड में अपने डॉक्टर और समय का चयन करें',
    confirmBtn: 'अपॉइंटमेंट कन्फर्म करें',
    cancelBtn: 'रद्द करें',
    orWhatsapp: 'या व्हाट्सएप पर बुक करें',
    errName: 'कृपया रोगी का नाम दर्ज करें।',
    errMobile: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    errDoctor: 'कृपया डॉक्टर चुनें।',
    errDate: 'कृपया तिथि चुनें।',
    errSlot: 'कृपया उपलब्ध समय स्लॉट चुनें।',
    successTitle: 'अपॉइंटमेंट कन्फर्म हो गई!',
    successSub: 'कृपया अपने समय से 10 मिनट पहले अस्पताल पहुंचें।',
  },
};

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function AppointmentPopupModal({
  isOpen,
  onClose,
  lang,
  t,
  selectedDepartmentId,
  onSelectDepartmentId,
  selectedDoctorId,
  onSelectDoctorId,
  reasonValue,
  onChangeReason,
  onDemoWhatsApp,
}: AppointmentPopupModalProps) {
  const [patientName, setPatientName] = useState('');
  const [mobile, setMobile] = useState('');
  const [date, setDate] = useState(() => getTodayDateString());
  const [selectedSlot, setSelectedSlot] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [summary, setSummary] = useState<PopupSummary | null>(null);

  const copy = POPUP_COPY[lang];

  // Lock background page scroll while modal is open & support Escape key close
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const departmentDoctors = useMemo(
    () => HOSPITAL_DOCTORS.filter((d) => d.departmentId === selectedDepartmentId),
    [selectedDepartmentId]
  );

  const effectiveDoctorId = useMemo(() => {
    const exists = departmentDoctors.some((d) => d.id === selectedDoctorId);
    return exists ? selectedDoctorId : (departmentDoctors[0]?.id ?? '');
  }, [departmentDoctors, selectedDoctorId]);

  const handleClose = () => {
    setErrors({});
    setSummary(null);
    onClose();
  };

  const handleDepartmentChange = (deptId: DepartmentId) => {
    onSelectDepartmentId(deptId);
    const firstDoc = HOSPITAL_DOCTORS.find((d) => d.departmentId === deptId);
    if (firstDoc) {
      onSelectDoctorId(firstDoc.id);
    }
    setErrors((prev) => ({ ...prev, doctor: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    const cleanName = patientName.trim();
    const cleanMobile = mobile.replace(/\D/g, '');

    if (!cleanName) nextErrors.name = copy.errName;
    if (cleanMobile.length !== 10) nextErrors.mobile = copy.errMobile;
    if (!effectiveDoctorId) nextErrors.doctor = copy.errDoctor;
    if (!date) nextErrors.date = copy.errDate;
    if (!selectedSlot) nextErrors.slot = copy.errSlot;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const dept = DEPARTMENTS.find((d) => d.id === selectedDepartmentId) ?? DEPARTMENTS[0];
    const doc =
      HOSPITAL_DOCTORS.find((d) => d.id === effectiveDoctorId) ?? HOSPITAL_DOCTORS[0];
    const tokenNumber = Math.floor(Math.random() * 10) + 21; // 21 to 30

    setSummary({
      tokenNumber,
      patientName: cleanName,
      mobile: cleanMobile,
      departmentName: dept.name[lang],
      doctorName: doc.name[lang],
      date,
      slot: selectedSlot,
      reason: reasonValue.trim(),
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="appointment-popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-[55] bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={copy.title}
        >
          <motion.div
            key="appointment-popup-panel"
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg h-[85vh] sm:h-auto sm:max-h-[88vh] bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Mobile bottom-sheet handle bar */}
            <div className="sm:hidden bg-[#0F766E] pt-2.5 flex justify-center shrink-0">
              <span className="w-10 h-1 rounded-full bg-teal-200/70" aria-hidden="true" />
            </div>

            {/* Teal Header */}
            <div className="bg-[#0F766E] text-white px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-teal-100 uppercase tracking-wide truncate">
                  {t.hospitalName}
                </p>
                <h2 className="mt-0.5 font-heading font-bold text-lg sm:text-xl leading-snug">
                  {summary ? copy.successTitle : copy.title}
                </h2>
                <p className="text-xs text-teal-50/90 mt-0.5">
                  {summary ? copy.successSub : copy.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-9 h-9 rounded-xl bg-teal-800/50 hover:bg-teal-800 inline-flex items-center justify-center text-white shrink-0 transition-colors cursor-pointer"
                aria-label={t.booking.closeBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Internal Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6 sm:py-6">
              {summary ? (
                <div className="text-center py-2">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                    className="w-16 h-16 mx-auto rounded-full bg-[#ECFDF5] text-[#0F766E] border border-teal-200 flex items-center justify-center mb-4"
                  >
                    <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                  </motion.div>

                  <div className="rounded-2xl bg-[#ECFDF5] border border-teal-200 p-4">
                    <p className="text-xs font-semibold text-[#0F766E]">
                      {t.booking.tokenLabel}
                    </p>
                    <p className="mt-1 font-heading font-bold text-5xl text-[#0F766E] tabular-nums">
                      #{summary.tokenNumber}
                    </p>
                  </div>

                  <div className="mt-5 text-left text-sm space-y-2.5 border-t border-b border-slate-100 py-4">
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">{t.booking.nameLabel}</span>
                      <span className="font-semibold text-slate-900 text-right">
                        {summary.patientName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">{t.booking.deptLabel}</span>
                      <span className="font-semibold text-slate-900 text-right">
                        {summary.departmentName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">{t.booking.doctorLabel}</span>
                      <span className="font-semibold text-slate-900 text-right">
                        {summary.doctorName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">{t.booking.dateLabel}</span>
                      <span className="font-semibold text-slate-900 tabular-nums">
                        {summary.date}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">{t.booking.slotLabel}</span>
                      <span className="font-semibold text-slate-900 tabular-nums">
                        {summary.slot}
                      </span>
                    </div>
                    {summary.reason && (
                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500 shrink-0">{t.booking.reasonLabel}</span>
                        <span className="font-medium text-slate-800 text-right truncate">
                          {summary.reason}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5">
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        onDemoWhatsApp();
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t.booking.whatsappConfirmBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {t.booking.closeBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form id="popup-appointment-form" onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Patient Name */}
                  <div>
                    <label
                      htmlFor="pop-name"
                      className="block text-xs sm:text-sm font-medium text-slate-800 mb-1"
                    >
                      {t.booking.nameLabel} *
                    </label>
                    <input
                      id="pop-name"
                      type="text"
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={t.booking.namePlaceholder}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#0F766E]/20'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="pop-mobile"
                      className="block text-xs sm:text-sm font-medium text-slate-800 mb-1"
                    >
                      {t.booking.mobileLabel} *
                    </label>
                    <input
                      id="pop-mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => {
                        setMobile(e.target.value.replace(/\D/g, ''));
                        if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
                      }}
                      placeholder={t.booking.mobilePlaceholder}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 tabular-nums outline-none focus:ring-2 ${
                        errors.mobile
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#0F766E]/20'
                      }`}
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.mobile}</p>
                    )}
                  </div>

                  {/* Department + Doctor */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="pop-dept"
                        className="block text-xs sm:text-sm font-medium text-slate-800 mb-1"
                      >
                        {t.booking.deptLabel} *
                      </label>
                      <select
                        id="pop-dept"
                        value={selectedDepartmentId}
                        onChange={(e) => handleDepartmentChange(e.target.value as DepartmentId)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept.id} value={dept.id}>
                            {dept.name[lang]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="pop-doc"
                        className="block text-xs sm:text-sm font-medium text-slate-800 mb-1"
                      >
                        {t.booking.doctorLabel} *
                      </label>
                      <select
                        id="pop-doc"
                        value={effectiveDoctorId}
                        onChange={(e) => {
                          onSelectDoctorId(e.target.value);
                          if (errors.doctor) setErrors((prev) => ({ ...prev, doctor: undefined }));
                        }}
                        className={`w-full px-3 py-2.5 rounded-xl border bg-white text-sm text-slate-900 outline-none focus:ring-2 ${
                          errors.doctor
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#0F766E]/20'
                        }`}
                      >
                        {departmentDoctors.map((doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name[lang]} (₹{doc.fee})
                          </option>
                        ))}
                      </select>
                      {errors.doctor && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.doctor}</p>
                      )}
                    </div>
                  </div>

                  {/* Date */}
                  <div>
                    <label
                      htmlFor="pop-date"
                      className="block text-xs sm:text-sm font-medium text-slate-800 mb-1"
                    >
                      {t.booking.dateLabel} *
                    </label>
                    <div className="relative">
                      <Calendar
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="pop-date"
                        type="date"
                        value={date}
                        min={getTodayDateString()}
                        onChange={(e) => {
                          setDate(e.target.value);
                          if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                        }}
                        className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-slate-900 tabular-nums outline-none focus:ring-2 ${
                          errors.date
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#0F766E]/20'
                        }`}
                      />
                    </div>
                    {errors.date && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.date}</p>
                    )}
                  </div>

                  {/* Time Slots Grid */}
                  <div>
                    <p className="block text-xs sm:text-sm font-medium text-slate-800 mb-2">
                      {t.booking.slotLabel} *
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const isSelected = selectedSlot === slot.label;
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            disabled={slot.booked}
                            onClick={() => {
                              setSelectedSlot(slot.label);
                              if (errors.slot) setErrors((prev) => ({ ...prev, slot: undefined }));
                            }}
                            className={`px-2 py-2 rounded-xl border text-xs font-semibold tabular-nums transition-all flex flex-col items-center justify-center ${
                              slot.booked
                                ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed line-through'
                                : isSelected
                                  ? 'bg-[#0F766E] border-[#0F766E] text-white shadow-sm cursor-pointer'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer'
                            }`}
                          >
                            <span className="inline-flex items-center gap-1 whitespace-nowrap">
                              <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                              {slot.label}
                            </span>
                            {slot.booked && (
                              <span className="text-[10px] font-medium no-underline text-slate-500">
                                {t.booking.bookedTag}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {errors.slot && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.slot}</p>
                    )}
                  </div>

                  {/* Reason / Symptoms */}
                  <div>
                    <label
                      htmlFor="pop-reason"
                      className="block text-xs sm:text-sm font-medium text-slate-800 mb-1"
                    >
                      {t.booking.reasonLabel}
                    </label>
                    <textarea
                      id="pop-reason"
                      rows={2}
                      value={reasonValue}
                      onChange={(e) => onChangeReason(e.target.value)}
                      placeholder={t.booking.reasonPlaceholder}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 outline-none resize-none"
                    />
                  </div>

                  {/* Submit & Cancel Buttons */}
                  <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="sm:w-1/3 py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 active:scale-[0.98] text-slate-700 font-heading font-semibold text-sm sm:text-base transition-all cursor-pointer"
                    >
                      {copy.cancelBtn}
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 px-5 rounded-xl bg-[#F97316] hover:bg-orange-600 active:scale-[0.98] text-white font-heading font-semibold text-sm sm:text-base transition-all shadow-sm cursor-pointer"
                    >
                      {copy.confirmBtn}
                    </button>
                  </div>

                  {/* Or book on WhatsApp (NO number, href="#" -> demo popup) */}
                  <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-slate-500">
                    <span>{copy.orWhatsapp}</span>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        onDemoWhatsApp();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ECFDF5] hover:bg-teal-100 text-[#0F766E] border border-[#0F766E]/25 font-semibold transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.mobileBar.whatsapp}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
