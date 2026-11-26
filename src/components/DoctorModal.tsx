import React from 'react';
import { X, Star, Calendar, Award, GraduationCap, Clock, CheckCircle2, Phone } from 'lucide-react';
import { Doctor } from '../types/hospital';

interface DoctorModalProps {
  doctor: Doctor | null;
  onClose: () => void;
  onBookAppointment: (doctor: Doctor) => void;
}

export const DoctorModal: React.FC<DoctorModalProps> = ({
  doctor,
  onClose,
  onBookAppointment,
}) => {
  if (!doctor) return null;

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

        {/* Top Cover / Header */}
        <div className="relative bg-gradient-to-r from-blue-700 to-sky-600 p-6 text-white pb-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-white shadow-lg flex-shrink-0 bg-slate-100">
              <img
                src={doctor.photo}
                alt={doctor.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            
            <div className="text-center sm:text-left flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-xs mb-2">
                <span>{doctor.department}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                {doctor.name}
              </h3>
              <p className="text-blue-100 text-sm font-medium mt-0.5">
                {doctor.specialty}
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 text-xs">
                <div className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-lg">
                  <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                  <span className="font-bold">{doctor.rating.toFixed(1)}</span>
                  <span className="text-blue-200">({doctor.reviewsCount} Ulasan)</span>
                </div>
                <div className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-lg">
                  <Award className="w-4 h-4 text-emerald-300" />
                  <span>{doctor.experience}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          {/* Registration License (STR) */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
            <span className="text-slate-500 font-medium">Nomor Surat Tanda Registrasi (STR):</span>
            <span className="font-mono font-bold text-slate-800">{doctor.strNumber}</span>
          </div>

          {/* Education */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-blue-600" />
              <span>Riwayat Pendidikan & Pelatihan</span>
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
              {doctor.education}
            </p>
          </div>

          {/* Schedule */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>Jadwal Praktik di Rumah Sakit Anaverse</span>
            </h4>
            <div className="space-y-2">
              {doctor.schedule.map((slot, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-xl bg-blue-50/60 border border-blue-100 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="font-semibold text-slate-800">{slot}</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    Tersedia
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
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
              onBookAppointment(doctor);
            }}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-blue-600/25 flex items-center justify-center gap-2 transition"
          >
            <Calendar className="w-4 h-4" />
            <span>Pilih Jadwal & Buat Janji</span>
          </button>
        </div>

      </div>
    </div>
  );
};
