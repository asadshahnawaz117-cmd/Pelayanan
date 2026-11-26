import React from 'react';
import { Heart, ArrowRight, Calendar, Users, HeartHandshake, Bed, Star, Plus } from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onExploreServices,
}) => {
  return (
    <section id="beranda" className="relative pt-6 pb-20 md:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/70 via-sky-50/30 to-white">
      {/* Decorative background radial glows */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 -ml-40 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/70 border border-blue-200/80 text-blue-700 text-xs sm:text-sm font-semibold tracking-wide">
              <Heart className="w-4 h-4 text-blue-600 fill-blue-600/30" />
              <span>Kesehatan Anda, Prioritas Kami</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-slate-900 leading-[1.14] tracking-tight">
              Pelayanan Terbaik<br />
              untuk <span className="text-blue-600">Kesehatan</span><br />
              Anda dan Keluarga
            </h1>

            {/* Subtitle */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-lg">
              Kami hadir dengan layanan medis berkualitas, dokter berpengalaman, dan fasilitas modern untuk memberikan perawatan terbaik.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreServices}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 transition-all duration-200 flex items-center gap-2 group cursor-pointer active:scale-95"
              >
                <span>Lihat Layanan</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenBooking}
                className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 font-semibold px-6 py-3.5 rounded-xl shadow-sm hover:border-slate-300 transition-all duration-200 flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>Buat Janji Temu</span>
              </button>
            </div>
          </div>

          {/* Right Column - Hero Graphic with Watermark */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Decorative background shape */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600 to-sky-400 rounded-3xl opacity-15 blur-xl -z-10" />

              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 bg-slate-100 aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=85"
                  alt="Dokter Rumah Sakit Anaverse merawat pasien anak dengan penuh kasih sayang"
                  className="w-full h-full object-cover object-center"
                />

                {/* Subtle vignette / gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent pointer-events-none" />

                {/* Top Right Hospital Logo Watermark as shown in screenshot */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl shadow-md border border-white/70 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center text-white">
                    <Plus className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider leading-none">RUMAH SAKIT</span>
                    <span className="text-xs font-black text-blue-700 tracking-tight leading-none">ANAVERSE</span>
                  </div>
                </div>

                {/* Floating Patient Care Pill on the image */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-slate-100/80 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">Standar Medis Internasional</div>
                    <div className="text-[10px] text-slate-500">Perawatan Ramah Pasien & Anak</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Floating Stats Bar - Overlapping bottom as in screenshot */}
        <div className="mt-12 sm:mt-16 bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100 p-4 sm:p-6 lg:p-7">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            
            {/* Stat 1 */}
            <div className="flex items-center gap-4 sm:px-4 pt-3 md:pt-0">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-100">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">15+</div>
                <div className="text-xs sm:text-sm font-medium text-slate-500">Dokter Spesialis</div>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-4 sm:px-4 pt-3 md:pt-0">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-100">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">25.000+</div>
                <div className="text-xs sm:text-sm font-medium text-slate-500">Pasien Terlayani</div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-4 sm:px-4 pt-3 md:pt-0">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-100">
                <Bed className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">120+</div>
                <div className="text-xs sm:text-sm font-medium text-slate-500">Kamar Perawatan</div>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center gap-4 sm:px-4 pt-3 md:pt-0">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-100">
                <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">98%</div>
                <div className="text-xs sm:text-sm font-medium text-slate-500">Kepuasan Pasien</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
