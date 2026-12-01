import React from 'react';
import { PageRoute } from '../types/fiqah';

interface FooterProps {
  onNavigate?: (page: PageRoute) => void;
  onNavigateToFeatures?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate = () => {},
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-gray-100 bg-[#F7FAF7] pt-12 pb-6 font-sans">
      <img
        src="/assets/fiqha_logo.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[350px] w-[300px] max-w-[45vw] object-contain opacity-[0.04]"
      />

      <div className="relative z-10 mx-auto max-w-[1376px] px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* Brand Section */}
          <div className="max-w-md lg:col-span-4">
            <div className="mb-4 flex items-center gap-2.5">
              <img
                src="/assets/fiqha_logo.svg"
                alt=""
                className="h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <h2 className="font-display text-[22px] font-bold leading-none text-[#1B5E20]">
                  Fiqah
                </h2>
                <p className="mt-1 text-[13px] font-medium text-[#5A6B5C]">
                  Learn Quran &amp; Hadiths
                </p>
              </div>
            </div>
            <p className="max-w-[340px] text-[14px] leading-[1.6] text-[#4A554C]">
              Your trusted daily companion for reading the Holy Quran, exploring authentic Hadiths, tracking accurate prayer times, and deepening your everyday Islamic knowledge
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-3 text-[12px] font-bold uppercase tracking-wide text-black">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#4A554C]">
              <li>
                <button onClick={() => onNavigate('home')} className="cursor-pointer transition-colors hover:text-[#1B5E20]">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="cursor-pointer transition-colors hover:text-[#1B5E20]">
                  About us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="cursor-pointer transition-colors hover:text-[#1B5E20]">
                  Contact us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('updates')} className="cursor-pointer transition-colors hover:text-[#1B5E20]">
                  Updates
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="mb-3 text-[12px] font-bold uppercase tracking-wide text-black">
              Support
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#4A554C]">
              <li>
                <a href="/privacy/" className="cursor-pointer transition-colors hover:text-[#1B5E20]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms/" className="cursor-pointer transition-colors hover:text-[#1B5E20]">
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

        <div className="lg:col-span-2">
  <h3 className="mb-3 text-[12px] font-bold uppercase tracking-wide text-black">
    Social
  </h3>
  <div className="flex gap-3">
    <a
      href="https://www.facebook.com/fiqah.rustinovations/"
      target="_blank"
      rel="noopener noreferrer"
      className="group flex cursor-pointer flex-col items-center gap-1.5"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1B5E20]/20 bg-white/70 text-[#1B5E20] transition-colors group-hover:border-[#1B5E20] group-hover:bg-[#1B5E20] group-hover:text-white">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z" />
        </svg>
      </span>
      <span className="text-[8px] font-bold uppercase tracking-wider text-[#4A554C]">
        Facebook
      </span>
    </a>

    <a
      href="https://www.tiktok.com/@fiqahappofficial"
      target="_blank"
      rel="noopener noreferrer"
      className="group flex cursor-pointer flex-col items-center gap-1.5"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1B5E20]/20 bg-white/70 text-[#1B5E20] transition-colors group-hover:border-[#1B5E20] group-hover:bg-[#1B5E20] group-hover:text-white">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path d="M16.6 5.82A5.5 5.5 0 0 1 14.5 2h-2.6v13.2a3.1 3.1 0 1 1-2.2-3v-2.7a5.8 5.8 0 1 0 4.8 5.7V9.3a8.2 8.2 0 0 0 4.6 1.4V8.1a5.5 5.5 0 0 1-2.5-2.28Z" />
        </svg>
      </span>
      <span className="text-[8px] font-bold uppercase tracking-wider text-[#4A554C]">
        TikTok
      </span>
    </a>
  </div>
        
          </div>

          {/* Download */}
          <div className="lg:col-span-2">
            <h3 className="mb-3 text-[12px] font-bold uppercase tracking-wide text-black">
              Download
            </h3>
            <a
              href="https://play.google.com/store/apps/details?id=com.rustinnovations.fiqah"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block cursor-pointer transition-transform hover:scale-105"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                className="h-9 w-auto"
              />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px w-full bg-gray-300/70" />

        {/* Bottom Copyright */}
        <div className="flex flex-col gap-2 text-[12px] text-[#5A6B5C] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} All rights are reserved by Fiqah &amp; Rust Innovations.
          </p>
          <p>
            Developed &amp; Maintained by Rust Innovations IT Department.
          </p>
        </div>
      </div>
    </footer>
  );
};