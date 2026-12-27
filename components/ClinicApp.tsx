'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  CalendarCheck,
  Clock,
  Eye,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  CLINIC_REG_NO,
  DOCTORS,
  INITIAL_RATES,
  Lang,
  RateItem,
  TRANSLATIONS,
} from '@/lib/clinic-data';
import ClinicHeader from './ClinicHeader';
import {
  CertificateSheet,
  RegistrationCertificateModal,
} from './RegistrationCertificateCard';
import RateCardSection from './RateCardSection';
import LiveTokenBoard from './LiveTokenBoard';
import AppointmentSection from './AppointmentSection';
import AdminDemoModal from './AdminDemoModal';

const RATES_STORAGE_KEY = 'aarogya_clinic_demo_rates_v1';
const ratesListeners = new Set<() => void>();

function subscribeRates(listener: () => void) {
  ratesListeners.add(listener);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === RATES_STORAGE_KEY) listener();
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    ratesListeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
}

function getRatesSnapshot(): string | null {
  try {
    return window.localStorage.getItem(RATES_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerRatesSnapshot(): string | null {
  return null;
}

function notifyRatesChange() {
  ratesListeners.forEach((listener) => listener());
}

export default function ClinicApp() {
  // Default language on first load: English
  const [lang, setLang] = useState<Lang>('en');
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(DOCTORS[0].id);
  const [demoContactType, setDemoContactType] = useState<'call' | 'whatsapp' | null>(null);

  const savedRatesRaw = useSyncExternalStore(
    subscribeRates,
    getRatesSnapshot,
    getServerRatesSnapshot
  );

  const rates = useMemo<RateItem[]>(() => {
    if (!savedRatesRaw) return INITIAL_RATES;
    try {
      const parsed = JSON.parse(savedRatesRaw) as Record<string, number>;
      return INITIAL_RATES.map((item) => ({
        ...item,
        rate:
          typeof parsed[item.id] === 'number' && parsed[item.id] >= 0
            ? parsed[item.id]
            : item.rate,
      }));
    } catch {
      return INITIAL_RATES;
    }
  }, [savedRatesRaw]);

  // Sync HTML lang attribute on switch for proper Devanagari rendering & accessibility
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSaveRates = (updated: RateItem[]) => {
    try {
      const map: Record<string, number> = {};
      updated.forEach((item) => {
        map[item.id] = item.rate;
      });
      window.localStorage.setItem(RATES_STORAGE_KEY, JSON.stringify(map));
      notifyRatesChange();
    } catch {
      // Ignore storage write errors
    }
  };

  const handleResetRates = () => {
    try {
      window.localStorage.removeItem(RATES_STORAGE_KEY);
      notifyRatesChange();
    } catch {
      // Ignore storage remove errors
    }
  };

  const handleBookDoctor = (doctorId: string) => {
    setSelectedDoctorId(doctorId);
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDemoContactClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    type: 'call' | 'whatsapp'
  ) => {
    e.preventDefault();
    setDemoContactType(type);
  };

  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 pb-16 md:pb-0">
      {/* 1. TOP BAR + NAVBAR */}
      <ClinicHeader lang={lang} onChangeLang={setLang} t={t} />

      <main className="flex-1">
        {/* 2. HERO SECTION */}
        <section id="home" className="bg-white pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Copy Column */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-6 flex flex-col justify-center"
              >
                <p className="text-xs sm:text-sm font-semibold text-[#0F766E] mb-3">
                  {t.hero.kicker}
                </p>
                <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.85rem] text-slate-900 leading-[1.18] tracking-tight [text-wrap:balance]">
                  {t.hero.heading}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {t.hero.subheading}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#book"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold text-sm sm:text-base transition-colors shadow-sm whitespace-nowrap shrink-0"
                  >
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{t.hero.bookBtn}</span>
                  </a>
                  <a
                    href="#rate-card"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#ECFDF5] hover:bg-teal-100/80 text-[#0F766E] border border-[#0F766E]/25 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>{t.hero.rateBtn}</span>
                  </a>
                </div>

                {/* 3 Trust Badges */}
                <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800">
                    <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <span>{t.hero.badges[0]}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800">
                    <FileText className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <span>{t.hero.badges[1]}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800">
                    <MessageCircle className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <span>{t.hero.badges[2]}</span>
                  </div>
                </div>
              </motion.div>

              {/* Right Clinic Image Column */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6 relative rounded-2xl overflow-hidden shadow-md border border-slate-200/70 min-h-[280px] sm:min-h-[380px] lg:min-h-[430px]"
              >
                <Image
                  src="/images/hero-consultation.jpg"
                  alt={t.hero.cardCaption}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent flex items-end p-5 sm:p-6">
                  <p className="text-sm font-medium text-white max-w-md leading-snug">
                    {t.hero.cardCaption}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. GOVT. RULE NOTICE BANNER */}
        <section className="py-4 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#ECFDF5] border border-[#0F766E]/25 px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center gap-3.5 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#0F766E] text-white inline-flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="font-heading font-semibold text-sm sm:text-base text-[#0F766E]">
                  {t.notice.title}
                </h2>
                <p className="mt-0.5 text-sm text-slate-800 leading-relaxed">
                  {t.notice.body}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. REGISTRATION CERTIFICATE SECTION */}
        <section id="registration" className="py-16 md:py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight [text-wrap:balance]">
                  {t.certificate.heading}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600">
                  {t.certificate.subheading}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCertModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>{t.certificate.viewBtn}</span>
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
            >
              <CertificateSheet lang={lang} t={t} compact />
            </motion.div>

            <p className="mt-4 text-center text-xs sm:text-sm font-medium text-slate-600">
              {t.certificate.disclaimer}
            </p>
          </div>
        </section>

        {/* 5. RATE CARD SECTION (MANDATORY) */}
        <RateCardSection lang={lang} t={t} rates={rates} />

        {/* 6. DOCTORS SECTION */}
        <section id="doctors" className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight [text-wrap:balance]">
                {t.doctors.heading}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.doctors.subheading}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {DOCTORS.map((doc) => (
                <motion.article
                  key={doc.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col sm:flex-row"
                >
                  <div className="relative w-full sm:w-52 lg:w-60 h-64 sm:h-auto shrink-0 bg-slate-100">
                    <Image
                      src={doc.image}
                      alt={doc.name[lang]}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <p className="text-xs font-semibold text-[#0F766E]">
                        {doc.degree} · {doc.experience[lang]}
                      </p>
                      <h3 className="mt-1 font-heading font-bold text-xl text-slate-900">
                        {doc.name[lang]}
                      </h3>
                      <p className="text-sm font-medium text-slate-700 mt-0.5">
                        {doc.specialization[lang]}
                      </p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {doc.bio[lang]}
                      </p>

                      <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                        <p className="flex items-start gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#0F766E] mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{doc.timing[lang]}</span>
                        </p>
                        <p className="font-mono text-slate-500">
                          {t.doctors.regLabel}: {doc.regCode}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookDoctor(doc.id)}
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                      <span>{t.doctors.bookBtn}</span>
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. LIVE TOKEN SECTION */}
        <LiveTokenBoard t={t} />

        {/* 8. APPOINTMENT BOOKING SECTION */}
        <AppointmentSection
          lang={lang}
          t={t}
          selectedDoctorId={selectedDoctorId}
          onSelectDoctorId={setSelectedDoctorId}
          onDemoWhatsApp={() => setDemoContactType('whatsapp')}
        />

        {/* 9. WHATSAPP BOOKING SECTION (NO number, NO wa.me link — triggers demo popup) */}
        <section className="py-14 md:py-16 bg-[#0F766E] text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl leading-snug tracking-tight [text-wrap:balance]">
                {t.whatsappBanner.heading}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-teal-50 leading-relaxed">
                {t.whatsappBanner.subheading}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#"
                onClick={(e) => handleDemoContactClick(e, 'whatsapp')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-heading font-semibold text-sm sm:text-base transition-colors shadow-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>{t.whatsappBanner.btnLabel}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 11. FOOTER (NO phone/WhatsApp number anywhere; includes Admin Demo button) */}
      <footer className="bg-slate-900 text-slate-300 pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
            {/* Brand & Reg */}
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#0F766E] text-white inline-flex items-center justify-center shrink-0">
                  <Stethoscope className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-heading font-bold text-lg text-white">
                  {t.clinicName}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-400 max-w-md leading-relaxed">
                {t.tagline}
              </p>
              <p className="mt-4 text-xs font-mono text-teal-300">
                {t.footer.regLabel}: {CLINIC_REG_NO} (SAMPLE)
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-heading font-semibold text-sm text-white mb-3">
                {t.footer.quickLinks}
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    {t.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#doctors" className="hover:text-white transition-colors">
                    {t.nav.doctors}
                  </a>
                </li>
                <li>
                  <a href="#rate-card" className="hover:text-white transition-colors">
                    {t.nav.rateCard}
                  </a>
                </li>
                <li>
                  <a href="#registration" className="hover:text-white transition-colors">
                    {t.nav.registration}
                  </a>
                </li>
                <li>
                  <a href="#book" className="hover:text-white transition-colors">
                    {t.nav.bookAppointment}
                  </a>
                </li>
              </ul>
            </div>

            {/* Address & Timings (No phone or WhatsApp number) */}
            <div>
              <h3 className="font-heading font-semibold text-sm text-white mb-3">
                {t.footer.contactTitle}
              </h3>
              <div className="space-y-2.5 text-sm text-slate-400">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{t.address}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{t.timingFull}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Disclaimer + Admin Demo Button + Credit Line */}
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p className="max-w-xl leading-relaxed">{t.footer.disclaimer}</p>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setAdminModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                <span>{t.footer.adminDemoBtn}</span>
              </button>
              <span className="text-slate-300 font-medium">{t.footer.credit}</span>
            </div>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE BOTTOM BAR (3 Buttons: Call Now, WhatsApp, Book Appointment — NO numbers behind them) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] px-2 py-2 grid grid-cols-3 gap-2"
        aria-label="Mobile quick actions"
      >
        <a
          href="#"
          onClick={(e) => handleDemoContactClick(e, 'call')}
          className="inline-flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-[11px] font-semibold cursor-pointer"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span className="whitespace-nowrap truncate max-w-full px-1">{t.mobileBar.call}</span>
        </a>
        <a
          href="#"
          onClick={(e) => handleDemoContactClick(e, 'whatsapp')}
          className="inline-flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-[11px] font-semibold cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span className="whitespace-nowrap truncate max-w-full px-1">{t.mobileBar.whatsapp}</span>
        </a>
        <a
          href="#book"
          className="inline-flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-[11px] font-semibold"
        >
          <CalendarCheck className="w-4 h-4" aria-hidden="true" />
          <span className="whitespace-nowrap truncate max-w-full px-1">{t.mobileBar.book}</span>
        </a>
      </nav>

      {/* Modals */}
      <RegistrationCertificateModal
        isOpen={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        lang={lang}
        t={t}
      />

      <AdminDemoModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        lang={lang}
        t={t}
        rates={rates}
        onSaveRates={handleSaveRates}
        onResetRates={handleResetRates}
      />

      {/* Demo Call / WhatsApp Popup Modal */}
      {demoContactType && (
        <div
          className="fixed inset-0 z-[60] bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.demoPopup.title}
          onClick={() => setDemoContactType(null)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDemoContactType(null)}
              className="absolute right-3.5 top-3.5 w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label={t.demoPopup.closeBtn}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 mx-auto rounded-full bg-orange-50 text-[#F97316] border border-orange-200 flex items-center justify-center mb-3.5">
              {demoContactType === 'call' ? (
                <Phone className="w-6 h-6" aria-hidden="true" />
              ) : (
                <MessageCircle className="w-6 h-6" aria-hidden="true" />
              )}
            </div>

            <h3 className="font-heading font-bold text-lg text-slate-900">
              {t.demoPopup.title}
            </h3>
            <p className="mt-2 text-sm font-semibold text-[#0F766E]">
              {demoContactType === 'call'
                ? t.demoPopup.callMessage
                : t.demoPopup.whatsappMessage}
            </p>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              {t.demoPopup.note}
            </p>

            <button
              type="button"
              onClick={() => setDemoContactType(null)}
              className="mt-5 w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {t.demoPopup.closeBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
