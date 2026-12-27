'use client';

import { useState } from 'react';
import { Clock, Menu, Stethoscope, X } from 'lucide-react';
import { Lang, TranslationPack } from '@/lib/clinic-data';

interface ClinicHeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  t: TranslationPack;
}

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिंदी' },
];

export default function ClinicHeader({ lang, onChangeLang, t }: ClinicHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#doctors', label: t.nav.doctors },
    { href: '#rate-card', label: t.nav.rateCard },
    { href: '#registration', label: t.nav.registration },
    { href: '#book', label: t.nav.bookAppointment },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-[#0F766E] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-teal-50 min-w-0">
            <Clock className="w-3.5 h-3.5 shrink-0 text-teal-200" aria-hidden="true" />
            <span className="truncate">{t.timingShort}</span>
          </span>

          {/* 3-Language Instant Switcher */}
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Zone */}
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-lg"
          >
            <span className="w-9 h-9 rounded-xl bg-[#0F766E] text-white inline-flex items-center justify-center shrink-0">
              <Stethoscope className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-heading font-bold text-base sm:text-lg text-slate-900 tracking-tight truncate max-w-[200px] sm:max-w-[280px]">
              {t.clinicName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0F766E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#book"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F766E]"
            >
              {t.nav.bookNow}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-xl border border-slate-200 inline-flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg">
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-800 hover:bg-[#ECFDF5] hover:text-[#0F766E] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-2 text-xs text-slate-600">
              <div className="inline-flex items-center gap-2 px-3">
                <Clock className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span>{t.timingFull}</span>
              </div>
              <a
                href="#book"
                onClick={handleNavClick}
                className="mt-2 w-full inline-flex items-center justify-center py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold"
              >
                {t.nav.bookNow}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
