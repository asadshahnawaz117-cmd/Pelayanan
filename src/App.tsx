import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { DoctorsSection } from './components/DoctorsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { NewsSection } from './components/NewsSection';
import { EmergencyBanner } from './components/EmergencyBanner';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { DoctorModal } from './components/DoctorModal';
import { ServiceModal } from './components/ServiceModal';
import { NewsModal } from './components/NewsModal';
import { LoginPage } from './components/LoginPage';
import { Doctor, Service, NewsArticle, Appointment } from './types/hospital';
import { Phone, Calendar, Check, ArrowUp, User } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'login'>('home');
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string } | null>(null);
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<string | undefined>();
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Active section scroll spy
  useEffect(() => {
    if (currentView !== 'home') return;

    const sectionIds = ['beranda', 'tentang-kami', 'layanan', 'dokter', 'fasilitas', 'berita', 'kontak'];
    
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);

      const scrollPosition = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const handleOpenBooking = (doctorId?: string) => {
    setPreselectedDoctorId(doctorId);
    setIsBookingOpen(true);
  };

  const handleBookingSuccess = (appointment: Appointment) => {
    setToastMessage(`Pendaftaran Berhasil! Kode Booking: ${appointment.appointmentCode} (${appointment.queueNumber})`);
    setTimeout(() => {
      setToastMessage(null);
    }, 6000);
  };

  const handleLoginSuccess = (name: string, role: string) => {
    setCurrentUser({ name, role });
    setCurrentView('home');
    setToastMessage(`Selamat datang kembali, ${name}! (${role})`);
    setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setToastMessage('Anda telah berhasil keluar dari akun.');
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // If viewing the Login Page requested in the screenshot
  if (currentView === 'login') {
    return (
      <LoginPage
        onBackToHome={() => setCurrentView('home')}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col relative selection:bg-blue-600 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-3">
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold">
            <Check className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Main Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onOpenBooking={() => handleOpenBooking()}
        onOpenLogin={() => setCurrentView('login')}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Hero Section */}
      <main className="flex-1">
        <HeroSection
          onOpenBooking={() => handleOpenBooking()}
          onExploreServices={() => scrollToSection('layanan')}
        />

        {/* Tentang Kami Section */}
        <AboutSection />

        {/* Layanan Kami Section */}
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onExploreAll={() => scrollToSection('layanan')}
        />

        {/* Dokter Spesialis Section */}
        <DoctorsSection
          onSelectDoctor={(doctor) => setSelectedDoctor(doctor)}
          onBookDoctor={(doctor) => handleOpenBooking(doctor.id)}
          onViewAllDoctors={() => scrollToSection('dokter')}
        />

        {/* Fasilitas Modern Section */}
        <FacilitiesSection />

        {/* Berita & Tips Kesehatan Section */}
        <NewsSection
          onSelectArticle={(article) => setSelectedArticle(article)}
          onExploreAll={() => scrollToSection('berita')}
        />

        {/* Emergency Call-To-Action Banner */}
        <EmergencyBanner
          onOpenBooking={() => handleOpenBooking()}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onSelectDepartment={(_dept) => scrollToSection('layanan')}
      />

      {/* Floating Emergency, Login & Booking Widget on Bottom Right */}
      <div className="fixed bottom-6 right-5 z-30 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Back to top button */}
        {showBackToTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full bg-white shadow-lg border border-slate-200 text-slate-700 hover:text-blue-600 hover:bg-slate-50 flex items-center justify-center transition cursor-pointer"
            aria-label="Kembali ke atas"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* Login Page Quick Shortcut */}
        {!currentUser && (
          <button
            onClick={() => setCurrentView('login')}
            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 p-3 rounded-full shadow-lg flex items-center gap-2 group transition cursor-pointer"
            title="Buka Halaman Login Neumorphic"
          >
            <User className="w-5 h-5 text-blue-600" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-xs font-bold text-blue-700 pr-1">
              Halaman Login
            </span>
          </button>
        )}

        {/* Quick WhatsApp / Hotline Button */}
        <a
          href="https://wa.me/6281212345678?text=Halo%20Rumah%20Sakit%20Anaverse,%20saya%20ingin%20konsultasi%20medis"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-full shadow-lg shadow-emerald-600/30 flex items-center gap-2 group transition cursor-pointer"
          aria-label="Konsultasi via WhatsApp"
        >
          <Phone className="w-5 h-5 fill-white" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-xs font-bold pr-1">
            WhatsApp Darurat
          </span>
        </a>

        {/* Floating Quick Booking Pill */}
        <button
          onClick={() => handleOpenBooking()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-full shadow-xl shadow-blue-600/30 flex items-center gap-2 font-bold text-xs sm:text-sm transition cursor-pointer active:scale-95"
        >
          <Calendar className="w-4 h-4" />
          <span>Daftar Online</span>
        </button>
      </div>

      {/* Modals */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedDoctorId={preselectedDoctorId}
        onBookingSuccess={handleBookingSuccess}
      />

      <DoctorModal
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        onBookAppointment={(doctor) => handleOpenBooking(doctor.id)}
      />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenBooking={() => handleOpenBooking()}
      />

      <NewsModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}
