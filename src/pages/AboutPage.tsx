import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageId } from '../types';
import { ABOUT_DATA, SITE_INFO } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        kicker="Təşkilat haqqında"
        title="Haqqımızda"
        description="Yaradıcı Gənclər İctimai Birliyinin məqsədi, missiyası, dəyərləri və gənclərlə iş prinsipləri."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#064E3B] leading-tight">
                {ABOUT_DATA.sectionTitle}
              </h2>
              <p className="text-base text-[#14241E]/85 leading-relaxed">
                {ABOUT_DATA.leadParagraph}
              </p>
              <p className="text-base text-[#14241E]/80 leading-relaxed">
                {ABOUT_DATA.secondaryParagraph}
              </p>
              <div className="p-4 rounded-lg bg-[#F7F5EE] border border-[#064E3B]/12 text-xs text-[#14241E]/75 leading-relaxed">
                {SITE_INFO.sampleContentNotice}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-lg overflow-hidden border border-[#064E3B]/10">
                <SafeImage
                  src={ABOUT_DATA.image}
                  alt="Gənclər forumu və ictimai görüş"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#064E3B] text-white rounded-lg p-8">
              <p className="text-xs font-semibold tracking-wider text-[#E7B83F] uppercase mb-2">
                Əsas Məqsədimiz
              </p>
              <h3 className="font-serif text-2xl font-semibold mb-3">
                {ABOUT_DATA.mission.title}
              </h3>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                {ABOUT_DATA.mission.text}
              </p>
            </div>

            <div className="bg-[#F7F5EE] text-[#14241E] rounded-lg p-8 border border-[#064E3B]/12">
              <p className="text-xs font-semibold tracking-wider text-[#08745A] uppercase mb-2">
                Gələcəyə Baxışımız
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#064E3B] mb-3">
                {ABOUT_DATA.vision.title}
              </h3>
              <p className="text-sm sm:text-base text-[#14241E]/80 leading-relaxed">
                {ABOUT_DATA.vision.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-20 bg-[#F7F5EE] border-y border-[#064E3B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#08745A] uppercase mb-2">
              Prinsiplərimiz
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#064E3B]">
              Fəaliyyətimizi istiqamətləndirən əsas dəyərlər
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ABOUT_DATA.values.map((val) => (
              <div
                key={val.title}
                className="bg-white rounded-lg p-6 border border-[#064E3B]/10 flex items-start gap-4"
              >
                <CheckCircle2 className="w-5 h-5 text-[#08745A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#064E3B] mb-1.5">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#14241E]/80 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('activities')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#08745A] transition-colors cursor-pointer"
            >
              <span>Fəaliyyət istiqamətlərimiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('volunteer')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#064E3B]/25 bg-white text-[#064E3B] text-sm font-semibold hover:bg-[#F7F5EE] transition-colors cursor-pointer"
            >
              <span>Könüllü ol</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
