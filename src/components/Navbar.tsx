import { useState } from 'react';
import { Menu, X, Phone, UserPlus, BookOpen, School, Award, Sparkles } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  onOpenRegister: () => void;
  onOpenProfile: () => void;
  onOpenSection: (section: 'visiMisi' | 'program' | 'fasilitas' | 'kontak') => void;
}

export default function Navbar({ onOpenRegister, onOpenProfile, onOpenSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (action?: () => void) => {
    if (action) {
      action();
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100/60 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#beranda" className="hover:opacity-95 transition-opacity">
          <Logo size="md" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#134e42]">
          <a
            href="#beranda"
            className="text-emerald-800 font-semibold hover:text-emerald-950 transition-colors"
          >
            Beranda
          </a>
          <button
            onClick={onOpenProfile}
            className="hover:text-emerald-700 transition-colors cursor-pointer"
          >
            Profil Madrasah
          </button>
          <button
            onClick={() => onOpenSection('program')}
            className="hover:text-emerald-700 transition-colors cursor-pointer"
          >
            Program Unggulan
          </button>
          <button
            onClick={() => onOpenSection('fasilitas')}
            className="hover:text-emerald-700 transition-colors cursor-pointer"
          >
            Fasilitas
          </button>
          <button
            onClick={() => onOpenSection('kontak')}
            className="hover:text-emerald-700 transition-colors cursor-pointer"
          >
            Kontak
          </button>
          <button
            onClick={onOpenRegister}
            className="ml-2 bg-[#064e3b] hover:bg-[#043d2e] text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            PPDB Online
          </button>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 -mr-1 rounded-xl text-[#064e3b] hover:bg-emerald-50 transition-colors md:hidden focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          aria-label={mobileMenuOpen ? 'Tutup Menu' : 'Buka Menu'}
        >
          {mobileMenuOpen ? (
            <X className="w-7 h-7 stroke-[2.5]" />
          ) : (
            <Menu className="w-7 h-7 stroke-[2.5]" />
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-emerald-100 shadow-xl px-4 py-5 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-2 text-base font-medium text-slate-800">
            <a
              href="#beranda"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg bg-emerald-50 text-emerald-900 font-semibold flex items-center gap-3"
            >
              <School className="w-5 h-5 text-emerald-700" />
              Beranda
            </a>
            <button
              onClick={() => handleNavClick(onOpenProfile)}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-50 text-left flex items-center gap-3 text-slate-700 hover:text-emerald-900"
            >
              <BookOpen className="w-5 h-5 text-emerald-700" />
              Profil Madrasah
            </button>
            <button
              onClick={() => handleNavClick(() => onOpenSection('visiMisi'))}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-50 text-left flex items-center gap-3 text-slate-700 hover:text-emerald-900"
            >
              <Award className="w-5 h-5 text-emerald-700" />
              Visi & Misi
            </button>
            <button
              onClick={() => handleNavClick(() => onOpenSection('program'))}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-50 text-left flex items-center gap-3 text-slate-700 hover:text-emerald-900"
            >
              <Sparkles className="w-5 h-5 text-emerald-700" />
              Program Unggulan
            </button>
            <button
              onClick={() => handleNavClick(() => onOpenSection('fasilitas'))}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-50 text-left flex items-center gap-3 text-slate-700 hover:text-emerald-900"
            >
              <School className="w-5 h-5 text-emerald-700" />
              Fasilitas Sekolah
            </button>
            <button
              onClick={() => handleNavClick(() => onOpenSection('kontak'))}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-50 text-left flex items-center gap-3 text-slate-700 hover:text-emerald-900"
            >
              <Phone className="w-5 h-5 text-emerald-700" />
              Kontak & Lokasi
            </button>

            <div className="pt-3 border-t border-slate-100">
              <button
                onClick={() => handleNavClick(onOpenRegister)}
                className="w-full bg-[#064e3b] hover:bg-[#053f30] text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <UserPlus className="w-5 h-5" />
                Daftar Sekarang (PPDB)
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
