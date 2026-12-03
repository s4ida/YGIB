import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Search, Clock, User } from 'lucide-react';
import { PageId } from '../types';
import { BLOG_DATA } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface BlogPageProps {
  selectedSlug?: string;
  onNavigate: (page: PageId, slug?: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({
  selectedSlug,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Hamısı');

  const categories = ['Hamısı', ...Array.from(new Set(BLOG_DATA.map((b) => b.category)))];
  const selectedPost = selectedSlug
    ? BLOG_DATA.find((b) => b.slug === selectedSlug)
    : undefined;

  if (selectedPost) {
    const relatedPosts = BLOG_DATA.filter((b) => b.slug !== selectedPost.slug);

    return (
      <div>
        <PageHeader
          kicker={selectedPost.category}
          title={selectedPost.title}
          description={selectedPost.summary}
          onNavigate={onNavigate}
          parentPage={{ id: 'blog', label: 'Bloq' }}
        />

        <article className="py-14 lg:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] mb-8 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Bütün bloq yazılarına qayıt</span>
            </button>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#14241E]/70 pb-6 mb-6 border-b border-[#064E3B]/10">
              <span className="flex items-center gap-1.5 font-medium text-[#064E3B]">
                <User className="w-3.5 h-3.5 text-[#08745A]" />
                {selectedPost.authorName} ({selectedPost.authorRole})
              </span>
              <span aria-hidden="true">·</span>
              <span>{selectedPost.date}</span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#08745A]" />
                {selectedPost.readTime}
              </span>
            </div>

            <div className="aspect-[16/9] rounded-lg overflow-hidden border border-[#064E3B]/10 bg-[#F7F5EE] mb-8">
              <SafeImage
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-5 max-w-prose">
              {selectedPost.content.map((para, idx) => (
                <p
                  key={idx}
                  className={`text-base sm:text-[1.0625rem] text-[#14241E]/85 leading-[1.8] ${
                    idx === 0
                      ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#064E3B] first-letter:mr-2 first-letter:float-left first-letter:leading-none'
                      : ''
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-16 pt-10 border-t border-[#064E3B]/12">
              <h2 className="font-serif text-2xl font-semibold text-[#064E3B] mb-6">
                Digər bloq məqalələri
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((post) => (
                  <button
                    key={post.slug}
                    type="button"
                    onClick={() => onNavigate('blog', post.slug)}
                    className="text-left bg-[#F7F5EE] rounded-lg p-5 border border-[#064E3B]/10 hover:border-[#08745A]/45 transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-[#08745A] font-medium mb-1.5">
                      {post.category} · {post.date} · {post.readTime}
                    </p>
                    <p className="font-serif text-lg font-semibold text-[#064E3B] leading-snug">
                      {post.title}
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

  const filteredPosts = BLOG_DATA.filter((post) => {
    const matchesCategory =
      selectedCategory === 'Hamısı' || post.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <PageHeader
        kicker="Məqalələr və təhlillər"
        title="Bloq"
        description="Gənclərin təhsili, yaradıcılıq, komanda işi və könüllülük mədəniyyəti haqqında nümunə bloq yazıları."
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                placeholder="Bloqda axtar..."
                aria-label="Bloqda axtar"
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-md border border-[#064E3B]/20 bg-white text-[#14241E] placeholder:text-[#14241E]/45 focus:outline-none focus:border-[#08745A]"
              />
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="bg-[#F7F5EE] rounded-lg p-10 text-center border border-[#064E3B]/10">
              <p className="font-serif text-lg font-semibold text-[#064E3B] mb-2">
                Axtarışa uyğun bloq yazısı tapılmadı
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Hamısı');
                }}
                className="mt-2 px-4 py-2 rounded-md bg-[#064E3B] text-white text-xs font-semibold cursor-pointer"
              >
                Filtrləri sıfırla
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white rounded-lg border border-[#064E3B]/12 overflow-hidden flex flex-col justify-between hover:border-[#08745A]/50 transition-colors"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#F7F5EE] overflow-hidden">
                      <SafeImage
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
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
                      <h2 className="font-serif text-xl font-semibold text-[#064E3B] leading-snug mb-3">
                        <button
                          type="button"
                          onClick={() => onNavigate('blog', post.slug)}
                          className="text-left hover:text-[#08745A] transition-colors cursor-pointer"
                        >
                          {post.title}
                        </button>
                      </h2>
                      <p className="text-sm text-[#14241E]/80 leading-relaxed">
                        {post.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-[#064E3B]/10 flex items-center justify-between">
                    <span className="text-xs text-[#14241E]/65 truncate max-w-[18ch]">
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
          )}
        </div>
      </section>
    </div>
  );
};
