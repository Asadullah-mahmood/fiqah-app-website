import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { BlogReaderPage } from './pages/BlogReaderPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MissionPage } from './pages/MissionPage';
import { UpdatesPage } from './pages/UpdatesPage';
import {
  DeleteAccountPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages';
import { PageRoute } from './types/fiqah';

const PAGE_PATHS: Record<PageRoute, string> = {
  home: '/',
  mission: '/mission/',
  about: '/about/',
  contact: '/contact/',
  updates: '/updates/',
  privacy: '/privacy/',
  terms: '/terms/',
};

const PATH_PAGES: Record<string, PageRoute> = {
  '/': 'home',
  '/mission': 'mission',
  '/about': 'about',
  '/contact': 'contact',
  '/updates': 'updates',
  '/privacy': 'privacy',
  '/terms': 'terms',
};

const LEGACY_HASH_PAGES: Partial<Record<string, PageRoute>> = {
  mission: 'mission',
  about: 'about',
  contact: 'contact',
  updates: 'updates',
};

const getPageFromLocation = (): PageRoute => {
  if (typeof window === 'undefined') return 'home';

  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const pageFromPath = PATH_PAGES[pathname];
  if (pageFromPath) return pageFromPath;

  const legacyHashPage = window.location.hash.slice(1);
  return LEGACY_HASH_PAGES[legacyHashPage] ?? 'home';
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromLocation);
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>(null);
  const [pathname, setPathname] = useState(
    typeof window === 'undefined' ? '/' : window.location.pathname
  );
  const isPrivacyPage = pathname === '/privacy' || pathname === '/privacy/';
  const isDeleteAccountPage =
    pathname === '/delete-account' || pathname === '/delete-account/';
  const isTermsPage = pathname === '/terms' || pathname === '/terms/';

  useEffect(() => {
    const syncLocation = () => {
      const page = getPageFromLocation();
      if (window.location.hash) {
        window.history.replaceState(
          {},
          '',
          `${PAGE_PATHS[page]}${window.location.search}`
        );
      }
      setPathname(window.location.pathname);
      setCurrentPage(page);
    };
    syncLocation();
    window.addEventListener('popstate', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
    };
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setSelectedBlogSlug(null);
    const nextPath = PAGE_PATHS[page];
    window.history.pushState({}, '', nextPath);
    setPathname(nextPath);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToFeatures = () => {
    setSelectedBlogSlug(null);
    window.history.pushState({}, '', '/');
    setPathname('/');
    setCurrentPage('home');
    window.setTimeout(() => {
      document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  const pageContent = isDeleteAccountPage ? (
    <DeleteAccountPage />
  ) : isTermsPage ? (
    <TermsPage />
  ) : isPrivacyPage ? (
    <PrivacyPolicyPage />
  ) : currentPage === 'about' ? (
    <AboutPage
      onNavigate={handleNavigate}
      onNavigateToFeatures={handleNavigateToFeatures}
    />
  ) : currentPage === 'contact' ? (
    <ContactPage />
  ) : currentPage === 'mission' ? (
    <MissionPage onNavigate={handleNavigate} />
  ) : currentPage === 'updates' ? (
    selectedBlogSlug ? (
      <BlogReaderPage
        slug={selectedBlogSlug}
        onBack={() => setSelectedBlogSlug(null)}
        onOpenPost={setSelectedBlogSlug}
      />
    ) : (
      <UpdatesPage onOpenPost={setSelectedBlogSlug} />
    )
  ) : (
    <HomePage />
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] pt-16 text-[#1A1A1A] xl:pt-24">
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onNavigateToFeatures={handleNavigateToFeatures}
        />
        <div>{pageContent}</div>
        <Footer
          onNavigate={handleNavigate}
          onNavigateToFeatures={handleNavigateToFeatures}
        />
      </div>
    </MotionConfig>
  );
}
