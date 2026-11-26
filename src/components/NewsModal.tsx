import React from 'react';
import { X, Calendar, Clock, User, Share2, Bookmark } from 'lucide-react';
import { NewsArticle } from '../types/hospital';

interface NewsModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export const NewsModal: React.FC<NewsModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100 relative max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white flex items-center justify-center transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Article Cover Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 flex-shrink-0">
          <img
            src={article.photo}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6">
            <span className="bg-blue-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-sm">
              {article.category}
            </span>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 sm:p-8 space-y-5 overflow-y-auto flex-1">
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pb-2 border-b border-slate-100">
            <span className="flex items-center gap-1.5 font-semibold text-slate-700">
              <User className="w-4 h-4 text-blue-600" />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              {article.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              {article.readTime}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
            {article.title}
          </h3>

          <p className="text-slate-600 font-medium text-sm sm:text-base leading-relaxed bg-blue-50/50 p-4 rounded-2xl border border-blue-100/60 italic">
            "{article.snippet}"
          </p>

          <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
            {article.content.map((paragraph, index) => (
              <p key={index} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-500">
            <strong className="text-slate-700">Disclaimer Medis:</strong> Artikel ini dipublikasikan untuk tujuan edukasi kesehatan umum. Untuk penegakan diagnosis dan terapi spesifik, konsultasikan selalu dengan dokter spesialis di Rumah Sakit Anaverse.
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-400">RS Anaverse Health Journal</span>
          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-xl transition"
          >
            Tutup Artikel
          </button>
        </div>

      </div>
    </div>
  );
};
