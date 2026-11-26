import React from 'react';
import { Info, Clock, UserCheck, Building2, ShieldCheck, Plus, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const highlights = [
    {
      icon: Clock,
      title: 'Pelayanan 24 Jam',
      desc: 'Layanan gawat darurat, laboratorium, radiologi, dan farmasi siaga tanpa henti.',
    },
    {
      icon: UserCheck,
      title: 'Tenaga Medis Profesional',
      desc: 'Dokter spesialis dan subspesialis bersertifikat dengan pengalaman klinis puluhan tahun.',
    },
    {
      icon: Building2,
      title: 'Fasilitas Modern',
      desc: 'Peralatan mutakhir seperti CT Scan 128 Slices, MRI, hingga ruang operasi laminar air flow.',
    },
    {
      icon: ShieldCheck,
      title: 'Perawatan Berkualitas',
      desc: 'Akreditasi Paripurna KARS dengan standar keselamatan pasien internasional.',
    },
  ];

  return (
    <section id="tentang-kami" className="py-16 md:py-24 relative overflow-hidden bg-white">
      {/* Translucent medical cross watermark as shown in screenshot */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500/[0.04] pointer-events-none select-none -z-0">
        <Plus className="w-[500px] h-[500px] stroke-[1.5]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Hospital Building Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-slate-50 bg-slate-100 aspect-[4/3] sm:aspect-[16/11]">
              <img
                src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=85"
                alt="Gedung Rumah Sakit Anaverse dengan fasilitas modern dan ambulans siaga"
                className="w-full h-full object-cover object-center"
              />

              {/* Decorative top-left curved blue accent as shown in screenshot */}
              <div className="absolute -top-12 -left-12 w-36 h-36 bg-blue-600/20 rounded-full blur-2xl pointer-events-none" />

              {/* Hospital Signboard Overlay badge on the building */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-slate-100/90 flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                  <Plus className="w-5 h-5 stroke-[3]" />
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">GEDUNG UTAMA</div>
                  <div className="text-xs font-extrabold text-blue-700">RUMAH SAKIT ANAVERSE</div>
                </div>
              </div>

              {/* Bottom accreditation tag */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/85 backdrop-blur-md p-3 rounded-2xl text-white flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="font-medium text-slate-200">Terakreditasi Paripurna (Bintang Lima) - KARS RI</span>
                </div>
                <span className="text-[10px] text-blue-300 font-semibold bg-blue-900/60 px-2 py-0.5 rounded-md hidden sm:inline">
                  Tipe B Unggulan
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: About Text & 4 Highlights */}
          <div className="lg:col-span-6 space-y-6">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs sm:text-sm font-semibold">
              <Info className="w-3.5 h-3.5" />
              <span>Tentang Kami</span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
              Rumah Sakit <span className="text-blue-600">Anaverse</span><br />
              Untuk Hidup yang Lebih Sehat
            </h2>

            {/* Description */}
            <p className="text-slate-600 text-base leading-relaxed">
              Rumah Sakit Anaverse berkomitmen memberikan pelayanan kesehatan profesional dengan teknologi modern dan lingkungan yang nyaman bagi pasien.
            </p>

            {/* 4 Feature Badges Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {highlights.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center p-3.5 rounded-2xl bg-slate-50/80 hover:bg-blue-50/70 border border-slate-100 hover:border-blue-100 transition-all duration-200 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-blue-100/80 group-hover:bg-blue-600 text-blue-600 group-hover:text-white flex items-center justify-center transition-colors duration-200 mb-2.5 shadow-xs">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 leading-tight">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Value checklist for patients */}
            <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Menerima Pasien BPJS Kesehatan & Asuransi</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Pendaftaran Online Tanpa Antre Panjang</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Laboratorium Hasil Cepat Online (WhatsApp)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Parkir Luas, Aman & Ramah Disabilitas</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
