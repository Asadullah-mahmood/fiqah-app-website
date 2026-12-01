import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PageRoute } from '../types/fiqah';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onNavigateToFeatures: () => void;
}

const NAV_ITEMS: {
  label: string;
  page?: PageRoute;
  features?: boolean;
}[] = [
  { label: 'Home', page: 'home' },
  { label: 'About us', page: 'about' },
  { label: 'Contact us', page: 'contact' },
  { label: 'Updates', page: 'updates' },
  { label: 'Features', features: true },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onNavigateToFeatures,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page?: PageRoute, features?: boolean) => {
    if (features) {
      onNavigateToFeatures();
    } else if (page) {
      onNavigate(page);
    }
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto grid min-h-14 w-full grid-cols-[1fr_auto] items-center gap-3 px-4 sm:px-6 lg:px-8 xl:min-h-20 xl:grid-cols-[1fr_auto_1fr] xl:pl-14 xl:pr-2">

        {/* Logo Section */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md text-left hover:opacity-90"
          aria-label="Fiqah home"
        >
          <img
            src="/assets/fiqha_logo.svg"
            alt=""
            className="h-9 w-9 object-contain xl:h-12 xl:w-12"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-[#1B5E20] xl:text-xl">
              Fiqah
            </span>
            <span className="mt-0.5 text-[9px] font-medium tracking-wide text-[#4A554C] xl:text-[10px]">
              Learn Quran &amp; Hadiths
            </span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 xl:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = !item.features && currentPage === item.page;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.page, item.features)}
                aria-current={active ? 'page' : undefined}
                className="cursor-pointer whitespace-nowrap px-1 py-2 text-[14px] font-medium text-[#1A1A1A] transition-colors hover:text-[#1B5E20]"
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons (Desktop) */}
        <div className="col-start-2 flex shrink-0 items-center justify-self-end gap-2 xl:col-start-3 xl:gap-3">
          <a
            href="https://rustinnovations.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden cursor-pointer whitespace-nowrap rounded-[4px] border border-[#1B5E20] px-3 py-1.5 text-[13px] font-semibold text-[#1B5E20] transition-colors hover:bg-[#F7FAF7] xl:inline-flex"
          >
            Explore More Products
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.rustinnovations.fiqah"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[4px] bg-[#054A3C] px-3 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1B5E20] xl:inline-flex xl:px-4 xl:py-2"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download App</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#1B5E20]/20 text-[#1B5E20] hover:bg-[#F7FAF7] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Navigation */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[56px] bottom-0 z-40 flex flex-col bg-white xl:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col items-center justify-center gap-6 overflow-y-auto px-6 py-8"
          >
            {/* Main Nav Links */}
            <div className="flex w-full flex-col items-center gap-5">
              {NAV_ITEMS.map((item) => {
                const active = !item.features && currentPage === item.page;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNav(item.page, item.features)}
                    aria-current={active ? 'page' : undefined}
                    className={`cursor-pointer text-[17px] font-medium transition-colors ${
                      active
                        ? 'text-[#1B5E20]'
                        : 'text-[#1A1A1A] hover:text-[#1B5E20]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Divider */}
            <div className="my-2 h-px w-16 bg-gray-200" />

            {/* CTA Links */}
            <div className="flex w-full flex-col items-center gap-5">
              <a
                href="https://rustinnovations.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-[15px] font-medium text-[#1B5E20] transition-colors hover:text-[#054A3C]"
              >
                Explore More Products
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.rustinnovations.fiqah"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex cursor-pointer items-center gap-2 text-[15px] font-semibold text-[#054A3C] transition-colors hover:text-[#1B5E20]"
              >
                <Download className="h-4 w-4" />
                <span>Download App</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};