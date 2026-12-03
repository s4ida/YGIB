import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, MapPin, Users, CheckCircle2 } from 'lucide-react';
import { PageId } from '../types';
import { PROJECTS_DATA } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface ProjectsPageProps {
  selectedSlug?: string;
  onNavigate: (page: PageId, slug?: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  selectedSlug,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Hamısı');

  const categories = ['Hamısı', ...Array.from(new Set(PROJECTS_DATA.map((p) => p.category)))];
  const selectedProject = selectedSlug
    ? PROJECTS_DATA.find((p) => p.slug === selectedSlug)
    : undefined;

  if (selectedProject) {
    const relatedProjects = PROJECTS_DATA.filter((p) => p.slug !== selectedProject.slug).slice(0, 2);

    return (
      <div>
        <PageHeader
          kicker={selectedProject.category}
          title={selectedProject.title}
          description={selectedProject.summary}
          onNavigate={onNavigate}
          parentPage={{ id: 'projects', label: 'Layihələrimiz' }}
        />

        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] mb-8 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Bütün layihələrə qayıt</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8 space-y-8">
                <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#064E3B]/10 bg-[#F7F5EE]">
                  <SafeImage
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-semibold text-[#064E3B]">
                    Layihə haqqında
                  </h2>
                  {selectedProject.description.map((para, idx) => (
                    <p key={idx} className="text-base text-[#14241E]/85 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                <div className="pt-6 border-t border-[#064E3B]/10">
                  <h3 className="font-serif text-xl font-semibold text-[#064E3B] mb-4">
                    Əsas məqsədlər
                  </h3>
                  <ul className="space-y-3">
                    {selectedProject.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-3 text-sm sm:text-base text-[#14241E]/85">
                        <CheckCircle2 className="w-5 h-5 text-[#08745A] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="lg:col-span-4 space-y-6">
                <div className="bg-[#F7F5EE] rounded-lg p-6 border border-[#064E3B]/12 space-y-4">
                  <h3 className="font-serif text-lg font-semibold text-[#064E3B]">
                    Layihə məlumatları
                  </h3>
                  <dl className="space-y-3 text-sm divide-y divide-[#064E3B]/10">
                    <div className="pt-2 first:pt-0">
                      <dt className="text-xs text-[#14241E]/60">Status</dt>
                      <dd className="font-medium text-[#064E3B] mt-0.5">{selectedProject.statusLabel}</dd>
                    </div>
                    <div className="pt-3">
                      <dt className="text-xs text-[#14241E]/60 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#08745A]" />
                        <span>Müddət</span>
                      </dt>
                      <dd className="font-medium text-[#14241E] mt-0.5">{selectedProject.period}</dd>
                    </div>
                    <div className="pt-3">
                      <dt className="text-xs text-[#14241E]/60 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#08745A]" />
                        <span>Hədəf qrup</span>
                      </dt>
                      <dd className="font-medium text-[#14241E] mt-0.5">{selectedProject.targetGroup}</dd>
                    </div>
                    <div className="pt-3">
                      <dt className="text-xs text-[#14241E]/60 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#08745A]" />
                        <span>Məkan</span>
                      </dt>
                      <dd className="font-medium text-[#14241E] mt-0.5">{selectedProject.location}</dd>
                    </div>
                  </dl>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('volunteer')}
                      className="w-full py-3 px-4 rounded-md bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#08745A] transition-colors cursor-pointer"
                    >
                      Bu sahədə könüllü ol
                    </button>
                  </div>
                </div>

                {relatedProjects.length > 0 && (
                  <div className="bg-white rounded-lg p-6 border border-[#064E3B]/12">
                    <h3 className="font-serif text-lg font-semibold text-[#064E3B] mb-4">
                      Digər nümunə layihələr
                    </h3>
                    <div className="space-y-4">
                      {relatedProjects.map((rel) => (
                        <button
                          key={rel.slug}
                          type="button"
                          onClick={() => onNavigate('projects', rel.slug)}
                          className="w-full text-left group block pt-3 first:pt-0 border-t first:border-t-0 border-[#064E3B]/10 cursor-pointer"
                        >
                          <p className="text-xs text-[#08745A] font-medium">{rel.category}</p>
                          <p className="text-sm font-semibold text-[#064E3B] group-hover:text-[#08745A] mt-0.5">
                            {rel.title}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const filteredProjects =
    selectedCategory === 'Hamısı'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="Təşəbbüslər"
        title="Layihələrimiz"
        description="Gənclərin təhsili, yaradıcılığı, rəqəmsal inkişafı və sosial fəallığı üçün hazırlanmış nümunə layihələr."
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#064E3B]/10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#064E3B] text-white'
                    : 'bg-[#F7F5EE] text-[#14241E] hover:bg-[#064E3B]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.slug}
                className="bg-white rounded-lg border border-[#064E3B]/12 overflow-hidden flex flex-col justify-between hover:border-[#08745A]/50 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#F7F5EE] overflow-hidden">
                    <SafeImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#08745A] font-medium mb-2.5">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#14241E]/60">{project.period}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-semibold text-[#064E3B] leading-snug mb-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('projects', project.slug)}
                        className="text-left hover:text-[#08745A] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h2>
                    <p className="text-sm sm:text-base text-[#14241E]/80 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 sm:px-7 py-4 border-t border-[#064E3B]/10 bg-[#F7F5EE]/50 flex items-center justify-between">
                  <span className="text-xs text-[#14241E]/70">{project.statusLabel}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('projects', project.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors cursor-pointer"
                  >
                    <span>Ətraflı bax</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
