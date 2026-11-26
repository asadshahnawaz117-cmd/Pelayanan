import React from 'react';
import { X, Clock, CheckCircle2, Calendar, Phone } from 'lucide-react';
import { Service } from '../types/hospital';

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onOpenBooking,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-100 relative max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white flex items-center justify-center transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero image of service */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 flex-shrink-0">
          <img
            src={service.photo}
            alt={service.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6">
            <span className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
              Layanan Medis Unggulan
            </span>
            <h3 className="text-2xl font-black text-white">{service.name}</h3>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          {/* Operational Hours */}
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50 border border-blue-100 text-blue-900 text-xs font-semibold">
            <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <span>Jam Operasional: {service.operationalHours}</span>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Deskripsi Layanan
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {service.fullDesc}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Cakupan Pelayanan & Fasilitas
            </h4>
            <div className="space-y-2">
              {service.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex items-center gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-100 transition"
          >
            Tutup
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-blue-600/25 flex items-center justify-center gap-2 transition"
          >
            <Calendar className="w-4 h-4" />
            <span>Pendaftaran & Janji Temu</span>
          </button>
        </div>

      </div>
    </div>
  );
};
