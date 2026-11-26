import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, FileText, CheckCircle2, QrCode, Printer, Shield, ChevronRight } from 'lucide-react';
import { DOCTORS_DATA } from '../data/hospitalData';
import { Doctor, Appointment } from '../types/hospital';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedDoctorId?: string;
  onBookingSuccess?: (appointment: Appointment) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedDoctorId,
  onBookingSuccess,
}) => {
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(
    preselectedDoctorId || DOCTORS_DATA[0].id
  );
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientNik, setPatientNik] = useState('');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('09:00 - 10:00 WIB');
  const [paymentMethod, setPaymentMethod] = useState<'BPJS' | 'Asuransi Swasta' | 'Umum / Mandiri'>('BPJS');
  const [notes, setNotes] = useState('');
  const [confirmedTicket, setConfirmedTicket] = useState<Appointment | null>(null);
  const [step, setStep] = useState<'form' | 'ticket'>('form');

  useEffect(() => {
    if (preselectedDoctorId) {
      setSelectedDoctorId(preselectedDoctorId);
    }
  }, [preselectedDoctorId]);

  if (!isOpen) return null;

  const currentDoctor = DOCTORS_DATA.find((d) => d.id === selectedDoctorId) || DOCTORS_DATA[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) {
      return;
    }

    const randomCode = `ANV-${Math.floor(100000 + Math.random() * 900000)}`;
    const randomQueue = `${currentDoctor.specialty.charAt(10) || 'A'}-${Math.floor(1 + Math.random() * 25)}`;

    const newAppointment: Appointment = {
      id: Date.now().toString(),
      appointmentCode: randomCode,
      patientName,
      patientPhone,
      patientNik: patientNik || '3171xxxxxxxxxxxx',
      doctorId: currentDoctor.id,
      doctorName: currentDoctor.name,
      specialty: currentDoctor.specialty,
      department: currentDoctor.department,
      date,
      timeSlot,
      paymentMethod,
      queueNumber: randomQueue,
      status: 'Terkonfirmasi',
      notes,
    };

    setConfirmedTicket(newAppointment);
    setStep('ticket');
    if (onBookingSuccess) {
      onBookingSuccess(newAppointment);
    }
  };

  const handleReset = () => {
    setStep('form');
    setConfirmedTicket(null);
    setPatientName('');
    setPatientPhone('');
    setPatientNik('');
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-100 my-8 relative">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 text-white p-5 sm:p-6 relative">
          <button
            onClick={handleReset}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-200">
            <Calendar className="w-4 h-4" />
            <span>Sistem Pendaftaran Pasien Online</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black mt-1">
            {step === 'form' ? 'Buat Janji Temu Dokter' : 'Tiket Pendaftaran Terkonfirmasi'}
          </h3>
          <p className="text-blue-100 text-xs sm:text-sm mt-0.5">
            {step === 'form'
              ? 'Pilih dokter spesialis, jadwal konsultasi, dan isi data pasien.'
              : 'Tunjukkan tiket ini kepada petugas pendaftaran saat tiba di RS Anaverse.'}
          </p>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            
            {/* Step 1: Select Doctor */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Pilih Dokter Spesialis
              </label>
              <select
                value={selectedDoctorId}
                onChange={(e) => setSelectedDoctorId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              >
                {DOCTORS_DATA.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} — {doc.specialty}
                  </option>
                ))}
              </select>

              {/* Selected doctor summary card */}
              <div className="mt-2.5 p-3 rounded-xl bg-blue-50/70 border border-blue-100 flex items-center gap-3">
                <img
                  src={currentDoctor.photo}
                  alt={currentDoctor.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">{currentDoctor.name}</div>
                  <div className="text-xs text-blue-700 font-medium">{currentDoctor.specialty}</div>
                  <div className="text-[11px] text-slate-500">{currentDoctor.department}</div>
                </div>
              </div>
            </div>

            {/* Step 2: Date & Time slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Tanggal Konsultasi
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Pilihan Waktu
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                >
                  <option value="08:30 - 09:30 WIB">Sesi Pagi: 08:30 - 09:30 WIB</option>
                  <option value="10:00 - 11:30 WIB">Sesi Pagi: 10:00 - 11:30 WIB</option>
                  <option value="13:30 - 15:00 WIB">Sesi Siang: 13:30 - 15:00 WIB</option>
                  <option value="16:00 - 17:30 WIB">Sesi Sore: 16:00 - 17:30 WIB</option>
                  <option value="18:30 - 20:00 WIB">Sesi Malam: 18:30 - 20:00 WIB</option>
                </select>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Jenis Penjamin / Pembayaran
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['BPJS', 'Asuransi Swasta', 'Umum / Mandiri'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`py-2 px-2 text-xs font-semibold rounded-xl border text-center transition cursor-pointer ${
                      paymentMethod === method
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Patient Info */}
            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Nama Lengkap Pasien *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Muhammad Rizky Pratama"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    No. WhatsApp / HP *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="0812-xxxx-xxxx"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    NIK KTP / No. BPJS
                  </label>
                  <div className="relative">
                    <Shield className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      placeholder="16 Digit NIK KTP"
                      value={patientNik}
                      onChange={(e) => setPatientNik(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Keluhan Singkat / Catatan Medis (Opsional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ceritakan keluhan atau gejala yang dirasakan..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white resize-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer transition active:scale-[0.99]"
              >
                <span>Konfirmasi Pendaftaran Online</span>
                <ChevronRight className="w-5 h-5" />
              </button>
              <p className="text-[11px] text-slate-400 text-center mt-2">
                Tidak ada biaya pendaftaran online. Konfirmasi nomor antrean dikirim instan.
              </p>
            </div>
          </form>
        ) : (
          /* Confirmation Ticket Card */
          <div className="p-5 sm:p-6 space-y-5">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
              <div>
                <div className="text-sm font-bold text-emerald-900">
                  Pendaftaran Berhasil Terverifikasi!
                </div>
                <div className="text-xs text-emerald-700">
                  Nomor antrean dan kode booking Anda telah aktif di sistem RS Anaverse.
                </div>
              </div>
            </div>

            {/* Realistic Hospital Ticket Pass */}
            <div className="border-2 border-dashed border-slate-300 rounded-2xl p-5 bg-slate-50 relative">
              <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    KODE BOOKING
                  </div>
                  <div className="text-xl font-black text-blue-700 tracking-wider">
                    {confirmedTicket?.appointmentCode}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    NOMOR ANTREAN
                  </div>
                  <div className="text-2xl font-black text-slate-900">
                    {confirmedTicket?.queueNumber}
                  </div>
                </div>
              </div>

              <div className="py-3 grid grid-cols-2 gap-3 text-xs border-b border-slate-200">
                <div>
                  <span className="text-slate-500">Nama Pasien:</span>
                  <div className="font-bold text-slate-900">{confirmedTicket?.patientName}</div>
                </div>
                <div>
                  <span className="text-slate-500">Penjamin:</span>
                  <div className="font-bold text-blue-600">{confirmedTicket?.paymentMethod}</div>
                </div>
                <div>
                  <span className="text-slate-500">Dokter Spesialis:</span>
                  <div className="font-bold text-slate-900">{confirmedTicket?.doctorName}</div>
                </div>
                <div>
                  <span className="text-slate-500">Spesialisasi:</span>
                  <div className="font-bold text-slate-700">{confirmedTicket?.specialty}</div>
                </div>
                <div>
                  <span className="text-slate-500">Tanggal:</span>
                  <div className="font-bold text-slate-900">{confirmedTicket?.date}</div>
                </div>
                <div>
                  <span className="text-slate-500">Waktu / Sesi:</span>
                  <div className="font-bold text-slate-900">{confirmedTicket?.timeSlot}</div>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <QrCode className="w-10 h-10 text-slate-800" />
                  <div className="text-[10px] text-slate-500 leading-tight">
                    Scan pada Kios Antrean Mandiri di Lobby Utama Lantai 1 RS Anaverse
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak</span>
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition"
              >
                Selesai & Simpan Tiket
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
