import { useState, FormEvent } from 'react';
import { MessageSquare, X, Send, Phone, CheckCircle2, User, Clock } from 'lucide-react';

export default function WhatsAppChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const quickQuestions = [
    'Info Pendaftaran PPDB 2024/2025',
    'Biaya & Syarat Masuk Siswa Baru',
    'Jadwal Program Tahfidz Al-Qur\'an',
    'Lokasi & Jam Operasional Madrasah',
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    // Format message for WhatsApp link
    const waNumber = '6281234567890';
    const encoded = encodeURIComponent(`Halo Admin MIN 3 Langsa, saya ingin bertanya: ${message}`);
    const waUrl = `https://wa.me/${waNumber}?text=${encoded}`;
    
    // In preview, show confirmation
    setSentSuccess(true);
    setTimeout(() => {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setSentSuccess(false);
      setIsOpen(false);
      setMessage('');
    }, 1200);
  };

  const handleSelectQuick = (text: string) => {
    setMessage(text);
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-[#25d366] hover:bg-[#20ba5a] active:scale-95 text-white shadow-[0_4px_20px_rgba(37,211,102,0.45)] flex items-center justify-center transition-all duration-300 relative group cursor-pointer focus:outline-none focus:ring-4 focus:ring-emerald-300"
          aria-label="Konsultasi WhatsApp MIN 3 Langsa"
        >
          {isOpen ? (
            <X className="w-7 h-7 stroke-[2.5]" />
          ) : (
            <div className="relative flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-7 h-7 fill-current"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.34C9.35 7.34 9.06 7.41 8.81 7.68C8.56 7.95 7.86 8.61 7.86 9.95C7.86 11.29 8.83 12.59 8.97 12.78C9.11 12.96 10.87 15.68 13.6 16.74C15.87 17.62 16.33 17.44 16.82 17.4C17.31 17.35 18.4 16.75 18.63 16.1C18.86 15.45 18.86 14.89 18.79 14.78C18.72 14.67 18.53 14.6 18.25 14.46C17.97 14.32 16.6 13.65 16.34 13.56C16.08 13.47 15.89 13.42 15.71 13.7C15.52 13.98 15 14.6 14.84 14.78C14.68 14.97 14.52 15 14.24 14.86C13.96 14.72 13.06 14.42 12 13.47C11.17 12.73 10.61 11.82 10.45 11.54C10.29 11.26 10.43 11.11 10.57 10.97C10.7 10.84 10.86 10.63 11 10.46C11.14 10.3 11.19 10.18 11.28 10C11.37 9.82 11.33 9.66 11.26 9.52C11.19 9.38 10.64 8.03 10.41 7.47C10.19 6.93 9.96 7 9.79 7C9.63 7 9.53 7.34 9.53 7.34Z" />
              </svg>
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-300 rounded-full border-2 border-[#25d366] animate-pulse" />
            </div>
          )}
        </button>
      </div>

      {/* WhatsApp Chat Popup Box */}
      {isOpen && (
        <div className="fixed bottom-22 right-4 sm:right-6 z-50 w-[92vw] max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-[#064e3b] p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-700/80 flex items-center justify-center text-white border border-emerald-400/40">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">Layanan Informasi MIN 3</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-[#25d366] animate-pulse" />
                    <span className="text-[11px] text-emerald-200">Online | Respon Cepat</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-emerald-200 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#efeae2]/40 min-h-[160px] max-h-[280px] overflow-y-auto space-y-3 text-xs sm:text-sm">
            <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-xs border border-slate-200/60 max-w-[85%] text-slate-800">
              <p className="font-medium text-emerald-950">Assalamu'alaikum Wr. Wb. 🙏</p>
              <p className="mt-1 text-slate-600 text-xs">
                Selamat datang di Layanan Informasi PPDB &amp; Madrasah MIN 3 Langsa. Ada yang bisa kami bantu?
              </p>
              <span className="text-[10px] text-slate-400 block text-right mt-1">Hari ini</span>
            </div>

            {/* Quick choices */}
            <div className="space-y-1.5 pt-1">
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Pertanyaan Cepat:</p>
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectQuick(q)}
                  className="block w-full text-left text-xs bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-100 hover:border-emerald-300 p-2 rounded-lg transition-colors"
                >
                  💬 {q}
                </button>
              ))}
            </div>

            {sentSuccess && (
              <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-2.5 rounded-lg flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Membuka WhatsApp Admin MIN 3 Langsa...</span>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ketik pesan Anda..."
              className="flex-1 text-xs sm:text-sm bg-slate-100 focus:bg-white border border-transparent focus:border-emerald-500 rounded-xl px-3.5 py-2.5 outline-none transition-all text-slate-800"
            />
            <button
              type="submit"
              disabled={!message.trim()}
              className="bg-[#25d366] hover:bg-[#20ba5a] disabled:opacity-40 text-white p-2.5 rounded-xl transition-all flex items-center justify-center flex-shrink-0 shadow-xs cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
