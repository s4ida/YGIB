import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PageId } from '../types';

interface PageHeaderProps {
  title: string;
  description: string;
  kicker?: string;
  onNavigate: (page: PageId) => void;
  parentPage?: { id: PageId; label: string };
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  kicker,
  onNavigate,
  parentPage,
}) => {
  return (
    <section className="bg-[#064E3B] text-white border-b border-[#E7B83F]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <nav aria-label="Səhifə yolu" className="flex items-center gap-2 text-xs text-white/75 mb-5">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#E7B83F] transition-colors cursor-pointer"
          >
            Ana səhifə
          </button>
          {parentPage && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-white/45" />
              <button
                type="button"
                onClick={() => onNavigate(parentPage.id)}
                className="hover:text-[#E7B83F] transition-colors cursor-pointer"
              >
                {parentPage.label}
              </button>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 text-white/45" />
          <span className="text-[#E7B83F] font-medium truncate max-w-[26ch]">{title}</span>
        </nav>

        {kicker && (
          <p className="text-xs font-semibold tracking-wider text-[#E7B83F] mb-2">
            {kicker}
          </p>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-white max-w-3xl leading-[1.15]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
};
