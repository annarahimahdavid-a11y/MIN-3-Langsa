import { X, Award, Sparkles, Building2, MapPin, Phone, Mail, Clock, CheckCircle2, BookOpen, Bot, Globe, Shield, Heart } from 'lucide-react';

interface InfoSectionModalProps {
  section: 'visiMisi' | 'program' | 'fasilitas' | 'kontak' | 'tentang' | null;
  onClose: () => void;
  onOpenRegister: () => void;
}

export default function InfoSectionModal({ section, onClose, onOpenRegister }: InfoSectionModalProps) {
  if (!section) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden border border-emerald-100 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#064e3b] text-white p-5 sm:p-6 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 text-emerald-200 hover:text-white bg-emerald-800/40 p-1.5 rounded-full hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {section === 'visiMisi' && (
            <div>
              <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-1">
                <Award className="w-4 h-4 text-emerald-300" />
                <span>Landasan Filosofis &amp; Cita-Cita</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Visi &amp; Misi MIN 3 Langsa</h2>
            </div>
          )}

          {section === 'program' && (
            <div>
              <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4 text-emerald-300" />
                <span>Kurikulum Berkelanjutan &amp; Bakat Minat</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Program Unggulan Madrasah</h2>
            </div>
          )}

          {section === 'fasilitas' && (
            <div>
              <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-1">
                <Building2 className="w-4 h-4 text-emerald-300" />
                <span>Sarana &amp; Prasarana Penunjang</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Fasilitas Kampus MIN 3 Langsa</h2>
            </div>
          )}

          {section === 'kontak' && (
            <div>
              <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-1">
                <MapPin className="w-4 h-4 text-emerald-300" />
                <span>Informasi &amp; Pusat Bantuan</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Hubungi &amp; Kunjungi Kami</h2>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 max-h-[75vh] overflow-y-auto text-slate-700 text-sm space-y-6">
          {/* VISI MISI */}
          {section === 'visiMisi' && (
            <div className="space-y-6">
              <div className="bg-[#f0f9f8] p-4 sm:p-5 rounded-2xl border border-[#d2ede5]">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Visi Madrasah
                </h3>
                <p className="text-base font-bold text-[#063f33] leading-relaxed">
                  "Terwujudnya Generasi yang Beriman, Bertaqwa, Berakhlak Mulia, Cerdas, Terampil, Mandiri, dan Berwawasan Lingkungan Global."
                </p>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-700" /> Misi Madrasah
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm">
                  <li className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>Menanamkan nilai-nilai keimanan dan ketaqwaan melalui pengamalan ajaran Islam secara istiqomah.</span>
                  </li>
                  <li className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>Melaksanakan pembelajaran aktif, inovatif, kreatif, efektif, dan menyenangkan berbasis teknologi digital.</span>
                  </li>
                  <li className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>Membina hafalan Al-Qur'an (Tahfidz Juz Amma &amp; pilihan) dengan tajwid yang fasih dan benar.</span>
                  </li>
                  <li className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>Menumbuhkembangkan potensi bakat, minat olahraga, seni, sains olimpiade, dan kepramukaan.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* PROGRAM UNGGULAN */}
          {section === 'program' && (
            <div className="space-y-3.5">
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-emerald-700 text-white flex-shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">Tahfidz &amp; Tahsin Al-Qur'an Tematik</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Target hafalan minimal 2 Juz (Juz 30 &amp; Juz 29/1) sebelum kelulusan dengan sertifikat tahfidz resmi Kemenag.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-blue-600 text-white flex-shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">Sains Cilik &amp; Dasar Robotika</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Mengenalkan logika komputasi, eksperimen sains interaktif, dan persiapan Kompetisi Sains Madrasah (KSM).
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-amber-600 text-white flex-shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">Bilingual Day (Arab &amp; Inggris)</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Pembiasaan kosakata harian praktis untuk membangun kepercayaan diri berbahasa asing sejak dini.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-teal-700 text-white flex-shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">Pendidikan Karakter &amp; Adab Islami</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Praktik sholat dhuha berjamaah, muhadharah (latihan pidato), infaq Jumat berkah, dan kepedulian lingkungan.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* FASILITAS SEKOLAH */}
          {section === 'fasilitas' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 bg-[#f0f9f8] rounded-xl border border-[#d6ede6]">
                <h4 className="font-bold text-[#064e3b] mb-1">🏢 Ruang Kelas Ber-AC &amp; Smart TV</h4>
                <p className="text-slate-600 text-xs">Ruang belajar ergonomis dilengkapi proyektor multimedia dan papan interaktif.</p>
              </div>

              <div className="p-3.5 bg-[#f0f9f8] rounded-xl border border-[#d6ede6]">
                <h4 className="font-bold text-[#064e3b] mb-1">🕌 Masjid &amp; Musholla Terpadu</h4>
                <p className="text-slate-600 text-xs">Pusat ibadah pembiasaan sholat berjamaah berkapasitas 500 jamaah.</p>
              </div>

              <div className="p-3.5 bg-[#f0f9f8] rounded-xl border border-[#d6ede6]">
                <h4 className="font-bold text-[#064e3b] mb-1">💻 Laboratorium Komputer</h4>
                <p className="text-slate-600 text-xs">Dilengkapi 40 unit PC modern dengan koneksi internet cepat untuk ANBK &amp; latihan TIK.</p>
              </div>

              <div className="p-3.5 bg-[#f0f9f8] rounded-xl border border-[#d6ede6]">
                <h4 className="font-bold text-[#064e3b] mb-1">📚 Perpustakaan Digital</h4>
                <p className="text-slate-600 text-xs">Koleksi ribuan buku pelajaran, ensiklopedia Islam, komik edukasi, dan e-book.</p>
              </div>

              <div className="p-3.5 bg-[#f0f9f8] rounded-xl border border-[#d6ede6]">
                <h4 className="font-bold text-[#064e3b] mb-1">⚽ Lapangan Olahraga Multifungsi</h4>
                <p className="text-slate-600 text-xs">Sarana futsal, voli, bulutangkis, panahan, dan upacara bendera.</p>
              </div>

              <div className="p-3.5 bg-[#f0f9f8] rounded-xl border border-[#d6ede6]">
                <h4 className="font-bold text-[#064e3b] mb-1">🩺 UKS &amp; Kantin Sehat Halal</h4>
                <p className="text-slate-600 text-xs">Pemeriksaan kesehatan berkala bersama Puskesmas &amp; makanan kantin higienis.</p>
              </div>
            </div>
          )}

          {/* KONTAK */}
          {section === 'kontak' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Alamat Kampus:</span>
                    <span className="text-slate-600">Jl. Pendidikan No. 1, Gampong Jawa, Kec. Langsa Kota, Kota Langsa, Aceh 24416</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-emerald-700 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Telepon Kantor / TU:</span>
                    <span className="text-slate-600 font-mono">(0641) 123456 / +62 812-3456-7890</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-emerald-700 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Email Resmi:</span>
                    <span className="text-slate-600">info@min3langsa.sch.id / ppdb@min3langsa.sch.id</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-emerald-700 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Jam Pelayanan Informasi &amp; PPDB:</span>
                    <span className="text-slate-600">Senin – Sabtu: Pukul 07.30 s/d 14.30 WIB</span>
                  </div>
                </div>
              </div>

              {/* Map Preview Embed / Box */}
              <div className="rounded-2xl overflow-hidden border border-emerald-200 p-3 bg-emerald-50/60 text-xs text-emerald-950 flex items-center justify-between">
                <div>
                  <p className="font-bold">Lokasi Strategis di Pusat Kota Langsa</p>
                  <p className="text-slate-600 text-[11px]">Aman, asri, dan mudah diakses oleh kendaraan umum maupun pribadi.</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Langsa+Aceh"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 bg-[#064e3b] text-white rounded-lg font-semibold hover:bg-emerald-800 transition-colors flex-shrink-0"
                >
                  Buka Peta
                </a>
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-2"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenRegister();
              }}
              className="bg-[#064e3b] hover:bg-[#043e2e] text-white px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-xs cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-300" />
              Daftar PPDB Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
