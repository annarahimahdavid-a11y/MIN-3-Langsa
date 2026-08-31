import { GraduationCap, PlayCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import buildingImage from '../assets/images/min3_langsa_building_1788155650560.jpg';

interface HeroSectionProps {
  onOpenRegister: () => void;
  onOpenProfile: () => void;
}

export default function HeroSection({ onOpenRegister, onOpenProfile }: HeroSectionProps) {
  return (
    <section id="beranda" className="pt-8 pb-4 sm:pt-12 sm:pb-8">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#dcf5ef] text-[#065f46] font-medium text-xs sm:text-sm mb-6 border border-[#c1ede2] shadow-xs">
          <GraduationCap className="w-4 h-4 text-[#065f46]" />
          <span>Tahun Ajaran 2024/2025</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#063f33] leading-[1.18] sm:leading-[1.15]">
          Membangun Generasi <br className="hidden sm:inline" />
          <span className="text-[#064e3b]">Islami, Cerdas &amp;</span> <br />
          <span className="text-[#064e3b]">Berakhlak</span>
        </h1>

        {/* Subtitle Description */}
        <p className="mt-4 sm:mt-5 text-[#4a5568] text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
          Madrasah Ibtidaiyah Negeri 3 Langsa berkomitmen mencetak siswa-siswi berprestasi dengan
          landasan iman dan takwa yang kuat untuk masa depan yang gemilang.
        </p>

        {/* Call to Action Buttons */}
        <div className="mt-7 flex flex-col gap-3.5 max-w-md mx-auto">
          {/* Primary Button: Daftar Sekarang */}
          <button
            type="button"
            onClick={onOpenRegister}
            className="w-full bg-[#064e3b] hover:bg-[#043b2c] active:scale-[0.99] text-white font-medium py-3.5 px-6 rounded-xl shadow-[0_4px_12px_rgba(6,78,59,0.15)] transition-all cursor-pointer text-center text-[15px] sm:text-base flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>Daftar Sekarang</span>
          </button>

          {/* Secondary Button: Profil Madrasah */}
          <button
            type="button"
            onClick={onOpenProfile}
            className="w-full bg-white hover:bg-emerald-50/70 active:scale-[0.99] border-[1.5px] border-[#064e3b] text-[#064e3b] font-medium py-3.5 px-6 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 text-[15px] sm:text-base shadow-xs"
          >
            <PlayCircle className="w-5 h-5 text-[#064e3b]" />
            <span>Profil Madrasah</span>
          </button>
        </div>

        {/* Madrasah Building Photo Card */}
        <div className="mt-8 sm:mt-10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-emerald-100/80 bg-white relative group">
          <div className="aspect-[4/3] w-full overflow-hidden bg-emerald-950/5 relative">
            <img
              src={buildingImage}
              alt="Gedung MIN 3 Langsa - Madrasah Ibtidaiyah Unggul dan Bersyariah"
              className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Soft gradient overlay at the bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-40 pointer-events-none" />
            
            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 right-3 sm:right-4 flex items-center justify-between pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-xs font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Gedung &amp; Kampus Terpadu
              </span>
              <span className="text-[11px] text-white/90 bg-emerald-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg">
                Kota Langsa, Aceh
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
