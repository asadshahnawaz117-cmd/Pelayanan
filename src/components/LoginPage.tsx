import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, Moon, Sun, ArrowRight, Check, ArrowLeft, ShieldCheck, Heart } from 'lucide-react';
import { NeumorphicLogo } from './NeumorphicLogo';

interface LoginPageProps {
  onBackToHome: () => void;
  onLoginSuccess?: (userName: string, role: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onBackToHome, onLoginSuccess }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginFeedback, setLoginFeedback] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setLoginFeedback('Silakan masukkan username/email dan password');
      return;
    }

    setIsSubmitting(true);
    setLoginFeedback(null);

    setTimeout(() => {
      setIsSubmitting(false);
      const role = username.toLowerCase().includes('dokter') ? 'Dokter Spesialis' : 'Pasien Terdaftar';
      const displayName = fullName || username.split('@')[0];
      setLoginFeedback(`Selamat datang, ${displayName}! Berhasil masuk sebagai ${role}.`);
      
      if (onLoginSuccess) {
        onLoginSuccess(displayName, role);
      }
    }, 900);
  };

  const handleAutoFill = (type: 'pasien' | 'dokter') => {
    if (type === 'pasien') {
      setUsername('pasien.anaverse@gmail.com');
      setPassword('Kesehatan2025!');
      setFullName('Budi Santoso');
    } else {
      setUsername('dr.andika@rsanaverse.co.id');
      setPassword('DokterAnaverse2025!');
      setFullName('dr. Andika Pratama');
    }
  };

  const bgTheme = isDarkMode ? 'bg-[#0b1120] text-slate-100' : 'bg-[#ebf2fa] text-slate-800';
  const cardPlate = isDarkMode ? 'neu-plate-dark border border-slate-800/60' : 'neu-plate-light border border-white/70';
  const inputStyle = isDarkMode ? 'neu-input-dark text-white placeholder-slate-500' : 'neu-input-light text-slate-800 placeholder-slate-400';
  const btnNeu = isDarkMode ? 'neu-btn-dark text-slate-300' : 'neu-btn-light text-slate-600';
  const headingColor = isDarkMode ? 'text-white' : 'text-slate-900';
  const subtitleColor = isDarkMode ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className={`min-h-screen ${bgTheme} flex flex-col justify-between relative overflow-hidden transition-colors duration-500 selection:bg-blue-600 selection:text-white px-4 py-6 sm:py-10`}>
      
      {/* 3D Decorative Neumorphic Clay Elements in Background */}
      {/* Top Left Organic Rings */}
      <div className="absolute -top-20 -left-20 w-80 h-80 pointer-events-none select-none opacity-80">
        <div className={`w-full h-full rounded-full ${isDarkMode ? 'border-[36px] border-[#131d36] shadow-[12px_12px_30px_#070c18]' : 'border-[36px] border-[#e2eaf5] shadow-[14px_14px_35px_#cbcfdb,-14px_-14px_35px_#ffffff]'}`} />
      </div>

      {/* Top Right Floating Sphere */}
      <div className="absolute top-12 -right-10 w-44 h-44 pointer-events-none select-none opacity-85">
        <div className={`w-full h-full rounded-full ${isDarkMode ? 'bg-gradient-to-br from-[#182645] to-[#0c1426] shadow-[10px_10px_25px_#060a14]' : 'bg-gradient-to-br from-[#ffffff] via-[#ebf2fb] to-[#d8e3f2] shadow-[12px_12px_28px_#cbcfdb,-12px_-12px_28px_#ffffff]'}`} />
      </div>

      {/* Mid Right Floating Sphere */}
      <div className="absolute top-1/2 -right-16 w-56 h-56 pointer-events-none select-none opacity-70">
        <div className={`w-full h-full rounded-full ${isDarkMode ? 'bg-gradient-to-br from-[#16223e] to-[#0b1222] shadow-[12px_12px_30px_#060912]' : 'bg-gradient-to-br from-[#ffffff] via-[#ecf3fc] to-[#dae5f3] shadow-[14px_14px_32px_#cbd3e0,-14px_-14px_32px_#ffffff]'}`} />
      </div>

      {/* Bottom Left Curved Wave */}
      <div className="absolute -bottom-24 -left-20 w-96 h-96 pointer-events-none select-none opacity-75">
        <div className={`w-full h-full rounded-full ${isDarkMode ? 'border-[40px] border-[#111a30] shadow-[12px_12px_32px_#050810]' : 'border-[40px] border-[#e2eaf5] shadow-[16px_16px_36px_#cbd3e0,-16px_-16px_36px_#ffffff]'}`} />
      </div>

      {/* Top Controls: Back button & Theme switch */}
      <div className="max-w-md w-full mx-auto flex items-center justify-between z-20">
        <button
          onClick={onBackToHome}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl ${btnNeu} text-xs font-bold transition active:scale-95 cursor-pointer`}
          title="Kembali ke Beranda Rumah Sakit"
        >
          <ArrowLeft className="w-4 h-4 text-blue-600" />
          <span className="hidden sm:inline">RS Anaverse</span>
        </button>

        {/* Dark / Light Mode Switch (Moon Icon as shown in screenshot) */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`w-11 h-11 rounded-2xl ${btnNeu} flex items-center justify-center transition active:scale-95 cursor-pointer shadow-sm`}
          aria-label="Toggle Theme"
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 text-amber-400" />
          ) : (
            <Moon className="w-5 h-5 text-slate-700" />
          )}
        </button>
      </div>

      {/* Main Login Card Container */}
      <div className="max-w-sm sm:max-w-[420px] w-full mx-auto my-auto relative z-10 text-center">
        
        {/* 3D Neumorphic Logo Plate (as seen in screenshot) */}
        <div className="flex justify-center mb-6">
          <div className={`w-36 h-36 sm:w-40 sm:h-40 rounded-[36px] sm:rounded-[40px] ${cardPlate} flex items-center justify-center transition-all duration-300 hover:scale-[1.02] cursor-pointer`}>
            <NeumorphicLogo size={105} />
          </div>
        </div>

        {/* Headings */}
        <div className="space-y-1 mb-8">
          <h1 className={`text-3xl sm:text-[34px] font-black ${headingColor} tracking-tight`}>
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className={`text-[11px] sm:text-xs uppercase tracking-[0.28em] font-semibold ${subtitleColor}`}>
            {isSignUp ? 'Join RS Anaverse Portal' : 'Sign in to continue'}
          </p>
        </div>

        {/* Feedback message */}
        {loginFeedback && (
          <div className="mb-5 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center justify-center gap-2 animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>{loginFeedback}</span>
          </div>
        )}

        {/* Login / Registration Form */}
        <form onSubmit={handleLogin} className="space-y-4 text-left">
          
          {/* Full Name field (if Sign Up) */}
          {isSignUp && (
            <div className={`relative rounded-2xl sm:rounded-3xl ${inputStyle} transition-all duration-200 border border-transparent focus-within:border-blue-500/40`}>
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                <ShieldCheck className="w-5 h-5 text-slate-400" />
              </div>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="w-full bg-transparent pl-12 pr-4 py-3.5 sm:py-4 text-sm font-medium focus:outline-none"
              />
            </div>
          )}

          {/* Username or Email Input (as in screenshot) */}
          <div className={`relative rounded-2xl sm:rounded-3xl ${inputStyle} transition-all duration-200 border border-transparent focus-within:border-blue-500/40`}>
            <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
              <User className="w-5 h-5 text-slate-400" />
            </div>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username or Email"
              className="w-full bg-transparent pl-12 pr-4 py-3.5 sm:py-4 text-sm font-medium focus:outline-none"
            />
          </div>

          {/* Password Input (as in screenshot with eye toggle) */}
          <div className={`relative rounded-2xl sm:rounded-3xl ${inputStyle} transition-all duration-200 border border-transparent focus-within:border-blue-500/40`}>
            <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
              <Lock className="w-5 h-5 text-slate-400" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-transparent pl-12 pr-12 py-3.5 sm:py-4 text-sm font-medium focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-4 sm:pr-5 flex items-center text-slate-400 hover:text-blue-600 transition"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Remember Me & Forgot Password Row (as in screenshot) */}
          <div className="flex items-center justify-between pt-1 px-1 text-xs">
            {/* Remember Me */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <div
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                  rememberMe
                    ? 'bg-blue-600 text-white shadow-xs'
                    : isDarkMode
                    ? 'border border-slate-700 bg-slate-800'
                    : 'border border-slate-300 bg-white'
                }`}
              >
                {rememberMe && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
              <span className={`font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Remember Me
              </span>
            </label>

            {/* Forgot Password */}
            <button
              type="button"
              onClick={() => alert('Fitur reset password telah dikirim ke email terdaftar Anda.')}
              className="text-blue-600 dark:text-blue-400 font-bold hover:underline transition"
            >
              Forgot Password?
            </button>
          </div>

          {/* Primary Action Button ("Login" with right arrow circle as in screenshot) */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full relative group overflow-hidden bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 text-white font-bold py-3.5 sm:py-4 px-6 rounded-full shadow-[0_12px_24px_rgba(37,99,235,0.38)] hover:shadow-[0_16px_32px_rgba(37,99,235,0.48)] transition-all duration-300 active:scale-[0.98] cursor-pointer flex items-center justify-center"
            >
              <span className="text-base font-extrabold tracking-wide">
                {isSubmitting ? 'Signing in...' : isSignUp ? 'Create Account' : 'Login'}
              </span>

              {/* Circular Arrow Badge on the right */}
              <div className="absolute right-3 w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </div>
        </form>

        {/* Quick Demo Credentials for Testing */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className={`text-[10px] ${subtitleColor}`}>Demo Akun:</span>
          <button
            type="button"
            onClick={() => handleAutoFill('pasien')}
            className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${btnNeu} text-blue-600 dark:text-blue-400 cursor-pointer`}
          >
            Pasien
          </button>
          <button
            type="button"
            onClick={() => handleAutoFill('dokter')}
            className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${btnNeu} text-indigo-600 dark:text-indigo-400 cursor-pointer`}
          >
            Dokter
          </button>
        </div>

        {/* Divider: OR CONTINUE WITH (as in screenshot) */}
        <div className="relative my-7 flex items-center justify-center">
          <div className={`absolute inset-0 flex items-center`}>
            <div className={`w-full border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-300/80'}`} />
          </div>
          <div className={`relative px-4 text-[10px] uppercase tracking-[0.25em] font-bold ${subtitleColor} ${isDarkMode ? 'bg-[#0b1120]' : 'bg-[#ebf2fa]'}`}>
            OR CONTINUE WITH
          </div>
        </div>

        {/* Social Login Buttons: Google, Discord, Facebook (as in screenshot) */}
        <div className="flex items-center justify-center gap-5 sm:gap-6">
          {/* Google */}
          <button
            type="button"
            onClick={() => alert('Login dengan Google terhubung.')}
            className={`w-14 h-14 rounded-2xl ${btnNeu} flex items-center justify-center transition active:scale-95 cursor-pointer shadow-md`}
            title="Sign in with Google"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          </button>

          {/* Discord */}
          <button
            type="button"
            onClick={() => alert('Login dengan Discord terhubung.')}
            className={`w-14 h-14 rounded-2xl ${btnNeu} flex items-center justify-center transition active:scale-95 cursor-pointer shadow-md`}
            title="Sign in with Discord"
          >
            <svg className="w-6 h-6 fill-[#5865F2]" viewBox="0 0 24 24">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
          </button>

          {/* Facebook */}
          <button
            type="button"
            onClick={() => alert('Login dengan Facebook terhubung.')}
            className={`w-14 h-14 rounded-2xl ${btnNeu} flex items-center justify-center transition active:scale-95 cursor-pointer shadow-md`}
            title="Sign in with Facebook"
          >
            <svg className="w-6 h-6 fill-[#1877F2]" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </button>
        </div>

        {/* Toggle between Sign In and Sign Up */}
        <div className="mt-6 text-xs text-slate-500">
          {isSignUp ? (
            <span>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(false)}
                className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Sign In
              </button>
            </span>
          ) : (
            <span>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(true)}
                className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Sign Up
              </button>
            </span>
          )}
        </div>

      </div>

      {/* Bottom Footer Tagline (as shown in screenshot: PLAY • COMPETE • GROW TOGETHER) */}
      <div className="max-w-md w-full mx-auto text-center pt-6 z-10">
        <div className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] ${subtitleColor}`}>
          PLAY &nbsp;•&nbsp; COMPETE &nbsp;•&nbsp; GROW TOGETHER
        </div>
        <div className="mt-1 text-[10px] text-slate-400">
          Rumah Sakit Anaverse • Portal Layanan Pasien & Dokter Terpadu
        </div>
      </div>

    </div>
  );
};
