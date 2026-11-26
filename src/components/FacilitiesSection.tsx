import React, { useState } from 'react';
import { Eye, CheckCircle2, X } from 'lucide-react';
import { FACILITIES_DATA } from '../data/hospitalData';
import { Facility } from '../types/hospital';

export const FacilitiesSection: React.FC = () => {
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  return (
    <section id="fasilitas" className="py-16 md:py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-10 text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Fasilitas Modern untuk Perawatan Terbaik
          </h2>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl">
            Lingkungan nyaman dan peralatan canggih untuk mendukung kesembuhan pasien.
          </p>
        </div>

        {/* 5 Facility Cards Grid matching screenshot */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {FACILITIES_DATA.map((facility) => (
            <div
              key={facility.id}
              onClick={() => setSelectedFacility(facility)}
              className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-800/60 shadow-lg cursor-pointer transform hover:-translate-y-1 hover:border-blue-500/50 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-800">
                <img
                  src={facility.photo}
                  alt={facility.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Gradient shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-85 group-hover:opacity-75 transition-opacity" />
              </div>

              {/* Facility Name Label badge at the bottom of the card */}
              <div className="absolute inset-x-2 bottom-2.5">
                <div className="bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-xl py-2 px-3 text-center group-hover:bg-blue-600 group-hover:border-blue-500 transition-colors duration-200">
                  <span className="text-xs sm:text-sm font-bold text-white tracking-wide">
                    {facility.name}
                  </span>
                </div>
              </div>

              {/* Hover Quick View Icon */}
              <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-slate-900/70 text-slate-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Facility Detail Modal */}
      {selectedFacility && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative">
            <button
              onClick={() => setSelectedFacility(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 flex items-center justify-center transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
              <img
                src={selectedFacility.photo}
                alt={selectedFacility.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
              <div className="absolute bottom-4 left-6">
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                  Fasilitas Unggulan
                </span>
                <h3 className="text-2xl font-bold text-white">{selectedFacility.name}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-slate-300 text-sm leading-relaxed">
                {selectedFacility.desc}
              </p>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Spesifikasi & Kapasitas:
                </h4>
                <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/60 mb-3 text-xs text-blue-300 font-semibold">
                  Kapasitas: {selectedFacility.capacity}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedFacility.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => setSelectedFacility(null)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
