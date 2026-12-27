'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import {
  DEPARTMENTS,
  HospitalTranslations,
  Lang,
  PATIENT_REVIEWS,
} from '@/lib/hospital-data';
import { AnimatedHeading } from './MotionPrimitives';

interface HospitalReviewsProps {
  lang: Lang;
  t: HospitalTranslations;
}

const REVIEWS_PER_PAGE = 4;

export default function HospitalReviews({ lang, t }: HospitalReviewsProps) {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(PATIENT_REVIEWS.length / REVIEWS_PER_PAGE);

  const visibleReviews = PATIENT_REVIEWS.slice(
    page * REVIEWS_PER_PAGE,
    page * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE
  );

  const getDeptName = (deptId: string) =>
    DEPARTMENTS.find((d) => d.id === deptId)?.name[lang] ?? deptId;

  return (
    <section id="reviews" className="py-16 md:py-20 bg-[#ECFDF5]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <AnimatedHeading>{t.reviews.heading}</AnimatedHeading>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 font-heading font-bold text-slate-900">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span>{t.reviews.ratingSummary}</span>
              </span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="font-medium text-slate-700">{t.reviews.countSummary}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
              className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#0F766E] hover:text-[#0F766E] inline-flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold text-slate-600 tabular-nums px-2">
              {page + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => (p + 1) % totalPages)}
              className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#0F766E] hover:text-[#0F766E] inline-flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleReviews.map((rev) => (
            <article
              key={rev.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-0.5 mb-3" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-200'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{rev.review}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="font-heading font-semibold text-sm text-slate-900">
                  {rev.patientName}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {rev.area} · {getDeptName(rev.departmentId)}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-500">{t.reviews.note}</p>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === page ? 'w-7 bg-[#0F766E]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Review page ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
