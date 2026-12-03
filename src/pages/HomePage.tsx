import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  MapPin,
  Clock,
  ChevronRight,
  X,
} from 'lucide-react';
import { PageId } from '../types';
import {
  ABOUT_DATA,
  ACTIVITY_AREAS,
  BLOG_DATA,
  EVENTS_DATA,
  GALLERY_DATA,
  NEWS_DATA,
  PROJECTS_DATA,
  SITE_INFO,
} from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId, slug?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<number | null>(null);

  const featuredProjects = PROJECTS_DATA.slice(0, 3);
  const latestNews = NEWS_DATA.slice(0, 4);
  const leadNews = latestNews[0];
  const secondaryNews = latestNews.slice(1);
  const latestBlogs = BLOG_DATA.slice(0, 3);
  const upcomingEvents = EVENTS_DATA.filter((e) => e.registrationOpen).slice(0, 3);
  const galleryPreview = GALLERY_DATA.slice(0, 6);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#064E3B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_INFO.heroImage}
            alt="Yaradıcı Gənclər İctimai Birliyinin gənclər forumu"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#064E3B]/92 via-[#064E3B]/80 to-[#064E3B]/45"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E7B83F] mb-4 tracking-wide">
              {SITE_INFO.organizationName}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-white leading-[1.12]">
              {SITE_INFO.heroHeadline}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              {SITE_INFO.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('volunteer')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#E7B83F] text-[#064E3B] font-semibold text-sm hover:bg-[#f0c552] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Könüllü ol</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-white/40 bg-white/10 backdrop-blur-xs text-white font-medium text-sm hover:bg-white/20 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Layihələrimiz</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Operational & Sample Content Ribbon */}
      <div className="bg-[#F7F5EE] border-b border-[#064E3B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#064E3B]/85">
          <p className="font-medium">
            Fəaliyyət istiqamətləri · Təhsil, Yaradıcılıq, Texnologiya və Könüllülük
          </p>
          <p className="text-[#14241E]/70">
            Nümunə məlumat strukturu — bütün mətnlər və şəkillər asanlıqla əvəz edilə bilər
          </p>
        </div>
      </div>

      {/* 2. ABOUT SECTION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#08745A] uppercase mb-3">
                  {ABOUT_DATA.sectionKicker}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#064E3B] leading-tight">
                  {ABOUT_DATA.sectionTitle}
                </h2>
                <p className="mt-5 text-base text-[#14241E]/85 leading-relaxed">
                  {ABOUT_DATA.leadParagraph}
                </p>
                <p className="mt-4 text-base text-[#14241E]/80 leading-relaxed">
                  {ABOUT_DATA.secondaryParagraph}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#064E3B]/10">
                  <div>
                    <h3 className="text-sm font-semibold text-[#064E3B] mb-1.5">
                      {ABOUT_DATA.mission.title}
                    </h3>
                    <p className="text-sm text-[#14241E]/75 leading-relaxed">
                      {ABOUT_DATA.mission.text}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#064E3B] mb-1.5">
                      {ABOUT_DATA.vision.title}
                    </h3>
                    <p className="text-sm text-[#14241E]/75 leading-relaxed">
                      {ABOUT_DATA.vision.text}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors cursor-pointer"
                >
                  <span>Təşkilat haqqında ətraflı</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-lg overflow-hidden border border-[#064E3B]/10">
                <SafeImage
                  src={ABOUT_DATA.image}
                  alt="Gənclər konfransı və təlim seminarı"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Sample Structural Overview Strip */}
          <div className="mt-12 pt-10 border-t border-[#064E3B]/10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {ABOUT_DATA.sampleMetrics.map((metric) => (
                <div key={metric.label} className="bg-[#F7F5EE] rounded-lg p-5 border border-[#064E3B]/10">
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#064E3B] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#14241E]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs text-[#14241E]/60">
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACTIVITY AREAS */}
      <section className="py-16 lg:py-24 bg-[#F7F5EE] border-y border-[#064E3B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#08745A] uppercase mb-2">
                Fəaliyyət istiqamətləri
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#064E3B]">
                Gənclərin inkişafı üçün əsas proqram sahələri
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('activities')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors shrink-0 cursor-pointer"
            >
              <span>Bütün istiqamətlər</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACTIVITY_AREAS.map((area) => (
              <div
                key={area.id}
                className="bg-white rounded-lg p-6 border border-[#064E3B]/10 flex flex-col justify-between hover:border-[#08745A]/40 transition-colors"
              >
                <div>
                  <p className="font-serif text-sm font-semibold text-[#08745A] tabular-nums mb-3">
                    {area.number}.
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#064E3B] mb-3">
                    {area.title}
                  </h3>
                  <p className="text-sm text-[#14241E]/80 leading-relaxed">
                    {area.shortDescription}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#064E3B]/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('activities')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors cursor-pointer"
                  >
                    <span>Ətraflı bax</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#08745A] uppercase mb-2">
                Layihələrimiz
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#064E3B]">
                Seçilmiş təşəbbüslər və proqramlar
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors shrink-0 cursor-pointer"
            >
              <span>Bütün layihələr</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                className="group bg-white rounded-lg border border-[#064E3B]/12 overflow-hidden flex flex-col justify-between hover:border-[#08745A]/50 transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#F7F5EE]">
                    <SafeImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#08745A] font-medium mb-2.5">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#14241E]/60">{project.period}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#064E3B] leading-snug mb-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('projects', project.slug)}
                        className="text-left hover:text-[#08745A] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="text-sm text-[#14241E]/80 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#064E3B]/10 mt-auto">
                  <span className="text-xs text-[#14241E]/60">{project.statusLabel}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('projects', project.slug)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors cursor-pointer"
                  >
                    <span>Ətraflı</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LATEST NEWS (4 articles: Lead + 3 secondary) */}
      <section className="py-16 lg:py-24 bg-[#F7F5EE] border-y border-[#064E3B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#08745A] uppercase mb-2">
                Xəbərlər
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#064E3B]">
                Son elanlar və təşkilat xəbərləri
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors shrink-0 cursor-pointer"
            >
              <span>Bütün xəbərlər</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Lead News Story */}
            {leadNews && (
              <article className="lg:col-span-6 bg-white rounded-lg border border-[#064E3B]/12 overflow-hidden flex flex-col">
                <div className="aspect-[16/10] bg-[#F7F5EE] overflow-hidden">
                  <SafeImage
                    src={leadNews.image}
                    alt={leadNews.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#08745A] font-medium mb-3">
                      <span>{leadNews.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#14241E]/60">{leadNews.date}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#064E3B] leading-snug mb-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('news', leadNews.slug)}
                        className="text-left hover:text-[#08745A] transition-colors cursor-pointer"
                      >
                        {leadNews.title}
                      </button>
                    </h3>
                    <p className="text-sm sm:text-base text-[#14241E]/80 leading-relaxed">
                      {leadNews.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#064E3B]/10">
                    <button
                      type="button"
                      onClick={() => onNavigate('news', leadNews.slug)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors cursor-pointer"
                    >
                      <span>Daha ətraflı oxu</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* 3 Secondary News Items */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              {secondaryNews.map((item) => (
                <article
                  key={item.slug}
                  className="bg-white rounded-lg border border-[#064E3B]/12 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:border-[#08745A]/45 transition-colors"
                >
                  <div className="sm:w-44 aspect-[4/3] sm:aspect-auto sm:h-32 rounded-md overflow-hidden shrink-0 bg-[#F7F5EE]">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#08745A] font-medium mb-1.5">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#14241E]/60">{item.date}</span>
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-[#064E3B] leading-snug mb-2">
                        <button
                          type="button"
                          onClick={() => onNavigate('news', item.slug)}
                          className="text-left hover:text-[#08745A] transition-colors cursor-pointer"
                        >
                          {item.title}
                        </button>
                      </h3>
                      <p className="text-xs sm:text-sm text-[#14241E]/75 line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('news', item.slug)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors cursor-pointer"
                      >
                        <span>Oxu</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. BLOG ARTICLES (3 articles) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#08745A] uppercase mb-2">
                Bloq
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#064E3B]">
                Fikirlər, təhlillər və gənclik qeydləri
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors shrink-0 cursor-pointer"
            >
              <span>Bütün bloq yazıları</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestBlogs.map((post) => (
              <article
                key={post.slug}
                className="group bg-white rounded-lg border border-[#064E3B]/12 overflow-hidden flex flex-col justify-between hover:border-[#08745A]/50 transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#F7F5EE]">
                    <SafeImage
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#14241E]/65 mb-2.5">
                      <span className="text-[#08745A] font-medium">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#064E3B] leading-snug mb-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('blog', post.slug)}
                        className="text-left hover:text-[#08745A] transition-colors cursor-pointer"
                      >
                        {post.title}
                      </button>
                    </h3>
                    <p className="text-sm text-[#14241E]/80 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#064E3B]/10 flex items-center justify-between">
                  <span className="text-xs text-[#14241E]/65 truncate max-w-[20ch]">
                    {post.authorName}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('blog', post.slug)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>Məqaləni oxu</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. UPCOMING EVENTS */}
      <section className="py-16 lg:py-24 bg-[#F7F5EE] border-y border-[#064E3B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#08745A] uppercase mb-2">
                Tədbirlər
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#064E3B]">
                Qarşıdakı seminar və vorkşoplar
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors shrink-0 cursor-pointer"
            >
              <span>Tədbirlər təqvimi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((ev) => (
              <article
                key={ev.slug}
                className="bg-white rounded-lg border border-[#064E3B]/12 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#F7F5EE] overflow-hidden">
                    <SafeImage
                      src={ev.image}
                      alt={ev.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#08745A] font-medium mb-2">
                      <span>{ev.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#14241E]/65">{ev.format}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#064E3B] leading-snug mb-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('events', ev.slug)}
                        className="text-left hover:text-[#08745A] transition-colors cursor-pointer"
                      >
                        {ev.title}
                      </button>
                    </h3>
                    <p className="text-sm text-[#14241E]/80 leading-relaxed mb-4">
                      {ev.summary}
                    </p>
                    <div className="space-y-1.5 text-xs text-[#14241E]/75">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#08745A] shrink-0" />
                        <span>{ev.date}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#08745A] shrink-0" />
                        <span className="tabular-nums">{ev.time}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#08745A] shrink-0" />
                        <span>{ev.location}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#064E3B]/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('events', ev.slug)}
                    className="w-full py-2.5 px-4 rounded-md bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#08745A] transition-colors cursor-pointer"
                  >
                    Tədbir haqqında və qeydiyyat
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PHOTO GALLERY */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#08745A] uppercase mb-2">
                Qalereya
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#064E3B]">
                Təlim, forum və könüllülük anları
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors shrink-0 cursor-pointer"
            >
              <span>Tam qalereyaya bax</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryPreview.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedGalleryImage(idx)}
                className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-[#064E3B]/10 bg-[#F7F5EE] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#064E3B]/90 via-[#064E3B]/45 to-transparent p-4 pt-10">
                  <p className="text-xs text-[#E7B83F] font-medium">
                    {item.category} · {item.date}
                  </p>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. VOLUNTEER CTA */}
      <section className="py-16 lg:py-20 bg-[#08745A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#064E3B] rounded-xl p-8 sm:p-12 lg:p-14 border border-[#E7B83F]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#E7B83F] uppercase mb-3">
                Könüllülük Proqramı
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-tight">
                Komandamıza qoşulun və gənclər üçün yeni imkanlar yaradın
              </h2>
              <p className="mt-4 text-base text-white/85 leading-relaxed">
                Tədbirlərin təşkilində, yaradıcı emalatxanalarda, media kommunikasiyası və sosial layihələrdə könüllü kimi iştirak edərək təcrübə qazanın.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('volunteer')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#E7B83F] text-[#064E3B] font-semibold text-sm hover:bg-[#f0c552] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Könüllü ol</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-white/35 text-white font-medium text-sm hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Bizimlə əlaqə</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery Preview */}
      {selectedGalleryImage !== null && galleryPreview[selectedGalleryImage] && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={galleryPreview[selectedGalleryImage].title}
          onClick={() => setSelectedGalleryImage(null)}
        >
          <div
            className="bg-white rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#064E3B]/10">
              <div>
                <p className="text-xs text-[#08745A] font-medium">
                  {galleryPreview[selectedGalleryImage].category} · {galleryPreview[selectedGalleryImage].date}
                </p>
                <h3 className="font-serif text-lg font-semibold text-[#064E3B]">
                  {galleryPreview[selectedGalleryImage].title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGalleryImage(null)}
                className="p-2 rounded-md text-[#14241E]/70 hover:bg-[#F7F5EE] hover:text-[#064E3B] cursor-pointer"
                aria-label="Bağla"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[16/10] bg-[#14241E]">
              <SafeImage
                src={galleryPreview[selectedGalleryImage].image}
                alt={galleryPreview[selectedGalleryImage].title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="px-5 py-4 bg-[#F7F5EE] text-sm text-[#14241E]/85">
              {galleryPreview[selectedGalleryImage].caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
