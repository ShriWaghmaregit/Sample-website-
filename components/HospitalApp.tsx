'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  Baby,
  Bone,
  CalendarCheck,
  Check,
  Clock,
  Ear,
  Eye,
  FileText,
  FlaskConical,
  HeartPulse,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Scissors,
  ShieldAlert,
  ShieldCheck,
  Siren,
  SlidersHorizontal,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import {
  DEPARTMENTS,
  DepartmentId,
  DepartmentInfo,
  HEALTH_PACKAGES,
  HOSPITAL_DOCTORS,
  HOSPITAL_REG_NO,
  HOSPITAL_TRANSLATIONS,
  HospitalRateItem,
  INITIAL_HOSPITAL_RATES,
  INSURANCE_PARTNERS,
  Lang,
} from '@/lib/hospital-data';
import HospitalHeader from './HospitalHeader';
import {
  HospitalCertificateModal,
  HospitalCertificateSheet,
} from './HospitalCertificate';
import HospitalRateCard from './HospitalRateCard';
import HospitalGallery from './HospitalGallery';
import HospitalReviews from './HospitalReviews';
import HospitalAppointmentSection from './HospitalAppointmentSection';
import HospitalContactSection from './HospitalContactSection';
import HospitalAdminModal from './HospitalAdminModal';
import QrRateCardSection from './QrRateCardSection';
import LiveBedAvailabilitySection from './LiveBedAvailabilitySection';
import GoogleReviewQrSection from './GoogleReviewQrSection';
import AppointmentPopupModal from './AppointmentPopupModal';
import {
  AnimatedHeading,
  AnimatedStatCounter,
  HeroKenBurnsSlider,
  WordReveal,
} from './MotionPrimitives';

const RATES_STORAGE_KEY = 'aarogya_hospital_demo_rates_v1';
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
  ratesListeners.forEach((l) => l());
}

function DepartmentIcon({ iconKey }: { iconKey: DepartmentInfo['iconKey'] }) {
  switch (iconKey) {
    case 'heart':
      return <HeartPulse className="w-5 h-5" aria-hidden="true" />;
    case 'bone':
      return <Bone className="w-5 h-5" aria-hidden="true" />;
    case 'baby':
      return <Baby className="w-5 h-5" aria-hidden="true" />;
    case 'users':
      return <Users className="w-5 h-5" aria-hidden="true" />;
    case 'scissors':
      return <Scissors className="w-5 h-5" aria-hidden="true" />;
    case 'ear':
      return <Ear className="w-5 h-5" aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className="w-5 h-5" aria-hidden="true" />;
    default:
      return <Stethoscope className="w-5 h-5" aria-hidden="true" />;
  }
}

const INITIAL_SERVING = 14;
const INITIAL_WAITING = 6;

export default function HospitalApp() {
  // Default language on first load: ENGLISH
  const [lang, setLang] = useState<Lang>('en');
  const [doctorFilterDept, setDoctorFilterDept] = useState<'all' | DepartmentId>('all');
  const [selectedDepartmentId, setSelectedDepartmentId] =
    useState<DepartmentId>('general-medicine');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(HOSPITAL_DOCTORS[0].id);
  const [bookingReason, setBookingReason] = useState<string>('');

  // Live Token Queue state
  const [nowServing, setNowServing] = useState(INITIAL_SERVING);
  const [waitingCount, setWaitingCount] = useState(INITIAL_WAITING);

  // Modals
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [bookingPopupOpen, setBookingPopupOpen] = useState(false);
  const [demoPopupOpen, setDemoPopupOpen] = useState(false);
  const [demoPopupIcon, setDemoPopupIcon] = useState<'call' | 'whatsapp' | 'emergency' | 'map'>(
    'call'
  );

  // localStorage-synced rates via useSyncExternalStore
  const savedRatesRaw = useSyncExternalStore(
    subscribeRates,
    getRatesSnapshot,
    getServerRatesSnapshot
  );

  const rates = useMemo<HospitalRateItem[]>(() => {
    if (!savedRatesRaw) return INITIAL_HOSPITAL_RATES;
    try {
      const parsed = JSON.parse(savedRatesRaw) as Record<string, number>;
      return INITIAL_HOSPITAL_RATES.map((item) => ({
        ...item,
        rate:
          typeof parsed[item.id] === 'number' && parsed[item.id] >= 0
            ? parsed[item.id]
            : item.rate,
      }));
    } catch {
      return INITIAL_HOSPITAL_RATES;
    }
  }, [savedRatesRaw]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Always open at the very top (Hero Section) on initial load.
  // Clear a stale #book hash if present so the site never opens straight on the booking section.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const { hash, pathname, search } = window.location;
    if (hash === '#book' || hash === '#home') {
      window.history.replaceState(null, '', pathname + search);
    }
    if (!hash || hash === '#book' || hash === '#home') {
      const scrollTop = () => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      };
      scrollTop();
      const rafId = window.requestAnimationFrame(scrollTop);
      return () => window.cancelAnimationFrame(rafId);
    }
  }, []);

  const popupHandledRef = useRef(false);

  // Open the Book Appointment popup 2 seconds after the page loads (once per page load).
  // Visitors see the Hero Section first, then can book directly or cancel/close the popup.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const timer = window.setTimeout(() => {
      if (popupHandledRef.current) return;
      popupHandledRef.current = true;
      setBookingPopupOpen(true);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  const openBookingPopup = () => {
    popupHandledRef.current = true;
    setBookingPopupOpen(true);
  };

  const closeBookingPopup = () => {
    popupHandledRef.current = true;
    setBookingPopupOpen(false);
  };

  const handleSaveRates = (updated: HospitalRateItem[]) => {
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

  const openDemoPopup = (icon: 'call' | 'whatsapp' | 'emergency' | 'map') => {
    setDemoPopupIcon(icon);
    setDemoPopupOpen(true);
  };

  const handleDepartmentCardClick = (deptId: DepartmentId) => {
    setDoctorFilterDept(deptId);
    const el = document.getElementById('doctors');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDoctorBookClick = (doctorId: string, deptId: DepartmentId) => {
    setSelectedDepartmentId(deptId);
    setSelectedDoctorId(doctorId);
    openBookingPopup();
  };

  const handlePackageBookClick = (pkgName: string) => {
    setBookingReason(pkgName);
    setSelectedDepartmentId('general-medicine');
    setSelectedDoctorId('dr-rahul');
    openBookingPopup();
  };

  const filteredDoctors = useMemo(() => {
    if (doctorFilterDept === 'all') return HOSPITAL_DOCTORS;
    return HOSPITAL_DOCTORS.filter((d) => d.departmentId === doctorFilterDept);
  }, [doctorFilterDept]);

  const nextToken = nowServing + 1;
  const estWaitMinutes =
    waitingCount === 0 ? 0 : Math.max(5, Math.round(waitingCount * 4.2));

  const t = HOSPITAL_TRANSLATIONS[lang];

  const getDeptName = (deptId: DepartmentId) =>
    DEPARTMENTS.find((d) => d.id === deptId)?.name[lang] ?? deptId;

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-white text-slate-900 pb-16 md:pb-0">
      {/* 1. TOP BAR + NAVBAR + RED EMERGENCY BUTTON */}
      <HospitalHeader
        lang={lang}
        onChangeLang={setLang}
        t={t}
        onEmergencyClick={() => openDemoPopup('emergency')}
        onOpenBooking={openBookingPopup}
      />

      {/* Floating WhatsApp (Gentle Pulse) & Emergency Buttons (Desktop & Tablet) */}
      <div className="hidden md:flex fixed right-4 bottom-6 z-40 flex-col items-end gap-2.5">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openDemoPopup('whatsapp');
          }}
          className="animate-gentle-pulse inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white font-heading font-semibold text-xs tracking-wide shadow-lg transition-colors cursor-pointer"
          aria-label={t.whatsappBanner.btnLabel}
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.mobileBar.whatsapp}</span>
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openDemoPopup('emergency');
          }}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#DC2626] hover:bg-red-700 active:scale-[0.98] text-white font-heading font-bold text-xs tracking-wide shadow-xl transition-all hover:scale-105 cursor-pointer"
          aria-label={t.nav.emergencyBtn}
        >
          <Siren className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.nav.emergencyBtn}</span>
        </a>
      </div>

      <main className="flex-1">
        {/* 2. HERO SECTION */}
        <section id="home" className="bg-white pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-6 flex flex-col justify-center"
              >
                <p className="text-xs sm:text-sm font-semibold text-[#0F766E] mb-3">
                  {t.hero.kicker}
                </p>
                <WordReveal
                  text={t.hero.heading}
                  className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.9rem] text-slate-900 leading-[1.15] tracking-tight [text-wrap:balance]"
                />
                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {t.hero.subheading}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={openBookingPopup}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F97316] hover:bg-orange-600 active:scale-[0.98] text-white font-semibold text-sm sm:text-base transition-all shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{t.hero.bookBtn}</span>
                  </button>
                  <a
                    href="#departments"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#ECFDF5] hover:bg-teal-100/80 active:scale-[0.98] text-[#0F766E] border border-[#0F766E]/25 font-semibold text-sm sm:text-base transition-all whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.deptBtn}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                {/* 3 Trust Badges */}
                <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm font-medium text-slate-800">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <span>{t.hero.badges[0]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <span>{t.hero.badges[1]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <span>{t.hero.badges[2]}</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6"
              >
                <HeroKenBurnsSlider caption={`${t.hospitalName} · ${t.tagline}`} />
              </motion.div>
            </div>

            {/* Full-width 4-Column Animated Stats Row */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {t.hero.stats.map((stat) => (
                <AnimatedStatCounter
                  key={stat.label}
                  valueStr={stat.value}
                  label={stat.label}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 3. DEPARTMENTS SECTION (8 Departments) */}
        <section id="departments" className="py-16 md:py-20 bg-[#ECFDF5]/55">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <AnimatedHeading>{t.departments.heading}</AnimatedHeading>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.departments.subheading}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DEPARTMENTS.map((dept, idx) => (
                <motion.article
                  key={dept.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.42,
                    delay: (idx % 4) * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => handleDepartmentCardClick(dept.id)}
                  className="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col cursor-pointer hover:border-[#0F766E]/60 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={dept.image}
                      alt={dept.name[lang]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#0F766E] inline-flex items-center justify-center mb-3">
                        <DepartmentIcon iconKey={dept.iconKey} />
                      </div>
                      <h3 className="font-heading font-bold text-base text-slate-900 leading-snug">
                        {dept.name[lang]}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {dept.shortDesc[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDepartmentCardClick(dept.id);
                      }}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F766E] group-hover:text-[#115E59] cursor-pointer"
                    >
                      <span>{t.departments.viewDoctors}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. DOCTORS SECTION (10 Specialist Doctors, Linked with Departments) */}
        <section id="doctors" className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div className="max-w-2xl">
                <AnimatedHeading>{t.doctors.heading}</AnimatedHeading>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t.doctors.subheading}
                </p>
              </div>
              <p className="text-sm font-semibold text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                {filteredDoctors.length} {t.doctors.countLabel}
              </p>
            </div>

            {/* Department Filter Tabs */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8"
              role="tablist"
              aria-label="Filter doctors by department"
            >
              <button
                type="button"
                role="tab"
                aria-selected={doctorFilterDept === 'all'}
                onClick={() => setDoctorFilterDept('all')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  doctorFilterDept === 'all'
                    ? 'bg-[#0F766E] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                {t.doctors.allTab}
              </button>
              {DEPARTMENTS.map((dept) => {
                const active = doctorFilterDept === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDoctorFilterDept(dept.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F766E] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                    }`}
                  >
                    {dept.name[lang]}
                  </button>
                );
              })}
            </div>

            {/* Doctors Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              {filteredDoctors.map((doc, idx) => (
                <motion.article
                  key={doc.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.38,
                    delay: (idx % 5) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-lg hover:border-[#0F766E]/40 transition-all duration-300"
                >
                  <div>
                    {/* Photo or clean monogram studio avatar */}
                    <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                      {doc.photo ? (
                        <Image
                          src={doc.photo}
                          alt={doc.name[lang]}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                          className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div
                          className={`w-full h-full flex flex-col items-center justify-center ${doc.avatarTone}`}
                        >
                          <span className="font-heading font-bold text-3xl tracking-tight">
                            {doc.initials}
                          </span>
                          <span className="mt-1 text-[11px] font-medium opacity-80">
                            {doc.degree}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-4">
                      <p className="text-[11px] font-semibold text-[#0F766E] truncate">
                        {getDeptName(doc.departmentId)}
                      </p>
                      <h3 className="mt-0.5 font-heading font-bold text-base text-slate-900 leading-snug">
                        {doc.name[lang]}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {doc.degree} · {doc.experienceYears} {t.doctors.expSuffix}
                      </p>

                      <div className="mt-3 pt-3 border-t border-slate-100 space-y-1 text-[11px] text-slate-600">
                        <p className="flex items-start gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#0F766E] mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{doc.timing[lang]}</span>
                        </p>
                        <p className="font-heading font-bold text-sm text-[#0F766E] tabular-nums pt-1">
                          {t.doctors.feeLabel}: ₹{doc.fee}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <button
                      type="button"
                      onClick={() => handleDoctorBookClick(doc.id, doc.departmentId)}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#F97316] hover:bg-orange-600 active:scale-[0.98] text-white text-xs font-semibold transition-all cursor-pointer"
                    >
                      {t.doctors.bookBtn}
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. GOVT. RULE NOTICE + REGISTRATION CERTIFICATE SECTION */}
        <section id="registration" className="py-16 md:py-20 bg-white border-t border-slate-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#ECFDF5] border border-[#0F766E]/25 px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center gap-3.5 shadow-sm mb-10">
              <div className="w-10 h-10 rounded-xl bg-[#0F766E] text-white inline-flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-heading font-semibold text-sm sm:text-base text-[#0F766E]">
                  {t.certificate.noticeTitle}
                </h2>
                <p className="mt-0.5 text-sm text-slate-800 leading-relaxed">
                  {t.certificate.noticeBody}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <AnimatedHeading>{t.certificate.heading}</AnimatedHeading>
                <p className="mt-3 text-sm sm:text-base text-slate-600">
                  {t.certificate.subheading}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCertModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.98] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>{t.certificate.viewBtn}</span>
              </button>
            </div>

            <HospitalCertificateSheet t={t} compact />
            <p className="mt-4 text-center text-xs sm:text-sm font-medium text-slate-600">
              {t.certificate.disclaimer}
            </p>
          </div>
        </section>

        {/* 6. OFFICIAL RATE CARD SECTION */}
        <HospitalRateCard lang={lang} t={t} rates={rates} />

        {/* 6B. NEW: QR CODE RATE CARD SECTION */}
        <QrRateCardSection lang={lang} hospitalT={t} />

        {/* 7. HEALTH CHECKUP PACKAGES SECTION */}
        <section id="packages" className="py-16 md:py-20 bg-[#ECFDF5]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <AnimatedHeading>{t.packages.heading}</AnimatedHeading>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.packages.subheading}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {HEALTH_PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between hover:border-[#0F766E]/60 transition-colors"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#0F766E]">
                      {pkg.recommendedFor[lang]} · {t.packages.saveTag}
                    </p>
                    <h3 className="mt-1.5 font-heading font-bold text-lg text-slate-900 leading-snug">
                      {pkg.name[lang]}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-2.5">
                      <span className="font-heading font-bold text-3xl text-[#0F766E] tabular-nums">
                        ₹{pkg.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-slate-400 line-through tabular-nums">
                        ₹{pkg.oldPrice.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <p className="mt-5 text-xs font-semibold text-slate-500">
                      {t.packages.includesLabel}
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {pkg.tests[lang].map((testItem) => (
                        <li key={testItem} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{testItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePackageBookClick(pkg.name[lang])}
                    className="mt-6 w-full py-2.5 px-4 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {t.packages.bookBtn}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. INSURANCE / CASHLESS SECTION */}
        <section className="py-14 md:py-18 bg-[#ECFDF5]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <AnimatedHeading align="center">{t.insurance.heading}</AnimatedHeading>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                {t.insurance.subheading}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {INSURANCE_PARTNERS.map((insurer) => (
                <div
                  key={insurer}
                  className="bg-white rounded-2xl border border-slate-200 px-5 py-6 flex flex-col items-center justify-center text-center shadow-sm"
                >
                  <ShieldCheck className="w-6 h-6 text-[#0F766E] mb-2" aria-hidden="true" />
                  <p className="font-heading font-semibold text-sm text-slate-800 leading-snug">
                    {insurer}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-slate-500">
              {t.insurance.disclaimer}
            </p>
          </div>
        </section>

        {/* 9. LIVE TOKEN SECTION */}
        <section id="live-token" className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <AnimatedHeading>{t.token.heading}</AnimatedHeading>
              <p className="mt-3 text-sm sm:text-base text-slate-600">{t.token.subheading}</p>
            </div>

            <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 lg:p-10 shadow-lg">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <div className="rounded-2xl bg-[#0F766E] p-5 sm:p-6">
                  <p className="text-xs sm:text-sm font-medium text-teal-100">{t.token.nowServing}</p>
                  <p className="animate-token-glow mt-3 font-heading font-bold text-5xl sm:text-6xl tabular-nums text-white">
                    {String(nowServing).padStart(2, '0')}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-800 border border-slate-700 p-5 sm:p-6">
                  <p className="text-xs sm:text-sm font-medium text-slate-300">{t.token.nextToken}</p>
                  <p className="mt-3 font-heading font-bold text-5xl sm:text-6xl text-teal-300 tabular-nums">
                    {String(nextToken).padStart(2, '0')}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-800 border border-slate-700 p-5 sm:p-6">
                  <p className="text-xs sm:text-sm font-medium text-slate-300">{t.token.waitingCount}</p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-heading font-bold text-4xl sm:text-5xl tabular-nums">
                      {waitingCount}
                    </span>
                    <span className="text-xs text-slate-400">{t.token.patients}</span>
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-800 border border-slate-700 p-5 sm:p-6">
                  <p className="text-xs sm:text-sm font-medium text-slate-300">{t.token.estTime}</p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-heading font-bold text-4xl sm:text-5xl text-amber-400 tabular-nums">
                      {estWaitMinutes}
                    </span>
                    <span className="text-xs text-slate-400">{t.token.minutes}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-slate-300">
                  {waitingCount === 0 ? t.token.doneMsg : t.token.demoNote}
                </p>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setNowServing(INITIAL_SERVING);
                      setWaitingCount(INITIAL_WAITING);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-sm font-medium cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{t.token.resetBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNowServing((p) => p + 1);
                      setWaitingCount((w) => Math.max(0, w - 1));
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white text-sm font-semibold cursor-pointer"
                  >
                    <span>{t.token.simulateBtn}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9B. NEW: LIVE BED / ICU AVAILABILITY BOARD */}
        <LiveBedAvailabilitySection lang={lang} />

        {/* 10. HOSPITAL GALLERY SECTION */}
        <HospitalGallery lang={lang} t={t} />

        {/* 11. PATIENT REVIEWS SECTION */}
        <HospitalReviews lang={lang} t={t} />

        {/* 11B. NEW: GOOGLE REVIEW BUTTON + QR SECTION */}
        <GoogleReviewQrSection lang={lang} hospitalT={t} />

        {/* 12. APPOINTMENT BOOKING SECTION */}
        <HospitalAppointmentSection
          lang={lang}
          t={t}
          selectedDepartmentId={selectedDepartmentId}
          onSelectDepartmentId={setSelectedDepartmentId}
          selectedDoctorId={selectedDoctorId}
          onSelectDoctorId={setSelectedDoctorId}
          reasonValue={bookingReason}
          onChangeReason={setBookingReason}
          onDemoWhatsApp={() => openDemoPopup('whatsapp')}
        />

        {/* 13. WHATSAPP BOOKING SECTION (NO number, href="#" -> demo popup) */}
        <section className="py-14 md:py-16 bg-[#0F766E] text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl leading-snug tracking-tight">
                {t.whatsappBanner.heading}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-teal-50 leading-relaxed">
                {t.whatsappBanner.subheading}
              </p>
            </div>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                openDemoPopup('whatsapp');
              }}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white font-heading font-semibold text-sm sm:text-base shadow-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>{t.whatsappBanner.btnLabel}</span>
            </a>
          </div>
        </section>

        {/* 14. CONTACT US / VISIT US + SAMPLE MAP PREVIEW */}
        <HospitalContactSection
          lang={lang}
          t={t}
          onDemoDirections={() => openDemoPopup('map')}
        />
      </main>

      {/* 15. ADMIN DEMO + FOOTER (No phone number anywhere) */}
      <footer className="bg-slate-900 text-slate-300 pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#0F766E] text-white inline-flex items-center justify-center shrink-0">
                  <Stethoscope className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-heading font-bold text-lg text-white">
                  {t.hospitalName}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-400 max-w-md">{t.tagline}</p>
              <p className="mt-4 text-xs font-mono text-teal-300">
                {t.footer.regLabel}: {HOSPITAL_REG_NO} (SAMPLE)
              </p>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-sm text-white mb-3">
                {t.footer.quickLinks}
              </h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#departments" className="hover:text-white">{t.nav.departments}</a></li>
                <li><a href="#doctors" className="hover:text-white">{t.nav.doctors}</a></li>
                <li><a href="#rate-card" className="hover:text-white">{t.nav.rateCard}</a></li>
                <li><a href="#packages" className="hover:text-white">{t.nav.packages}</a></li>
                <li><a href="#gallery" className="hover:text-white">{t.nav.gallery}</a></li>
                <li><a href="#contact" className="hover:text-white">{t.nav.contact}</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-sm text-white mb-3">
                {t.footer.visitTitle}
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
                <p className="flex items-start gap-2 text-red-300">
                  <Siren className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{t.emergency24x7}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p className="max-w-xl leading-relaxed">{t.footer.disclaimer}</p>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setAdminModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                <span>{t.footer.adminDemoBtn}</span>
              </button>
              <span className="text-slate-300 font-medium">{t.footer.credit}</span>
            </div>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE BOTTOM BAR (3 Buttons: Call Now, WhatsApp, Book Appointment) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] px-2 py-2 grid grid-cols-3 gap-2"
        aria-label="Mobile quick actions"
      >
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openDemoPopup('call');
          }}
          className="inline-flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl bg-[#0F766E] text-white text-[11px] font-semibold cursor-pointer"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span className="truncate max-w-full px-1">{t.mobileBar.call}</span>
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openDemoPopup('whatsapp');
          }}
          className="inline-flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl bg-[#0F766E] text-white text-[11px] font-semibold cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span className="truncate max-w-full px-1">{t.mobileBar.whatsapp}</span>
        </a>
        <button
          type="button"
          onClick={openBookingPopup}
          className="inline-flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl bg-[#F97316] text-white text-[11px] font-semibold cursor-pointer"
        >
          <CalendarCheck className="w-4 h-4" aria-hidden="true" />
          <span className="truncate max-w-full px-1">{t.mobileBar.book}</span>
        </button>
      </nav>

      {/* Modals */}
      <AppointmentPopupModal
        isOpen={bookingPopupOpen}
        onClose={closeBookingPopup}
        lang={lang}
        t={t}
        selectedDepartmentId={selectedDepartmentId}
        onSelectDepartmentId={setSelectedDepartmentId}
        selectedDoctorId={selectedDoctorId}
        onSelectDoctorId={setSelectedDoctorId}
        reasonValue={bookingReason}
        onChangeReason={setBookingReason}
        onDemoWhatsApp={() => openDemoPopup('whatsapp')}
      />

      <HospitalCertificateModal
        isOpen={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        t={t}
      />

      <HospitalAdminModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        lang={lang}
        t={t}
        rates={rates}
        onSaveRates={handleSaveRates}
        onResetRates={handleResetRates}
      />

      {/* Unified Demo Popup for Call Now, WhatsApp, Emergency & Get Directions */}
      {demoPopupOpen && (
        <div
          className="fixed inset-0 z-[60] bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.demoPopup.title}
          onClick={() => setDemoPopupOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDemoPopupOpen(false)}
              className="absolute right-3.5 top-3.5 w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label={t.demoPopup.closeBtn}
            >
              <X className="w-4 h-4" />
            </button>

            <div
              className={`w-12 h-12 mx-auto rounded-full border flex items-center justify-center mb-3.5 ${
                demoPopupIcon === 'emergency'
                  ? 'bg-red-50 text-[#DC2626] border-red-200'
                  : 'bg-[#ECFDF5] text-[#0F766E] border-teal-200'
              }`}
            >
              {demoPopupIcon === 'emergency' && <Siren className="w-6 h-6" aria-hidden="true" />}
              {demoPopupIcon === 'call' && <Phone className="w-6 h-6" aria-hidden="true" />}
              {demoPopupIcon === 'whatsapp' && (
                <MessageCircle className="w-6 h-6" aria-hidden="true" />
              )}
              {demoPopupIcon === 'map' && <MapPin className="w-6 h-6" aria-hidden="true" />}
            </div>

            <h3 className="font-heading font-bold text-lg text-slate-900">
              {t.demoPopup.title}
            </h3>
            <p className="mt-2 text-sm font-semibold text-[#0F766E]">
              {t.demoPopup.message}
            </p>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">{t.demoPopup.note}</p>

            <button
              type="button"
              onClick={() => setDemoPopupOpen(false)}
              className="mt-5 w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold cursor-pointer"
            >
              {t.demoPopup.closeBtn}
            </button>
          </div>
        </div>
      )}
    </div>
    </MotionConfig>
  );
}
