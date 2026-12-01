import React, { useState } from 'react';
import { ArrowRight, Download, ChevronDown } from 'lucide-react';
import { PageRoute } from '../types/fiqah';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onNavigateToFeatures: () => void;
}

const TABLE_ROWS = [
  {
    module: 'Holy Quran',
    coverage:
      'Uthmani script, 114 surahs, verse-by-verse Urdu & English translation, transliteration and audio recitation',
    accuracy: '100% - Verified',
  },
  {
    module: 'Authentic Hadith Collection',
    coverage:
      'Sahih al-Bukhari, Sahih Muslim, Jami at-Tirmidhi, Sunan Abu Dawud, Sunan Ibn Majah, Sunan an-Nasa\u2019i and more with narrator chains and authenticity grading',
    accuracy: '100% - Verified',
  },
  {
    module: 'Local Prayer Times & Adhan',
    coverage:
      'Accurate Fajr, Dhuhr, Asr, Maghrib and Isha timings with customizable calculation methods, Adhan notifications and monthly prayer schedule',
    accuracy: '99.9% - Verified',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Does Fiqah work completely offline without internet?',
    a: 'Yes. Holy Quran, Hadith collections, prayer times, and tasbih counter are fully stored on your device. No internet is required for daily worship. Internet is only needed to download additional reciters or update prayer time calculation methods.',
  },
  {
    q: 'Which Quran scripts and translations are included in Fiqah?',
    a: 'Fiqah includes the Uthmani script with verse-by-verse Urdu and English translations, plus transliteration and audio recitation from multiple reciters.',
  },
  {
    q: 'How are prayer times and Adhan notifications calculated?',
    a: 'Prayer times are calculated using your device GPS and your selected calculation method (e.g., University of Islamic Sciences, Karachi). Adhan notifications are scheduled locally on-device.',
  },
  {
    q: 'Are Fiqah Hadith and Masail verified with source references?',
    a: 'Yes. Every Hadith includes narrator chains and authenticity grading. Fiqh Masail are reviewed by scholars and include citation references.',
  },
  {
    q: 'Is Fiqah free and completely ad-free?',
    a: 'Yes. Fiqah is 100% free with no ads, no subscriptions, and no hidden charges. It is a waqf (charity) project from Rust Innovations IT Department.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onNavigateToFeatures,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="mx-auto max-w-[1376px] bg-[#FFFFFF] px-4 py-10 sm:px-6 lg:px-8">
      {/* ── Hero Section ── */}
      <section className="rounded-[8px] border border-[#1B5E20]/20 bg-[#FFFFFF] p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h1
              className="font-display font-bold text-[#1A1A1A] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.15 }}
            >
              Offline Holy Quran, Verified Hadith &amp; Local Prayer Times in One
              Ad-Free App
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A554C]">
              Fiqah is built for the daily Muslim routine. Read the Holy Quran,
              verify authentic hadith, and get local prayer times anywhere—all
              without internet. No ads, no subscriptions, no distractions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://play.google.com/store/apps/details?id=com.rustinnovations.fiqah"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#1B5E20] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2E7D32]"
              >
                <Download className="h-4 w-4" />
                <span>Download App</span>
              </a>
              <button
                type="button"
                onClick={onNavigateToFeatures}
                className="inline-flex items-center gap-2 rounded-[8px] border border-[#1B5E20] px-6 py-3 text-sm font-semibold text-[#1B5E20] transition-colors hover:bg-[#F7FAF7]"
              >
                <span>Explore Key Features</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[8px] border border-[#1B5E20]/20 bg-[#F7FAF7]">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrBTVtsrWtuV_1SqsmPpgj9Mna_9hYlV-fLPb2aDP5KVJnjkWhv3WCL19H458uOPlPWe0OcDXG1sATJlPveYPJOVU9P5VrR0VLrbLPTk6MkcEJgsNgaZhkTgNHf0TCtIYq5sYpd_yyyn06IySjkaBncbDc5dTwzCda-r9CIbo9OPDC_mLP13OHm8Z5Gi2P_CORLbf-zAJTfzTeRAqfotDqoR3ms45EoFAeNYH97D2vpsPI_hH5kNrRcmU4kY"
                alt="Fiqah app running on a smartphone showing Quran, Hadith and Prayer Times"
                referrerPolicy="no-referrer"
                className="h-auto w-full object-cover"
              />
            </div>
            <p className="mt-2 text-center text-xs text-[#4A554C]">
              Fiqah running on a smartphone showing Quran, Hadith and Prayer
              Times modules side by side.
            </p>
          </div>
        </div>
      </section>

      {/* ── What You Can Read & Reference ── */}
      <section className="mt-10 rounded-[8px] border border-[#1B5E20]/20 bg-[#FFFFFF] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#1A1A1A]">
          What You Can Read &amp; Reference
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4A554C]">
          Rather than burying sacred texts in cluttered screens, Fiqah keeps
          reference material grounded in verified scholarship. The table below
          summarizes what you can access at launch, with the verification
          standard applied to each.
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#F7FAF7] text-[#1A1A1A]">
                <th className="rounded-tl-[8px] border border-[#1B5E20]/15 px-4 py-3 text-xs font-bold uppercase tracking-wide">
                  Module
                </th>
                <th className="border border-[#1B5E20]/15 px-4 py-3 text-xs font-bold uppercase tracking-wide">
                  Included Content &amp; Navigation
                </th>
                <th className="rounded-tr-[8px] border border-[#1B5E20]/15 px-4 py-3 text-xs font-bold uppercase tracking-wide">
                  Accuracy
                </th>
              </tr>
            </thead>
            <tbody>
              {TABLE_ROWS.map((row, i) => (
                <tr
                  key={row.module}
                  className={i % 2 === 0 ? 'bg-[#FFFFFF]' : 'bg-[#FAFCFA]'}
                >
                  <td className="border border-[#1B5E20]/15 px-4 py-3 font-semibold text-[#1B5E20]">
                    {row.module}
                  </td>
                  <td className="border border-[#1B5E20]/15 px-4 py-3 text-[#4A554C]">
                    {row.coverage}
                  </td>
                  <td className="whitespace-nowrap border border-[#1B5E20]/15 px-4 py-3 text-[#4A554C]">
                    {row.accuracy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Primary Text & Citation Review + Local On-Device Databases ── */}
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="rounded-[8px] border border-[#1B5E20]/20 bg-[#FFFFFF] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#1A1A1A]">
            Primary Text &amp; Citation Review
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A554C]">
            Digital scripture demands the same care as printed manuscripts. We
            verify the Uthmani script character by character against
            authenticated source copies, cross-check hadith grading with
            recognized scholars, and review all Fiqh references against
            established texts before publishing each release.
          </p>
        </article>

        <article className="rounded-[8px] border border-[#1B5E20]/20 bg-[#FFFFFF] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#1A1A1A]">
            Local On-Device Databases
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A554C]">
            All Quran text, translations, hadith, and prayer times are stored
            locally on your device—not in the cloud. This guarantees instant
            access offline, protects your reading privacy, and eliminates the
            need for constant connectivity. Your daily worship is never
            interrupted.
          </p>
        </article>
      </section>

      {/* ── Frequently Asked Questions ── */}
      <section className="mt-10 rounded-[8px] border border-[#1B5E20]/20 bg-[#FFFFFF] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#1A1A1A]">
          Frequently Asked Questions
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4A554C]">
          Clear answers on how Fiqah is built, where its data comes from, its
          offline reliability, and its verification process.
        </p>

        <div className="mt-6 divide-y divide-[#1B5E20]/15">
          {FAQ_ITEMS.map((item, index) => (
            <div key={item.q} className="py-3">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="flex w-full items-center justify-between gap-4 text-left"
                aria-expanded={openFaq === index}
              >
                <span className="text-sm font-semibold text-[#1A1A1A]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#1B5E20] transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === index && (
                <p className="mt-2 text-sm leading-relaxed text-[#4A554C]">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA Bar ── */}
      <section className="mt-10 flex flex-col gap-4 rounded-[8px] border border-[#1B5E20]/20 bg-[#F7FAF7] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#1B5E20]">
            © 2026 · About Fiqah
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#4A554C]">
            Fiqah is crafted by Rust Innovations IT Department to support daily
            worship through clear, verified scholarship.
            <br />
            <span className="text-[11px]">
              Quran text: Tanzil Uthmani · Hadith source: sunnah.com ·
              Prayer engine: Aladhan method
            </span>
          </p>
        </div>
        <a
          href="https://play.google.com/store/apps/details?id=com.rustinnovations.fiqah"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#1B5E20] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2E7D32]"
        >
          <Download className="h-4 w-4" />
          <span>Download Free</span>
        </a>
      </section>
    </main>
  );
};