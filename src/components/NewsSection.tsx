import React from 'react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { NEWS_DATA } from '../data/hospitalData';
import { NewsArticle } from '../types/hospital';

interface NewsSectionProps {
  onSelectArticle: (article: NewsArticle) => void;
  onExploreAll: () => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  onSelectArticle,
  onExploreAll,
}) => {
  return (
    <section id="berita" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Berita & Tips Kesehatan
            </h2>
            <p className="text-slate-500 text-sm mt-1 hidden sm:block">
              Informasi medis terpercaya dan edukasi gaya hidup sehat dari dokter spesialis kami.
            </p>
          </div>

          <button
            onClick={onExploreAll}
            className="group flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-semibold transition cursor-pointer"
          >
            <span>Lihat Semua Berita</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4 Article Cards Grid as in screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {NEWS_DATA.map((article) => (
            <div
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1.5"
            >
              {/* Thumbnail with floating category badge */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={article.photo}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Category Badge on bottom-left of photo as in screenshot */}
                <div className="absolute bottom-2.5 left-2.5">
                  <span className="bg-white/95 backdrop-blur-md text-blue-700 text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs border border-white/60">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                    {article.snippet}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span className="text-[11px]">{article.readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
