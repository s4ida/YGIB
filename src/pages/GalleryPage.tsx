import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PageId } from '../types';
import { GALLERY_DATA } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('Hamısı');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['Hamısı', ...Array.from(new Set(GALLERY_DATA.map((g) => g.category)))];
  const filteredPhotos =
    selectedCategory === 'Hamısı'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((g) => g.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const currentPhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : undefined;

  return (
    <div>
      <PageHeader
        kicker="Foto arxiv"
        title="Qalereya"
        description="Seminarlar, təlimlər, innovasiya görüşləri və könüllülük aksiyalarından nümunə fotoşəkillər."
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#064E3B]/10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((item, idx) => (
              <figure
                key={item.id}
                className="bg-white rounded-lg border border-[#064E3B]/12 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="aspect-[4/3] bg-[#F7F5EE] overflow-hidden block w-full cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#064E3B]"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </button>
                <figcaption className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#08745A] font-medium mb-1">
                      {item.category} · {item.date}
                    </p>
                    <h2 className="font-serif text-lg font-semibold text-[#064E3B] mb-1.5">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#14241E]/75 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {currentPhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-white rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#064E3B]/10">
              <div>
                <p className="text-xs text-[#08745A] font-medium">
                  {currentPhoto.category} · {currentPhoto.date}
                </p>
                <h3 className="font-serif text-lg font-semibold text-[#064E3B]">
                  {currentPhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-md text-[#14241E]/70 hover:bg-[#F7F5EE] hover:text-[#064E3B] cursor-pointer"
                aria-label="Bağla"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-[#14241E]">
              <SafeImage
                src={currentPhoto.image}
                alt={currentPhoto.title}
                className="w-full h-full object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                      )
                    }
                    aria-label="Əvvəlki foto"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#064E3B] flex items-center justify-center hover:bg-white shadow cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    aria-label="Növbəti foto"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#064E3B] flex items-center justify-center hover:bg-white shadow cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-[#F7F5EE] flex items-center justify-between gap-4 text-sm text-[#14241E]/85">
              <span>{currentPhoto.caption}</span>
              <span className="text-xs font-medium text-[#064E3B] tabular-nums shrink-0">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
