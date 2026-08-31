import { MapPin, Phone, Mail, Clock } from 'lucide-react';

interface FooterProps {
  onOpenSection: (section: 'tentang' | 'visiMisi' | 'program' | 'fasilitas' | 'kontak') => void;
  onOpenProfile: () => void;
}

export default function Footer({ onOpenSection, onOpenProfile }: FooterProps) {
  return (
    <footer className="bg-[#152722] text-white pt-10 pb-8 mt-10 border-t border-emerald-950">
      <div className="max-w-xl mx-auto px-5 sm:px-6">
        {/* Brand / About Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold tracking-tight text-white">MIN 3 Langsa</h2>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Mewujudkan madrasah hebat bermartabat melalui pendidikan Islami yang modern dan berkualitas.
          </p>
        </div>

        {/* Links Grid */}
        <div className="space-y-6">
          {/* Tautan */}
          <div>
            <h3 className="text-base font-bold text-white mb-3">Tautan</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#beranda" className="hover:text-emerald-300 transition-colors inline-block">
                  Beranda
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="hover:text-emerald-300 transition-colors text-left cursor-pointer"
                >
                  Tentang Kami
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('visiMisi')}
                  className="hover:text-emerald-300 transition-colors text-left cursor-pointer"
                >
                  Visi &amp; Misi
                </button>
              </li>
            </ul>
          </div>

          {/* Informasi */}
          <div>
            <h3 className="text-base font-bold text-white mb-3">Informasi</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('program')}
                  className="hover:text-emerald-300 transition-colors text-left cursor-pointer"
                >
                  Program Unggulan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('fasilitas')}
                  className="hover:text-emerald-300 transition-colors text-left cursor-pointer"
                >
                  Fasilitas Sekolah
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('kontak')}
                  className="hover:text-emerald-300 transition-colors text-left cursor-pointer"
                >
                  Kontak
                </button>
              </li>
            </ul>
          </div>

          {/* Hubungi Kami */}
          <div>
            <h3 className="text-base font-bold text-white mb-3">Hubungi Kami</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>Jl. Pendidikan No. 1, Langsa</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>(0641) 123456</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>info@min3langsa.sch.id</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Senin - Sabtu: 07.15 - 14.30 WIB</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-emerald-900/60 text-center text-xs text-slate-400">
          <p>© 2024 MIN 3 Langsa. Seluruh Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
