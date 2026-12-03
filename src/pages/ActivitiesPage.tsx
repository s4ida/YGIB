import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageId } from '../types';
import { ACTIVITY_AREAS } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface ActivitiesPageProps {
  onNavigate: (page: PageId, slug?: string) => void;
}

export const ActivitiesPage: React.FC<ActivitiesPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        kicker="Proqram sahələri"
        title="Fəaliyyət istiqamətləri"
        description="Gənclərin bilik, bacarıq və ictimai fəallığını dəstəkləyən əsas istiqamətlərimizlə tanış olun."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {ACTIVITY_AREAS.map((area, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
                key={area.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pb-12 border-b border-[#064E3B]/10 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="h-full min-h-[240px] aspect-[4/3] rounded-lg overflow-hidden border border-[#064E3B]/10 bg-[#F7F5EE]">
                    <SafeImage
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 flex flex-col justify-center ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="font-serif text-sm font-semibold text-[#08745A] tabular-nums mb-2">
                    {area.number}. İstiqamət
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#064E3B] mb-4">
                    {area.title}
                  </h2>
                  <p className="text-base text-[#14241E]/85 leading-relaxed mb-5">
                    {area.fullDescription}
                  </p>
                  <ul className="space-y-2.5 mb-6">
                    {area.focusPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#14241E]/85">
                        <Check className="w-4 h-4 text-[#08745A] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('projects')}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors cursor-pointer"
                    >
                      <span>Əlaqəli nümunə layihələrə bax</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
