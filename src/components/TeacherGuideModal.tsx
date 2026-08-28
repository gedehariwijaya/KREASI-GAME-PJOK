import React from 'react';
import { Compass, GraduationCap, ShieldCheck, Activity, Users, Lightbulb, CheckCircle2 } from 'lucide-react';

interface TeacherGuideModalProps {
  onBackToGenerator: () => void;
}

export const TeacherGuideModal: React.FC<TeacherGuideModalProps> = ({ onBackToGenerator }) => {
  return (
    <div className="space-y-6">
      {/* Guide Header */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl sm:text-4xl font-black uppercase italic tracking-tight text-white flex items-center gap-3">
              <Compass className="w-8 h-8 text-orange-500" />
              <span>Panduan Pedagogik Guru PJOK</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
              Implementasi Kurikulum Merdeka, manajemen keselamatan lapangan, dan diferensiasi pembelajaran aktif.
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToGenerator}
            className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-heading font-black uppercase tracking-wider text-xs sm:text-sm shadow-md shadow-orange-500/20 transition-all cursor-pointer"
          >
            ← Kembali ke Generator
          </button>
        </div>
      </div>

      {/* Guide Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Kurikulum Merdeka */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-slate-950 flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white">
              Prinsip Kurikulum Merdeka PJOK
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            Pembelajaran PJOK dalam Kurikulum Merdeka berorientasi pada <strong className="text-orange-400">Literasi Fisik (Physical Literacy)</strong> yang bermakna seumur hidup.
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span><strong className="text-white">Fase A-B (SD 1-4):</strong> Fokus pada eksplorasi gerak dasar lokomotor, non-lokomotor, dan manipulatif dengan nuansa bermain bebas.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span><strong className="text-white">Fase C-D (SD 5-6 & SMP 7-9):</strong> Kombinasi pola gerak dasar dan aplikasi taktik permainan invasi/net/lapangan sederhana.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span><strong className="text-white">Fase E-F (SMA/SMK 10-12):</strong> Keterampilan gerak spesifik, perancangan taktik mandiri, kepemimpinan tim, dan kebugaran jasmani.</span>
            </li>
          </ul>
        </div>

        {/* Card 2: ALT-PE (Active Learning Time) */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-slate-950 flex items-center justify-center font-bold">
              <Activity className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white">
              Memaksimalkan ALT-PE (Waktu Gerak Aktif)
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            Tantangan terbesar guru PJOK adalah antrean panjang siswa yang menyebabkan pasif gerak. KREASI GAME PJOK mengatasi hal ini dengan:
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <span className="text-orange-500 font-black">•</span>
              <span><strong className="text-white">Sistem Pos Kecil (Small-Sided Games):</strong> Membagi kelas besar (32+ siswa) menjadi 4-6 pos bermain simultan.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-orange-500 font-black">•</span>
              <span><strong className="text-white">Rotasi Peran Aktif:</strong> Siswa yang tidak memegang bola tetap berperan sebagai defender pasif, wasit mini, atau pemberi kode strategi.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-orange-500 font-black">•</span>
              <span><strong className="text-white">Briefing Cepat (Instruksi &lt; 2 Menit):</strong> Penjelasan menggunakan demonstrasi langsung daripada ceramah panjang.</span>
            </li>
          </ul>
        </div>

        {/* Card 3: Manajemen Keselamatan (AI Safety) */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-slate-950 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white">
              Prosedur Keselamatan & AI Safety Check
            </h3>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <span className="text-orange-500 font-black">1.</span>
              <span><strong className="text-white">Zona Penyangga (Buffer Zone):</strong> Pastikan ada jarak minimal 2 meter antara batas lapangan dengan dinding atau tiang.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-orange-500 font-black">2.</span>
              <span><strong className="text-white">Arah Jalur Lari:</strong> Buat jalur lari searah jarum jam atau satu arah untuk menghindari tabrakan berhadap-hadapan.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-orange-500 font-black">3.</span>
              <span><strong className="text-white">Pemanasan Dinamis:</strong> Fokuskan pada mobilitas sendi pergelangan kaki, lutut, dan bahu sebelum permainan intensitas tinggi.</span>
            </li>
          </ul>
        </div>

        {/* Card 4: Diferensiasi Pembelajaran */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-slate-950 flex items-center justify-center font-bold">
              <Lightbulb className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white">
              Diferensiasi Pembelajaran (STEP Model)
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Gunakan model <strong className="text-orange-400">STEP</strong> saat menyesuaikan permainan di lapangan:
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <strong className="text-orange-400 block font-black uppercase tracking-wider">S - Space (Ruang)</strong>
              <span className="text-slate-400 font-medium">Perbesar/perkecil area sesuai kemampuan.</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <strong className="text-orange-400 block font-black uppercase tracking-wider">T - Task (Tugas)</strong>
              <span className="text-slate-400 font-medium">Ubah aturan tantangan (cth: bebas vs 2 sentuhan).</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <strong className="text-orange-400 block font-black uppercase tracking-wider">E - Equipment (Alat)</strong>
              <span className="text-slate-400 font-medium">Gunakan bola lebih besar/ringan untuk pemula.</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <strong className="text-orange-400 block font-black uppercase tracking-wider">P - People (Orang)</strong>
              <span className="text-slate-400 font-medium">Variasikan jumlah pemain dalam kelompok (2v1, 3v3).</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
