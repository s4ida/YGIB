import React from 'react';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { PageId } from '../types';
import { SITE_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId, slug?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const linkClass =
    'text-sm text-white/80 hover:text-[#E7B83F] transition-colors text-left cursor-pointer';

  return (
    <footer className="bg-[#064E3B] text-white border-t border-[#E7B83F]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Notice */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo variant="light" size="md" />
              <div>
                <p className="font-serif text-lg font-semibold leading-tight text-white">
                  {SITE_INFO.organizationName}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed">
              {SITE_INFO.heroIntro}
            </p>
            <p className="text-xs text-[#E7B83F]/90 leading-relaxed pt-1">
              {SITE_INFO.sampleContentNotice}
            </p>
          </div>

          {/* Column 2: Təşkilat */}
          <div>
            <h3 className="text-sm font-semibold text-[#E7B83F] tracking-wide mb-4">
              Təşkilat
            </h3>
            <ul className="space-y-2.5">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className={linkClass}>
                  Ana səhifə
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className={linkClass}>
                  Haqqımızda
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('activities')} className={linkClass}>
                  Fəaliyyət istiqamətləri
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('projects')} className={linkClass}>
                  Layihələrimiz
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('volunteer')} className={linkClass}>
                  Könüllü ol
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Media və Tədbirlər */}
          <div>
            <h3 className="text-sm font-semibold text-[#E7B83F] tracking-wide mb-4">
              Media və Tədbirlər
            </h3>
            <ul className="space-y-2.5">
              <li>
                <button type="button" onClick={() => onNavigate('news')} className={linkClass}>
                  Xəbərlər
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('blog')} className={linkClass}>
                  Bloq
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('events')} className={linkClass}>
                  Tədbirlər
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('gallery')} className={linkClass}>
                  Qalereya
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className={linkClass}>
                  Əlaqə
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Əlaqə (Nümunə) */}
          <div>
            <h3 className="text-sm font-semibold text-[#E7B83F] tracking-wide mb-4">
              Əlaqə məlumatları
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E7B83F] shrink-0 mt-0.5" />
                <span>{SITE_INFO.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E7B83F] shrink-0 mt-0.5" />
                <span>{SITE_INFO.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E7B83F] shrink-0 mt-0.5" />
                <span className="tabular-nums">{SITE_INFO.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E7B83F] shrink-0 mt-0.5" />
                <span>{SITE_INFO.contact.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.organizationName}. Bütün hüquqlar qorunur.
          </p>
          <p>
            Redaktə oluna bilən nümunə məzmun strukturu
          </p>
        </div>
      </div>
    </footer>
  );
};
