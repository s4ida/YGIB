import { useState, useEffect, useCallback } from 'react';
import { PageId, RouteState } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { NewsPage } from './pages/NewsPage';
import { BlogPage } from './pages/BlogPage';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { VolunteerPage } from './pages/VolunteerPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'activities',
  'projects',
  'news',
  'blog',
  'events',
  'gallery',
  'volunteer',
  'contact',
];

function parseHashRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { page: 'home' };
  const [pagePart, slugPart] = raw.split('/');
  if (VALID_PAGES.includes(pagePart as PageId)) {
    return {
      page: pagePart as PageId,
      slug: slugPart ? decodeURIComponent(slugPart) : undefined,
    };
  }
  return { page: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageId, slug?: string) => {
    const nextHash =
      page === 'home'
        ? '#home'
        : slug
          ? `#${page}/${encodeURIComponent(slug)}`
          : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ page, slug });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'activities':
        return <ActivitiesPage onNavigate={handleNavigate} />;
      case 'projects':
        return <ProjectsPage selectedSlug={route.slug} onNavigate={handleNavigate} />;
      case 'news':
        return <NewsPage selectedSlug={route.slug} onNavigate={handleNavigate} />;
      case 'blog':
        return <BlogPage selectedSlug={route.slug} onNavigate={handleNavigate} />;
      case 'events':
        return <EventsPage selectedSlug={route.slug} onNavigate={handleNavigate} />;
      case 'gallery':
        return <GalleryPage onNavigate={handleNavigate} />;
      case 'volunteer':
        return <VolunteerPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#14241E]">
      <Header currentPage={route.page} onNavigate={handleNavigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
