import { useState } from 'react';
import { X, Award, BookOpen, Users, CheckCircle, ShieldCheck, HeartHandshake, Sparkles, Building2, Play } from 'lucide-react';
import buildingImage from '../assets/images/min3_langsa_building_1788155650560.jpg';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenRegister: () => void;
}

export default function ProfileModal({ isOpen, onClose, onOpenRegister }: ProfileModalProps) {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-emerald-100 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#064e3b] text-white p-5 sm:p-6 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 text-emerald-200 hover:text-white bg-emerald-800/40 p-1.5 rounded-full hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4 text-emerald-300" />
            <span>Profil Lembaga Pendidikan</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">Madrasah Ibtidaiyah Negeri 3 Langsa</h2>
          <p className="text-emerald-100/80 text-xs sm:text-sm mt-1">
            Madrasah Unggul, Berkarakter Islami dan Berdaya Saing Global di Kota Langsa
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-7 max-h-[75vh] overflow-y-auto space-y-6 text-slate-700 text-sm">
          {/* Video / Photo Banner */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video shadow-md group">
            {!isPlayingVideo ? (
              <>
                <img
                  src={buildingImage}
                  alt="Video Profil MIN 3 Langsa"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-between p-4 sm:p-5">
                  <span className="self-start px-3 py-1 bg-emerald-700/80 text-white text-xs font-semibold rounded-full backdrop-blur-xs">
                    Video Profil Resmi
                  </span>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-bold text-base sm:text-lg">Jelajahi Lingkungan MIN 3 Langsa</p>
                      <p className="text-emerald-200 text-xs">Suasana Belajar Kondusif &amp; Berkarakter</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPlayingVideo(true)}
                      className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110 cursor-pointer"
                    >
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-white bg-slate-950 p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-600/30 border border-emerald-500 flex items-center justify-center mb-3 animate-pulse">
                  <Play className="w-6 h-6 text-emerald-400 fill-current ml-1" />
                </div>
                <h4 className="font-bold text-base text-emerald-300">Memutar Tur Virtual 360° MIN 3 Langsa</h4>
                <p className="text-xs text-slate-300 max-w-sm mt-1">
                  Menampilkan ruang kelas multimedia, masjid madrasah, laboratorium digital, dan taman edukasi hijau.
                </p>
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(false)}
                  className="mt-4 px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white"
                >
                  Kembali ke Foto
                </button>
              </div>
            )}
          </div>

          {/* Sambutan Kepala Madrasah */}
          <div className="bg-[#f0f9f8] p-4 sm:p-5 rounded-2xl border border-[#d2ede5] space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-base shadow-xs">
                KM
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">Sambutan Kepala Madrasah</h4>
                <p className="text-xs text-emerald-800 font-medium">MIN 3 Langsa - Kementerian Agama Kota Langsa</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic pt-2">
              "Bismillaahirrohmaanirrohiim. Kami mendedikasikan MIN 3 Langsa sebagai rumah kedua bagi ananda tercinta, tempat menumbuhkan kecintaan terhadap Al-Qur'an, adab mulia, penguasaan sains teknologi, dan karakter kepemimpinan Islami sejak usia dini."
            </p>
          </div>

          {/* Key Advantages */}
          <div>
            <h4 className="font-bold text-slate-900 text-base mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <span>Keunggulan Utama MIN 3 Langsa</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-slate-800">Kurikulum Merdeka + Kemenag</span>
                  <p className="text-slate-600 text-xs mt-0.5">Integrasi sains modern dan nilai-nilai Al-Qur'an &amp; Hadits.</p>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-slate-800">Tahfidz &amp; Tahsin Bersanad</span>
                  <p className="text-slate-600 text-xs mt-0.5">Bimbingan tajwid makharijul huruf metode teruji dan sertifikasi juz.</p>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-slate-800">Digital Classroom &amp; Coding Cilik</span>
                  <p className="text-slate-600 text-xs mt-0.5">Fasilitas proyektor interaktif, lab komputer, dan robotika cilik.</p>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-slate-800">Pembiasaan Akhlakul Karimah</span>
                  <p className="text-slate-600 text-xs mt-0.5">Shalat Dhuha, Dhuhur berjamaah, hafalan doa harian &amp; infaq Jumat.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action footer */}
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-emerald-800 font-semibold">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Status: Terakreditasi "A" (Unggul) BAN-S/M</span>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRegister();
                }}
                className="w-full sm:w-auto bg-[#064e3b] hover:bg-[#043d2e] text-white px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-emerald-300" />
                Daftar PPDB Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
