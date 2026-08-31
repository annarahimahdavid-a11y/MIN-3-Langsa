import { Users, GraduationCap, Trophy, Award } from 'lucide-react';

interface StatsGridProps {
  onStatClick?: (type: string) => void;
}

export default function StatsGrid({ onStatClick }: StatsGridProps) {
  const stats = [
    {
      id: 'siswa',
      value: '450+',
      label: 'SISWA AKTIF',
      detail: 'Terdiri dari kelas 1 hingga 6 dengan rasio kelas ideal 25-28 siswa per rombel.',
      icon: Users,
    },
    {
      id: 'guru',
      value: '35',
      label: 'GURU TERSERTIFIKASI',
      detail: 'Pendidik profesional berkualifikasi S1 & S2 linier serta bersertifikasi pendidik Kemenag.',
      icon: GraduationCap,
    },
    {
      id: 'ekskul',
      value: '20+',
      label: 'EKSTRAKURIKULER',
      detail: 'Pilihan minat & bakat: Tahfidz, Robotika, Pramuka, Marching Band, Silat, Panahan, dll.',
      icon: Trophy,
    },
    {
      id: 'akreditasi',
      value: 'A',
      label: 'AKREDITASI',
      detail: 'Akreditasi A (Unggul) dari BAN-S/M dengan nilai sangat memuaskan 96/100.',
      icon: Award,
    },
  ];

  return (
    <section className="py-6 sm:py-10">
      <div className="max-w-xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.id}
              onClick={() => onStatClick && onStatClick(stat.id)}
              className="bg-[#f0f9f8] hover:bg-[#e6f6f3] transition-all rounded-2xl p-5 sm:p-6 text-center border border-[#d6ede6] shadow-xs cursor-default hover:shadow-sm"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-[#064e3b] tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-[13px] font-bold text-slate-700 tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
