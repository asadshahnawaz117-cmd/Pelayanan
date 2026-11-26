import React from 'react';
import { Phone, Calendar, ArrowRight, ShieldAlert } from 'lucide-react';

interface EmergencyBannerProps {
  onOpenBooking: () => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-12 md:py-16">
      {/* Background Image of IGD / Ambulance with dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1600&q=80"
          alt="Instalasi Gawat Darurat RS Anaverse"
          className="w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-slate-900/90 to-blue-900/90" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 bg-white/5 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl">
          
          {/* Left info */}
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold tracking-wide">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>Layanan Gawat Darurat & Ambulans 24/7</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Butuh Bantuan Medis Cepat?
            </h2>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Tim gawat darurat dan dokter siaga kami siap melayani Anda 24 jam sehari, 7 hari seminggu tanpa libur.
            </p>
          </div>

          {/* Right Phone & CTA Card */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            
            {/* Phone Card as in screenshot */}
            <a
              href="tel:02112345678"
              className="bg-white text-slate-900 px-6 py-4 rounded-2xl shadow-xl hover:bg-blue-50 transition-all duration-200 flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 group-hover:bg-blue-600 text-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="text-xs font-semibold text-slate-500">Hubungi Kami</div>
                <div className="text-xl sm:text-2xl font-black text-blue-700 tracking-tight">
                  (021) 1234 5678
                </div>
              </div>
            </a>

            {/* Booking Button */}
            <button
              onClick={onOpenBooking}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-4 rounded-2xl shadow-lg shadow-blue-600/30 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-sm sm:text-base"
            >
              <Calendar className="w-5 h-5" />
              <span>Buat Janji Konsultasi</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};
