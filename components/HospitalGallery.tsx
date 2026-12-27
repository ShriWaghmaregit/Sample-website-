'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
  HospitalTranslations,
  Lang,
} from '@/lib/hospital-data';
import { AnimatedHeading } from './MotionPrimitives';

interface HospitalGalleryProps {
  lang: Lang;
  t: HospitalTranslations;
}

const GALLERY_TABS: GalleryCategory[] = ['all', 'hospital', 'rooms', 'lab', 'doctors'];

export default function HospitalGallery({ lang, t }: HospitalGalleryProps) {
  const [activeTab, setActiveTab] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeTab === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const handleSelectTab = (tab: GalleryCategory) => {
    setActiveTab(tab);
    setLightboxIndex(null);
  };

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <AnimatedHeading>{t.gallery.heading}</AnimatedHeading>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.gallery.subheading}
            </p>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0"
            role="tablist"
            aria-label="Gallery filter"
          >
            {GALLERY_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectTab(tab)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F766E] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                  }`}
                >
                  {t.gallery.tabs[tab]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100 border border-slate-200/80 shadow-sm text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
            >
              <Image
                src={item.image}
                alt={item.title[lang]}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
                  item.positionClass || 'object-center'
                }`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/15 to-transparent flex flex-col justify-end p-4">
                <p className="font-heading font-semibold text-sm text-white leading-snug">
                  {item.title[lang]}
                </p>
                <p className="text-xs text-slate-200 mt-0.5 line-clamp-1">
                  {item.subtitle[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Popup */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[lang]}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 text-white">
              <div className="min-w-0">
                <h3 className="font-heading font-semibold text-base truncate">
                  {activeItem.title[lang]}
                </h3>
                <p className="text-xs text-slate-400 truncate">
                  {activeItem.subtitle[lang]} · {lightboxIndex + 1} / {visibleItems.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 inline-flex items-center justify-center text-white cursor-pointer shrink-0"
                aria-label={t.gallery.closeBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activeItem.image}
                alt={activeItem.title[lang]}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className={`object-contain ${activeItem.positionClass || 'object-center'}`}
                referrerPolicy="no-referrer"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-[#0F766E] text-white border border-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
                aria-label={t.gallery.prevBtn}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-[#0F766E] text-white border border-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
                aria-label={t.gallery.nextBtn}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
