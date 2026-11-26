import React from 'react';
import { Plus, Phone, Mail, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
  onSelectDepartment: (deptName: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onSelectDepartment }) => {
  return (
    <footer id="kontak" className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand & About */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Plus className="w-6 h-6 stroke-[3]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] tracking-wider text-slate-400 font-bold uppercase">
                  RUMAH SAKIT
                </span>
                <span className="text-xl font-extrabold text-white tracking-tight">
                  ANAVERSE
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Rumah Sakit Anaverse hadir sebagai pusat layanan kesehatan rujukan terpercaya dengan fasilitas canggih, tim dokter spesialis berpengalaman, dan standar keselamatan pasien internasional.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-emerald-400">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span>Sertifikasi Paripurna KARS Bintang Lima (KARS-PAS-2024-918)</span>
            </div>
          </div>

          {/* Col 2: Layanan Medis */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Layanan Medis
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => onSelectDepartment('Poli Spesialis')}
                  className="hover:text-blue-400 transition"
                >
                  Poli Spesialis & Rawat Jalan
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectDepartment('Rawat Inap')}
                  className="hover:text-blue-400 transition"
                >
                  Rawat Inap VIP & VVIP
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectDepartment('IGD 24 Jam')}
                  className="hover:text-blue-400 transition"
                >
                  Instalasi Gawat Darurat (IGD 24 Jam)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectDepartment('Radiologi')}
                  className="hover:text-blue-400 transition"
                >
                  Radiologi & MRI 1.5 Tesla
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectDepartment('Laboratorium')}
                  className="hover:text-blue-400 transition"
                >
                  Laboratorium Diagnostik Terpadu
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectDepartment('Farmasi')}
                  className="hover:text-blue-400 transition"
                >
                  Farmasi & Konseling Obat
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Akses Pasien */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Akses Pasien
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={onOpenBooking}
                  className="text-blue-400 hover:text-blue-300 font-semibold transition"
                >
                  Pendaftaran Online
                </button>
              </li>
              <li>
                <a href="#dokter" className="hover:text-white transition">
                  Jadwal Praktik Dokter
                </a>
              </li>
              <li>
                <a href="#fasilitas" className="hover:text-white transition">
                  Ketersediaan Kamar
                </a>
              </li>
              <li>
                <a href="#berita" className="hover:text-white transition">
                  Artikel Kesehatan
                </a>
              </li>
              <li>
                <span className="text-slate-500 cursor-not-allowed">
                  Portal Pasien & Rekam Medis
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Kontak & Alamat */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Kontak & Lokasi
            </h4>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                <span>Jl. Kesehatan Raya No. 45, Kebayoran Baru, Jakarta Selatan 12430</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Call Center: (021) 1234 5678</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>layanan@rsanaverse.co.id</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Pelayanan IGD: 24 Jam / 7 Hari</span>
              </div>
            </div>
          </div>

        </div>

        {/* Insurance & BPJS Partners */}
        <div className="py-6 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>Mitra Penjaminan & Asuransi Kesehatan:</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-300">
            <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg text-emerald-400">
              BPJS Kesehatan
            </span>
            <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
              Prudential
            </span>
            <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
              Allianz
            </span>
            <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
              Mandiri Inhealth
            </span>
            <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
              AIA Financial
            </span>
            <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
              Manulife
            </span>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <div>
            © {new Date().getFullYear()} Rumah Sakit Anaverse. Seluruh hak cipta dilindungi undang-undang.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Kebijakan Privasi</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Syarat & Ketentuan Pasien</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Hak & Kewajiban Pasien</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
