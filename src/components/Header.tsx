import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageId } from '../types';
import { SITE_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, slug?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activityMenuOpen, setActivityMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActivityMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    setActivityMenuOpen(false);
  };

  const isActivityActive =
    currentPage === 'activities' ||
    currentPage === 'projects' ||
    currentPage === 'events' ||
    currentPage === 'gallery';

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 ${
      active
        ? 'text-[#064E3B] border-[#E7B83F]'
        : 'text-[#14241E]/80 border-transparent hover:text-[#064E3B] hover:border-[#08745A]/40'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#064E3B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Lockup */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08745A] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BrandLogo variant="dark" size="sm" />
          <span className="font-serif text-lg font-semibold tracking-tight text-[#064E3B] whitespace-nowrap">
            {SITE_INFO.shortName}
          </span>
        </button>

        {/* Zone 2: Concise Single-line Navigation */}
        <nav
          aria-label="Əsas naviqasiya"
          className="hidden lg:flex items-center gap-7"
        >
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className={`${navLinkClass(currentPage === 'home')} cursor-pointer`}
          >
            Ana səhifə
          </button>

          <button
            type="button"
            onClick={() => handleSelect('about')}
            className={`${navLinkClass(currentPage === 'about')} cursor-pointer`}
          >
            Haqqımızda
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setActivityMenuOpen((prev) => !prev)}
              aria-expanded={activityMenuOpen}
              className={`flex items-center gap-1 cursor-pointer ${navLinkClass(isActivityActive)}`}
            >
              <span>Fəaliyyət</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  activityMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {activityMenuOpen && (
              <div className="absolute left-0 top-full mt-2 w-60 bg-white border border-[#064E3B]/12 rounded-lg shadow-lg py-2 z-50">
                <button
                  type="button"
                  onClick={() => handleSelect('activities')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                    currentPage === 'activities'
                      ? 'bg-[#F7F5EE] text-[#064E3B] font-semibold'
                      : 'text-[#14241E] hover:bg-[#F7F5EE]'
                  }`}
                >
                  Fəaliyyət istiqamətləri
                </button>
                <button
                  type="button"
                  onClick={() => handleSelect('projects')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                    currentPage === 'projects'
                      ? 'bg-[#F7F5EE] text-[#064E3B] font-semibold'
                      : 'text-[#14241E] hover:bg-[#F7F5EE]'
                  }`}
                >
                  Layihələrimiz
                </button>
                <button
                  type="button"
                  onClick={() => handleSelect('events')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                    currentPage === 'events'
                      ? 'bg-[#F7F5EE] text-[#064E3B] font-semibold'
                      : 'text-[#14241E] hover:bg-[#F7F5EE]'
                  }`}
                >
                  Tədbirlər
                </button>
                <button
                  type="button"
                  onClick={() => handleSelect('gallery')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                    currentPage === 'gallery'
                      ? 'bg-[#F7F5EE] text-[#064E3B] font-semibold'
                      : 'text-[#14241E] hover:bg-[#F7F5EE]'
                  }`}
                >
                  Qalereya
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSelect('news')}
            className={`${navLinkClass(currentPage === 'news')} cursor-pointer`}
          >
            Xəbərlər
          </button>

          <button
            type="button"
            onClick={() => handleSelect('blog')}
            className={`${navLinkClass(currentPage === 'blog')} cursor-pointer`}
          >
            Bloq
          </button>

          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className={`${navLinkClass(currentPage === 'contact')} cursor-pointer`}
          >
            Əlaqə
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('volunteer')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-md bg-[#064E3B] text-white hover:bg-[#08745A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            Könüllü ol
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#064E3B]/15 text-[#064E3B] hover:bg-[#F7F5EE] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Menyunu bağla' : 'Menyunu aç'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#064E3B]/10 bg-white">
          <nav aria-label="Mobil naviqasiya" className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 gap-1">
            {(
              [
                ['home', 'Ana səhifə'],
                ['about', 'Haqqımızda'],
                ['activities', 'Fəaliyyət istiqamətləri'],
                ['projects', 'Layihələrimiz'],
                ['news', 'Xəbərlər'],
                ['blog', 'Bloq'],
                ['events', 'Tədbirlər'],
                ['gallery', 'Qalereya'],
                ['volunteer', 'Könüllü ol'],
                ['contact', 'Əlaqə'],
              ] as [PageId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  currentPage === id
                    ? 'bg-[#064E3B] text-white'
                    : 'text-[#14241E] hover:bg-[#F7F5EE]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
