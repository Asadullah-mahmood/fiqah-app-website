import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Download,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HADITH_SAMPLES, QURAN_SAMPLES } from '../data/fiqahContent';

interface ZigZagFeature {
  step: string;
  title: string;
  description: string;
  mockupSrc: string;
  mockupAlt: string;
  mockupSide: 'left' | 'right';
}

const ZIGZAG_FEATURES: ZigZagFeature[] = [
  {
    step: '01',
    title: 'Namaz Time',
    description:
      "Stay connected to your daily prayers with hyper-accurate, GPS-calibrated prayer timings tailored to your exact location. Supports multiple global calculation methods (Hanafi, Shafi'i, ISNA, MWL), customizable Adhan audio alerts, Suhoor/Iftar countdowns, and a real-time Qibla direction finder.",
    mockupSrc: '/assets/mockup/1.png',
    mockupAlt: 'Fiqah App Namaz Time screen displaying daily prayer schedule',
    mockupSide: 'right',
  },
  {
    step: '02',
    title: 'Quran',
    description:
      'Experience the complete Holy Quran in crisp, easy-to-read Uthmani and Indo-Pak scripts. Features smooth Surah and Juz navigation, smart verse bookmarking, last-read tracking, adjustable font sizing, and distraction-free reading modes designed for daily recitation and deep reflection.',
    mockupSrc: '/assets/mockup/2.png',
    mockupAlt: 'Fiqah App Al-Quran al-Kareem Surah directory screen',
    mockupSide: 'left',
  },
  {
    step: '03',
    title: 'Hadiths',
    description:
      "Explore authentic collections of Prophetic traditions including Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, and Jami' at-Tirmidhi. Every Hadith is presented with verified chains of narration, clear grading, topical categorization, and instant keyword search for reliable study.",
    mockupSrc: '/assets/mockup/3.png',
    mockupAlt: 'Fiqah App Hadith Collections screen featuring authentic compilations',
    mockupSide: 'right',
  },
  {
    step: '04',
    title: 'Multi-language Translation Support',
    description:
      'Deepen your comprehension of scripture with synchronized, side-by-side translations in Arabic, Urdu, and English. Switch effortlessly between single-language and multi-script views, allowing readers of all backgrounds to follow the original Arabic alongside accurate, scholar-reviewed translations.',
    mockupSrc: '/assets/mockup/4.png',
    mockupAlt: 'Fiqah App multi-language Quran verse translation view',
    mockupSide: 'left',
  },
  {
    step: '05',
    title: 'Calendar',
    description:
      'Plan your spiritual and daily schedule with a dual Hijri and Gregorian Islamic calendar. Automatically highlights significant Islamic dates, Ramadan, Eid al-Fitr, Eid al-Adha, fasting days (Ayyam al-Beed), and allows you to set personal religious reminders.',
    mockupSrc: '/assets/mockup/5.png',
    mockupAlt: 'Fiqah App Islamic Hijri calendar and upcoming events view',
    mockupSide: 'right',
  },
];

interface FeatureMockupVisualProps {
  src: string;
  alt: string;
  title: string;
}

const FeatureMockupVisual: React.FC<FeatureMockupVisualProps> = ({
  src,
  alt,
  title,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="mx-auto flex h-[180px] w-full max-w-[440px] flex-col items-center justify-center rounded-[8px] bg-[#F7FAF7] p-3 text-center sm:h-[300px] sm:p-8 lg:h-[440px]">
        <Smartphone className="h-10 w-10 text-[#1B5E20]" />
        <p className="mt-3 text-sm font-semibold text-[#1A1A1A]">{title}</p>
        <p className="mt-1 text-xs text-[#4A554C]">App Interface Preview</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="mx-auto block h-[180px] w-full max-w-[460px] object-contain sm:h-[300px] sm:max-w-[500px] lg:h-[440px] lg:max-w-[540px]"
      />
    </div>
  );
};

export const HomePage: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const now = new Date();
    const nextUtcMidnight = Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate() + 1
    );
    const timeoutId = window.setTimeout(
      () => setToday(new Date()),
      nextUtcMidnight - now.getTime()
    );
    return () => window.clearTimeout(timeoutId);
  }, [today]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const dayNumber = Math.floor(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) /
      86_400_000
  );
  const dailyVerse = QURAN_SAMPLES[dayNumber % QURAN_SAMPLES.length];
  const dailyHadith = HADITH_SAMPLES[dayNumber % HADITH_SAMPLES.length];

  return (
    <main className="bg-[#FFFFFF]">
      <section className="bg-[#F4FFF5]">
        <div className="mx-auto max-w-[1376px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
          <div className="grid grid-cols-[1.05fr_0.95fr] items-center gap-3 sm:gap-8 lg:gap-12">
            <div className="min-w-0">
              <h1 className="text-[clamp(1.3rem,4.2vw,3.25rem)] leading-[1.08] font-bold tracking-tight text-[#1A1A1A] text-balance">
                Fiqah — Complete Islamic Solution App
              </h1>
              <p className="mt-3 text-[11px] leading-relaxed text-[#4A554C] sm:mt-5 sm:text-sm lg:text-base">
                Your trusted companion for the Holy Quran, authentic Hadiths,
                accurate prayer times, and everyday Islamic knowledge.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                <a
                  href="https://play.google.com/store/apps/details?id=com.rustinnovations.fiqah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1B5E20] px-2.5 py-2 text-[10px] font-semibold text-white transition-colors hover:bg-[#2E7D32] sm:gap-2 sm:px-4 sm:text-sm"
                >
                  <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                  Download App
                </a>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('features')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center rounded-md border border-[#1B5E20] px-2.5 py-2 text-[10px] font-semibold text-[#1B5E20] transition-colors hover:bg-white sm:px-4 sm:text-sm"
                >
                  Explore Features
                </button>
              </div>
            </div>
            <div className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center rounded-full bg-[#E8F8EB]">
              <img
                src="/assets/images/Hero.png"
                alt="An open Quran with prayer beads on a wooden stand"
                className="h-[96%] w-[96%] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="daily-guidance-heading"
        className="mx-auto max-w-[1376px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
      >
        <div className="text-center">
          <h2
            id="daily-guidance-heading"
            className="text-xl font-bold tracking-tight text-[#1A1A1A] sm:text-3xl"
          >
            Daily Guidance
          </h2>
          <p className="mt-1 text-[10px] text-[#4A554C] sm:mt-2 sm:text-sm">
            A daily reminder from the Quran and Sunnah.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6">
          <article className="min-w-0 rounded-xl bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.07)] sm:rounded-2xl sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-wide text-[#1B5E20] sm:text-xs">
                  Quran
                </p>
                <h3 className="mt-0.5 text-xs font-bold text-[#1A1A1A] sm:text-lg">
                  Verse of the Day
                </h3>
                <p className="mt-1 text-[9px] text-[#5A6B5C] sm:text-xs">
                  {dailyVerse.surahName} · Ayah {dailyVerse.ayahNumber}
                </p>
              </div>
              <img
                src="/assets/images/Hero.png"
                alt=""
                className="h-12 w-12 shrink-0 object-contain sm:h-20 sm:w-20"
              />
            </div>
            <p
              lang="ar"
              dir="rtl"
              className="mt-2 text-right font-serif text-[14px] leading-[1.8] text-[#1A1A1A] sm:mt-4 sm:text-2xl"
            >
              {dailyVerse.arabic}
            </p>
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu mt-2 text-right text-[10px] leading-[2.2] text-[#4A554C] sm:mt-3 sm:text-base sm:leading-[2]"
            >
              {dailyVerse.urdu}
            </p>
            <p
              lang="en"
              className="mt-2 text-[10px] leading-relaxed text-[#4A554C] sm:text-sm"
            >
              {dailyVerse.english}
            </p>
          </article>

          <article className="min-w-0 rounded-xl bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.07)] sm:rounded-2xl sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-wide text-[#1B5E20] sm:text-xs">
                  Hadith
                </p>
                <h3 className="mt-0.5 text-xs font-bold text-[#1A1A1A] sm:text-lg">
                  Hadith of the Day
                </h3>
                <p className="mt-1 text-[9px] text-[#5A6B5C] sm:text-xs">
                  {dailyHadith.sourceReference}
                </p>
              </div>
              <img
                src="/assets/images/Hadees_card.jpg"
                alt=""
                className="h-12 w-12 shrink-0 rounded-full object-cover sm:h-20 sm:w-20"
              />
            </div>
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu mt-2 text-right text-[10px] leading-[2.2] text-[#1A1A1A] sm:mt-4 sm:text-base sm:leading-[2]"
            >
              {dailyHadith.urdu}
            </p>
            <p
              lang="en"
              className="mt-2 text-[10px] leading-relaxed text-[#4A554C] sm:text-sm"
            >
              {dailyHadith.english}
            </p>
          </article>

        </div>
      </section>

      {/* Borderless Zig-Zag Features Section (Tight Cohesive Pairing + Larger Static Mockups) */}
      <section
        id="features"
        aria-labelledby="features-heading"
        className="mx-auto max-w-[1160px] scroll-mt-20 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[9px] font-semibold tracking-widest text-[#1B5E20] uppercase sm:text-xs">
            Complete Islamic Solution
          </p>
          <h2
            id="features-heading"
            className="mt-2 text-xl font-bold tracking-tight text-[#1A1A1A] text-balance sm:text-3xl lg:text-4xl"
          >
            Core Features
          </h2>
          <p className="mt-2 text-[10px] leading-relaxed text-[#4A554C] sm:mt-3 sm:text-sm lg:text-base">
            Thoughtfully crafted tools for daily worship, scripture study, and
            Islamic scheduling without clutter or distractions.
          </p>
        </motion.div>

        <div className="mt-8 space-y-8 sm:mt-12 sm:space-y-12 lg:mt-16 lg:space-y-16">
          {ZIGZAG_FEATURES.map((feature) => {
            const mockupFirstDesktop = feature.mockupSide === 'left';

            return (
              <motion.div
                key={feature.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-2 items-center gap-2 sm:gap-6 lg:grid-cols-12 lg:gap-8"
              >
                {/* Title & Description Column */}
                <div
                  className={`min-w-0 lg:col-span-5 ${
                    mockupFirstDesktop
                      ? 'order-2 lg:order-2'
                      : 'order-1 lg:order-1'
                  }`}
                >
                  <span className="font-clock text-[9px] font-bold tracking-wider text-[#1B5E20] sm:text-sm">
                    {feature.step}
                  </span>
                  <h3 className="mt-1 text-[13px] font-bold tracking-tight text-[#1A1A1A] text-balance sm:mt-2 sm:text-xl lg:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[10px] leading-[1.4] text-[#4A554C] sm:mt-3.5 sm:text-sm lg:text-base">
                    {feature.description}
                  </p>
                </div>

                {/* Larger Static Mockup Visual Column */}
                <div
                  className={`min-w-0 lg:col-span-7 ${
                    mockupFirstDesktop
                      ? 'order-1 lg:order-1'
                      : 'order-2 lg:order-2'
                  }`}
                >
                  <FeatureMockupVisual
                    src={feature.mockupSrc}
                    alt={feature.mockupAlt}
                    title={feature.title}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section
        aria-label="Ayat al-Kursi calligraphy"
        className="flex justify-center px-4 py-8 sm:py-12"
      >
        <img
          src="/assets/images/ayat-tul-kursi.png"
          alt="Ayat al-Kursi Arabic calligraphy"
          className="h-72 w-72 object-contain mix-blend-multiply sm:h-96 sm:w-96"
        />
      </section>

      {/* Smooth Floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            title="Back to top"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-6 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#1B5E20] text-white shadow-lg transition-colors hover:bg-[#2E7D32]"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
};
