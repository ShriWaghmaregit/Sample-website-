'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
} from 'motion/react';

/* 1. Section Heading with expanding underline animation */
interface AnimatedHeadingProps {
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'center';
}

export function AnimatedHeading({
  children,
  className = '',
  align = 'left',
}: AnimatedHeadingProps) {
  return (
    <div className={align === 'center' ? 'flex flex-col items-center text-center' : ''}>
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight [text-wrap:balance] ${className}`}
      >
        {children}
      </motion.h2>
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className={`mt-3 h-1 w-14 rounded-full bg-[#0F766E] block ${
          align === 'center' ? 'origin-center' : 'origin-left'
        }`}
        aria-hidden="true"
      />
    </div>
  );
}

/* 2. Word-by-word bottom-fade headline reveal for Hero */
export function WordReveal({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(' ');
  return (
    <motion.h1
      key={text}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.055,
          },
        },
      }}
      className={className}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.26em] pb-[0.06em]">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '90%', opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}

/* 3. Stats Counter (counts up from 0 when scrolled into view) */
export function AnimatedStatCounter({
  valueStr,
  label,
}: {
  valueStr: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const numericTarget = parseInt(valueStr.replace(/\D/g, ''), 10) || 0;
  const suffix = valueStr.replace(/[0-9,]/g, '');
  const [displayNum, setDisplayNum] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, numericTarget, {
      duration: numericTarget > 1000 ? 1.5 : 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayNum(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [isInView, numericTarget]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl bg-[#ECFDF5] border border-[#0F766E]/15 px-5 py-5 text-center"
    >
      <p className="font-heading font-bold text-3xl sm:text-4xl text-[#0F766E] tabular-nums tracking-tight">
        {displayNum}
        {suffix}
      </p>
      <p className="mt-1 text-xs sm:text-sm font-medium text-slate-700">{label}</p>
    </motion.div>
  );
}

/* 4. Hero Auto-Sliding Ken Burns Gallery */
const HERO_SLIDES = [
  { src: '/images/hospital-hero.jpg', alt: 'Aarogya Multispeciality Hospital campus' },
  { src: '/images/hospital-lounge.jpg', alt: 'Modern sunlit hospital waiting lounge' },
  { src: '/images/hospital-ot.jpg', alt: 'Sterile modular operation theatre' },
  { src: '/images/hospital-room.jpg', alt: 'Serene private inpatient room' },
];

export function HeroKenBurnsSlider({ caption }: { caption: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden shadow-md border border-slate-200/70 bg-slate-900">
      <AnimatePresence mode="sync">
        <motion.div
          key={HERO_SLIDES[index].src}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.07 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.1, ease: 'easeInOut' },
            scale: { duration: 5.8, ease: 'linear' },
          }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_SLIDES[index].src}
            alt={HERO_SLIDES[index].alt}
            fill
            priority={index === 0}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      {/* Bottom caption scrim + subtle slide progress dots */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/10 to-transparent flex items-end justify-between gap-4 p-5 sm:p-6 z-10">
        <p className="text-sm font-medium text-white max-w-md leading-snug">{caption}</p>
        <div className="flex items-center gap-1.5 shrink-0">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
