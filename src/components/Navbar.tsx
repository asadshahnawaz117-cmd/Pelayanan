import React, { useState, useEffect } from 'react';
import { Calendar, Phone, Menu, X, Plus, ShieldCheck, User, LogOut } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (doctorId?: string) => void;
  onOpenLogin: () => void;
  activeSection: string;
  currentUser?: { name: string; role: string } | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenLogin,
  activeSection,
  currentUser,
  onLogout,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Beranda', href: '#beranda', id: 'beranda' },
    { label: 'Tentang Kami', href: '#tentang-kami', id: 'tentang-kami' },
    { label: 'Layanan', href: '#layanan', id: 'layanan' },
    { label: 'Dokter', href: '#dokter', id: 'dokter' },
    { label: 'Fasilitas', href: '#fasilitas', id: 'fasilitas' },
    { label: 'Berita', href: '#berita', id: 'berita' },
    { label: 'Kontak', href: '#kontak', id: 'kontak' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top micro bar for emergency hotline */}
      <div className="bg-blue-900 text-blue-100 text-xs py-1.5 px-4 sm:px-8 hidden md:flex justify-between items-center z-50">
        <div className="flex items-center gap-6 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-medium text-emerald-300">IGD & Ambulans Siaga 24 Jam Non-Stop</span>
          </div>
          <div className="ml-auto flex items-center gap-6">
            <span className="flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              Hotline Gawat Darurat: <strong className="text-white font-semibold">(021) 1234 5678</strong>
            </span>
            <span className="text-blue-300/40">|</span>
            <span className="flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Terakreditasi Paripurna KARS
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
            : 'bg-white/80 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#beranda"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#beranda');
              }}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="relative w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform duration-200">
                <Plus className="w-6 h-6 stroke-[3]" />
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-sky-400 rounded-full border-2 border-white"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] tracking-wider text-slate-400 font-bold uppercase -mb-0.5">
                  RUMAH SAKIT
                </span>
                <span className="text-xl font-extrabold text-blue-700 tracking-tight">
                  ANAVERSE
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.href)}
                    className={`relative px-3.5 py-2 text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'text-blue-700'
                        : 'text-slate-600 hover:text-blue-600'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-blue-600 rounded-full animate-fade-in" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden sm:flex items-center gap-2.5">
              {currentUser ? (
                <div className="flex items-center gap-2 bg-blue-50 border border-blue-200/80 rounded-full py-1.5 pl-3 pr-2">
                  <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-slate-800 leading-tight max-w-[120px] truncate">
                      {currentUser.name}
                    </span>
                    <span className="text-[10px] text-blue-600 font-semibold leading-none">
                      {currentUser.role}
                    </span>
                  </div>
                  <button
                    onClick={onLogout}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-white rounded-full transition ml-1 cursor-pointer"
                    title="Keluar"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={onOpenLogin}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-full flex items-center gap-2 transition active:scale-95 cursor-pointer border border-slate-200/60"
                >
                  <User className="w-4 h-4 text-blue-600" />
                  <span>Login</span>
                </button>
              )}

              <button
                onClick={() => onOpenBooking()}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 shadow-md shadow-blue-600/25 hover:shadow-lg hover:shadow-blue-600/35 transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Daftar Online</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={onOpenLogin}
                className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-2 rounded-full flex items-center gap-1 border border-slate-200"
              >
                <User className="w-3.5 h-3.5 text-blue-600" />
                <span>Login</span>
              </button>
              <button
                onClick={() => onOpenBooking()}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-2 rounded-full flex items-center gap-1.5 shadow-sm"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Daftar</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 shadow-lg animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.href)}
                    className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLogin();
                  }}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 border border-slate-200"
                >
                  <User className="w-4 h-4 text-blue-600" />
                  <span>{currentUser ? `Akun: ${currentUser.name}` : 'Masuk / Login Akun'}</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-blue-500/20"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Daftar Online Sekarang</span>
                </button>
                <a
                  href="tel:02112345678"
                  className="w-full bg-rose-50 text-rose-700 font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 border border-rose-200 text-sm"
                >
                  <Phone className="w-4 h-4 text-rose-600" />
                  <span>IGD Darurat: (021) 1234 5678</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
