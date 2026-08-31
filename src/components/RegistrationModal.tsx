import { useState, ChangeEvent, FormEvent } from 'react';
import { X, CheckCircle2, User, Phone, MapPin, Calendar, BookOpen, FileCheck, ArrowRight, ArrowLeft, Download, Sparkles } from 'lucide-react';
import { RegistrationFormData } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    nik: '',
    gender: 'Laki-laki',
    birthPlace: 'Kota Langsa',
    birthDate: '2018-05-12',
    parentName: '',
    phoneNumber: '',
    email: '',
    address: '',
    track: 'Reguler',
    previousSchool: 'TK / RA An-Nur Langsa',
  });
  const [regNumber, setRegNumber] = useState<string>('');

  if (!isOpen) return null;

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = (e: FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.fullName || !formData.nik) {
        alert('Mohon lengkapi nama lengkap dan NIK calon siswa.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.parentName || !formData.phoneNumber) {
        alert('Mohon lengkapi data orang tua / wali.');
        return;
      }
      const generatedNo = `PPDB-MIN3-${Math.floor(100000 + Math.random() * 900000)}`;
      setRegNumber(generatedNo);
      setStep(3);
    }
  };

  const handleReset = () => {
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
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
          <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>PPDB Online Tahun Ajaran 2024/2025</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">Formulir Pendaftaran Siswa Baru</h2>
          <p className="text-emerald-100/80 text-xs sm:text-sm mt-1">
            Madrasah Ibtidaiyah Negeri 3 Langsa, Aceh
          </p>

          {/* Stepper Progress */}
          <div className="flex items-center justify-between mt-5 pt-3 border-t border-emerald-800/60 text-xs">
            <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-emerald-200 font-bold' : 'text-emerald-400/50'}`}>
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">1</span>
              <span>Data Calon Siswa</span>
            </div>
            <div className="h-0.5 w-8 bg-emerald-800" />
            <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-emerald-200 font-bold' : 'text-emerald-400/50'}`}>
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">2</span>
              <span>Data Orang Tua</span>
            </div>
            <div className="h-0.5 w-8 bg-emerald-800" />
            <div className={`flex items-center gap-1.5 ${step === 3 ? 'text-emerald-200 font-bold' : 'text-emerald-400/50'}`}>
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">3</span>
              <span>Bukti Daftar</span>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 max-h-[75vh] overflow-y-auto">
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Nama Lengkap Calon Siswa *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="Contoh: Muhammad Rayhan Al-Fatih"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    NIK / Nomor KK *
                  </label>
                  <input
                    type="text"
                    name="nik"
                    required
                    placeholder="16 digit NIK"
                    value={formData.nik}
                    onChange={handleChange}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Jenis Kelamin *
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none bg-white"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Tempat Lahir
                  </label>
                  <input
                    type="text"
                    name="birthPlace"
                    value={formData.birthPlace}
                    onChange={handleChange}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Tanggal Lahir
                  </label>
                  <input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleChange}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Jalur Pendaftaran
                  </label>
                  <select
                    name="track"
                    value={formData.track}
                    onChange={handleChange}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none bg-white font-medium text-emerald-900"
                  >
                    <option value="Reguler">Jalur Reguler</option>
                    <option value="Prestasi">Jalur Prestasi Akademik/Non-Akademik</option>
                    <option value="Tahfidz Al-Qur'an">Jalur Tahfidz Al-Qur'an (Min. 1 Juz)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Asal Sekolah (TK/RA)
                  </label>
                  <input
                    type="text"
                    name="previousSchool"
                    value={formData.previousSchool}
                    onChange={handleChange}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#064e3b] hover:bg-[#043e2e] text-white px-6 py-3 rounded-xl font-medium text-sm flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Lanjutkan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleNext} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Nama Ayah / Ibu / Wali *
                </label>
                <input
                  type="text"
                  name="parentName"
                  required
                  placeholder="Contoh: H. Ahmad Fauzi, S.E."
                  value={formData.parentName}
                  onChange={handleChange}
                  className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    No. WhatsApp / HP Aktif *
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    required
                    placeholder="081234567890"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Email Orang Tua (Opsional)
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="nama@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Alamat Lengkap Domisili *
                </label>
                <textarea
                  name="address"
                  rows={2}
                  required
                  placeholder="Jl. Merdeka No. 45, Gampong Jawa, Kec. Langsa Kota"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                />
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2">
                <FileCheck className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                <span>
                  Dokumen fisik (Fotokopi Akte Kelahiran, KK, dan Pasfoto 3x4 3 lembar) dapat diserahkan saat verifikasi berkas di kampus MIN 3 Langsa.
                </span>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Kembali
                </button>
                <button
                  type="submit"
                  className="bg-[#064e3b] hover:bg-[#043e2e] text-white px-6 py-3 rounded-xl font-medium text-sm flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Kirim Pendaftaran
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-4 space-y-5">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#064e3b]">Pendaftaran Berhasil Terkirim!</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-sm mx-auto">
                  Data calon siswa telah tercatat dalam sistem Penerimaan Peserta Didik Baru (PPDB) MIN 3 Langsa.
                </p>
              </div>

              {/* Receipt Card */}
              <div className="bg-[#f0f9f8] border border-[#d2ebe4] rounded-2xl p-4 text-left text-xs sm:text-sm space-y-2">
                <div className="flex justify-between pb-2 border-b border-emerald-200/60 font-semibold">
                  <span className="text-slate-600">Nomor Registrasi:</span>
                  <span className="text-[#064e3b] font-mono font-bold text-sm sm:text-base">{regNumber}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Nama Calon Siswa:</span>
                  <span className="font-semibold text-slate-900">{formData.fullName}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Jalur Pendaftaran:</span>
                  <span className="font-semibold text-emerald-800">{formData.track}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Nama Wali:</span>
                  <span className="font-medium text-slate-900">{formData.parentName}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>WhatsApp Wali:</span>
                  <span className="font-mono text-slate-900">{formData.phoneNumber}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button
                  type="button"
                  onClick={() => alert(`Bukti Pendaftaran ${regNumber} berhasil diunduh dalam format PDF.`)}
                  className="bg-[#064e3b] hover:bg-[#043e2e] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  Unduh Kartu Bukti PPDB
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-2.5 rounded-xl font-medium text-sm"
                >
                  Selesai
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
