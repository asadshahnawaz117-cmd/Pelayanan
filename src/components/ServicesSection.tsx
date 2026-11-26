import React from 'react';
import { ArrowRight, Stethoscope, Bed, ShieldAlert, ScanLine, Microscope, Pill } from 'lucide-react';
import { SERVICES_DATA } from '../data/hospitalData';
import { Service } from '../types/hospital';

interface ServicesSectionProps {
  onSelectService: (service: Service) => void;
  onExploreAll: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onExploreAll,
}) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope':
        return <Stethoscope className="w-5 h-5 text-blue-600" />;
      case 'Bed':
        return <Bed className="w-5 h-5 text-blue-600" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-rose-600" />;
      case 'ScanLine':
        return <ScanLine className="w-5 h-5 text-blue-600" />;
      case 'Microscope':
        return <Microscope className="w-5 h-5 text-blue-600" />;
      case 'Pill':
        return <Pill className="w-5 h-5 text-blue-600" />;
      default:
        return <Stethoscope className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <section id="layanan" className="py-16 md:py-20 bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Layanan Kami
            </h2>
            <p className="text-slate-500 text-sm mt-1 hidden sm:block">
              Komitmen kami menyediakan spektrum perawatan medis komprehensif terdepan.
            </p>
          </div>
          
          <button
            onClick={onExploreAll}
            className="group flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-semibold transition cursor-pointer"
          >
            <span>Lihat Semua Layanan</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Cards Grid as shown in screenshot */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              onClick={() => onSelectService(service)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1.5"
            >
              {/* Photo Area */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src={service.photo}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors" />
                
                {/* 24 Jam Badge for IGD */}
                {service.id === 'igd-24-jam' && (
                  <span className="absolute top-2 left-2 bg-rose-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                    24 JAM
                  </span>
                )}
              </div>

              {/* Floating Circular Badge overlapping photo & card body */}
              <div className="relative flex justify-center -mt-5 z-10">
                <div className="w-10 h-10 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg transition-transform duration-200">
                  {getServiceIcon(service.iconName)}
                </div>
              </div>

              {/* Title & Short description */}
              <div className="p-3.5 pt-2 text-center flex-1 flex flex-col justify-between">
                <h3 className="font-bold text-slate-800 text-sm sm:text-base group-hover:text-blue-600 transition-colors">
                  {service.name}
                </h3>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  {service.shortDesc}
                </p>
                <div className="mt-3 pt-2 border-t border-slate-50 flex items-center justify-center text-[11px] font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  Detail Layanan →
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
