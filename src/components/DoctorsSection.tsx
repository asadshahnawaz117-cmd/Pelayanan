import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star, Calendar, Sparkles } from 'lucide-react';
import { DOCTORS_DATA } from '../data/hospitalData';
import { Doctor } from '../types/hospital';

interface DoctorsSectionProps {
  onSelectDoctor: (doctor: Doctor) => void;
  onBookDoctor: (doctor: Doctor) => void;
  onViewAllDoctors: () => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({
  onSelectDoctor,
  onBookDoctor,
  onViewAllDoctors,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // We display cards and support carousel shift on smaller screens or next/prev
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? DOCTORS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === DOCTORS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="dokter" className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Decorative background light circle */}
      <div className="absolute right-0 top-1/2 -mr-32 -translate-y-1/2 w-80 h-80 bg-blue-50 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Heading, Subtitle & Action */}
          <div className="lg:col-span-4 space-y-5 text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs sm:text-sm font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Dokter Kami</span>
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Dokter Spesialis<br />
              Berpengalaman
            </h2>

            {/* Description */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Tim dokter kami siap memberikan perawatan terbaik untuk Anda dan keluarga.
            </p>

            {/* Solid Blue Button as in screenshot */}
            <div className="pt-2">
              <button
                onClick={onViewAllDoctors}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl shadow-md shadow-blue-600/25 hover:shadow-lg hover:shadow-blue-600/35 transition-all duration-200 flex items-center gap-2 group cursor-pointer active:scale-95"
              >
                <span>Lihat Semua Dokter</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Carousel navigation buttons */}
            <div className="flex items-center gap-3 pt-4">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center shadow-xs transition cursor-pointer active:scale-95"
                aria-label="Previous Doctor"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center shadow-xs transition cursor-pointer active:scale-95"
                aria-label="Next Doctor"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="text-xs text-slate-400 ml-2">
                Geser untuk melihat jadwal dokter
              </span>
            </div>
          </div>

          {/* Right Column: 4 Doctor Cards as in screenshot */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {DOCTORS_DATA.slice(0, 4).map((doctor) => (
                <div
                  key={doctor.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1.5"
                  onClick={() => onSelectDoctor(doctor)}
                >
                  {/* Doctor Portrait Image */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100">
                    <img
                      src={doctor.photo}
                      alt={doctor.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Subtle gradient overlay at bottom of photo */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                    {/* Available Today Badge */}
                    {doctor.availableToday && (
                      <div className="absolute top-2.5 right-2.5 bg-emerald-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        Praktek Hari Ini
                      </div>
                    )}
                  </div>

                  {/* Doctor Info */}
                  <div className="p-3.5 text-center flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm group-hover:text-blue-600 transition-colors line-clamp-1">
                        {doctor.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                        {doctor.specialty}
                      </p>
                    </div>

                    {/* Rating as in screenshot */}
                    <div className="mt-3 pt-2 border-t border-slate-50 flex items-center justify-center gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-bold text-slate-700">
                        {doctor.rating.toFixed(1)}
                      </span>
                    </div>

                    {/* Direct quick booking trigger button on hover */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookDoctor(doctor);
                      }}
                      className="mt-2.5 w-full bg-blue-50 group-hover:bg-blue-600 text-blue-700 group-hover:text-white text-xs font-semibold py-1.5 px-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      <Calendar className="w-3 h-3" />
                      <span>Buat Janji</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
