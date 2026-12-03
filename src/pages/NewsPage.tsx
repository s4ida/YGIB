import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Search, MapPin, Calendar } from 'lucide-react';
import { PageId } from '../types';
import { NEWS_DATA } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface NewsPageProps {
  selectedSlug?: string;
  onNavigate: (page: PageId, slug?: string) => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({
  selectedSlug,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Hamısı');

  const categories = ['Hamısı', ...Array.from(new Set(NEWS_DATA.map((n) => n.category)))];
  const selectedArticle = selectedSlug
    ? NEWS_DATA.find((n) => n.slug === selectedSlug)
    : undefined;

  if (selectedArticle) {
    const otherNews = NEWS_DATA.filter((n) => n.slug !== selectedArticle.slug).slice(0, 3);

    return (
      <div>
        <PageHeader
          kicker={selectedArticle.category}
          title={selectedArticle.title}
          description={selectedArticle.summary}
          onNavigate={onNavigate}
          parentPage={{ id: 'news', label: 'Xəbərlər' }}
        />

        <article className="py-14 lg:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] mb-8 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Bütün xəbərlərə qayıt</span>
            </button>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#14241E]/70 pb-6 mb-6 border-b border-[#064E3B]/10">
              <span className="flex items-center gap-1.5 text-[#08745A] font-semibold">
                <Calendar className="w-3.5 h-3.5" />
                {selectedArticle.date}
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#08745A]" />
                {selectedArticle.location}
              </span>
              <span aria-hidden="true">·</span>
              <span>Nümunə xəbər məqaləsi</span>
            </div>

            <div className="aspect-[16/9] rounded-lg overflow-hidden border border-[#064E3B]/10 bg-[#F7F5EE] mb-8">
              <SafeImage
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-5 max-w-prose">
              {selectedArticle.content.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-base sm:text-[1.0625rem] text-[#14241E]/85 leading-[1.75] ${
                    index === 0
                      ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#064E3B] first-letter:mr-2 first-letter:float-left first-letter:leading-none'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Other News */}
            <div className="mt-16 pt-10 border-t border-[#064E3B]/12">
              <h2 className="font-serif text-2xl font-semibold text-[#064E3B] mb-6">
                Digər xəbərlər
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {otherNews.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onNavigate('news', item.slug)}
                    className="text-left bg-[#F7F5EE] rounded-lg p-5 border border-[#064E3B]/10 hover:border-[#08745A]/45 transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-[#08745A] font-medium mb-1.5">
                      {item.category} · {item.date}
                    </p>
                    <p className="font-serif text-base font-semibold text-[#064E3B] leading-snug">
                      {item.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  const filteredNews = NEWS_DATA.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Hamısı' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <PageHeader
        kicker="Mətbuat və elanlar"
        title="Xəbərlər"
        description="Təşkilatın tədbirləri, təlim proqramları və gənclər təşəbbüsləri haqqında nümunə xəbərlər."
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Category Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#064E3B]/10">
            <div className="flex flex-wrap items-center gap-2">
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

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#14241E]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Xəbərlərdə axtar..."
                aria-label="Xəbərlərdə axtar"
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-md border border-[#064E3B]/20 bg-white text-[#14241E] placeholder:text-[#14241E]/45 focus:outline-none focus:border-[#08745A]"
              />
            </div>
          </div>

          {filteredNews.length === 0 ? (
            <div className="bg-[#F7F5EE] rounded-lg p-10 text-center border border-[#064E3B]/10">
              <p className="font-serif text-lg font-semibold text-[#064E3B] mb-2">
                Axtarışınıza uyğun xəbər tapılmadı
              </p>
              <p className="text-sm text-[#14241E]/75 mb-4">
                Axtarış sözünü dəyişin və ya bütün kateqoriyaları seçin.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Hamısı');
                }}
                className="px-4 py-2 rounded-md bg-[#064E3B] text-white text-xs font-semibold cursor-pointer"
              >
                Filtrləri sıfırla
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredNews.map((item) => (
                <article
                  key={item.slug}
                  className="bg-white rounded-lg border border-[#064E3B]/12 overflow-hidden flex flex-col justify-between hover:border-[#08745A]/50 transition-colors"
                >
                  <div>
                    <div className="aspect-[16/10] bg-[#F7F5EE] overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-[#08745A] font-medium mb-2.5">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#14241E]/60">{item.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#14241E]/60">{item.location}</span>
                      </div>
                      <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#064E3B] leading-snug mb-3">
                        <button
                          type="button"
                          onClick={() => onNavigate('news', item.slug)}
                          className="text-left hover:text-[#08745A] transition-colors cursor-pointer"
                        >
                          {item.title}
                        </button>
                      </h2>
                      <p className="text-sm sm:text-base text-[#14241E]/80 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-[#064E3B]/10">
                    <button
                      type="button"
                      onClick={() => onNavigate('news', item.slug)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] transition-colors cursor-pointer"
                    >
                      <span>Daha ətraflı oxu</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
