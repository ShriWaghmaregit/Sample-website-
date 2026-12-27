'use client';

import { useState } from 'react';
import { Clock, Menu, Siren, Stethoscope, X } from 'lucide-react';
import { HospitalTranslations, Lang } from '@/lib/hospital-data';

interface HospitalHeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  t: HospitalTranslations;
  onEmergencyClick: () => void;
  onOpenBooking: () => void;
}

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिंदी' },
];

export default function HospitalHeader({
  lang,
  onChangeLang,
  t,
  onEmergencyClick,
  onOpenBooking,
}: HospitalHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#departments', label: t.nav.departments },
    { href: '#doctors', label: t.nav.doctors },
    { href: '#rate-card', label: t.nav.rateCard },
    { href: '#packages', label: t.nav.packages },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      {/* Top Bar: OPD Timing, 24x7 Emergency Available, Language Switcher (NO phone number) */}
      <div className="bg-[#0F766E] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-teal-50 min-w-0">
              <Clock className="w-3.5 h-3.5 shrink-0 text-teal-200" aria-hidden="true" />
              <span className="truncate">{t.timingShort}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 font-semibold text-white whitespace-nowrap shrink-0">
              <Siren className="w-3.5 h-3.5 text-red-300 shrink-0" aria-hidden="true" />
              <span>{t.emergency24x7}</span>
            </span>
          </div>

          <div
            className="inline-flex items-center gap-0.5 bg-teal-900/40 p-0.5 rounded-lg shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    active
                      ? 'bg-white text-[#0F766E] shadow-sm'
                      : 'text-teal-50 hover:text-white hover:bg-teal-800/50'
                  }`}
                  aria-pressed={active}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
          {/* Logo + Hospital Name */}
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-lg"
          >
            <span className="w-9 h-9 rounded-xl bg-[#0F766E] text-white inline-flex items-center justify-center shrink-0">
              <Stethoscope className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-heading font-bold text-sm sm:text-base lg:text-[17px] text-slate-900 tracking-tight truncate max-w-[190px] sm:max-w-[260px]">
              {t.hospitalName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-5" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-slate-700 hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0F766E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Big RED 24x7 EMERGENCY Button + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onEmergencyClick();
              }}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white text-xs sm:text-sm font-heading font-bold tracking-wide transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Siren className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.emergencyBtn}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden w-10 h-10 rounded-xl border border-slate-200 inline-flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg">
            <nav className="grid grid-cols-2 sm:grid-cols-4 gap-1" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-800 hover:bg-[#ECFDF5] hover:text-[#0F766E] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onEmergencyClick();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white text-sm font-bold"
              >
                <Siren className="w-4 h-4" aria-hidden="true" />
                <span>{t.nav.emergencyBtn}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="flex-1 inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white text-sm font-semibold cursor-pointer"
              >
                {t.hero.bookBtn}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
