import React, { useState } from 'react';
import { PJOKGame } from '../types';
import { AISafetyPanel } from './AISafetyPanel';
import { formatGameToText } from '../utils/formatters';
import {
  Copy,
  Check,
  Printer,
  Star,
  RefreshCw,
  Flame,
  Smile,
  Users2,
  MapPin,
  Clock,
  Target,
  Brain,
  Wrench,
  Compass,
  PlayCircle,
  ScrollText,
  Trophy,
  Sliders,
  Sparkles,
  HelpCircle,
  ArrowLeft,
  Share2,
} from 'lucide-react';

interface GameResultViewProps {
  game: PJOKGame;
  onBackToForm: () => void;
  onRegenerateVariation: (type: 'new_variation' | 'more_challenging' | 'easier') => void;
  onOpenAdjustStudents: () => void;
  onOpenAdjustField: () => void;
  onToggleFavorite: (id: string) => void;
  isRegenerating: boolean;
  onShowToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const GameResultView: React.FC<GameResultViewProps> = ({
  game,
  onBackToForm,
  onRegenerateVariation,
  onOpenAdjustStudents,
  onOpenAdjustField,
  onToggleFavorite,
  isRegenerating,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const text = formatGameToText(game);
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onShowToast('✓ Berhasil disalin ke clipboard!', 'success');
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
      onShowToast('Gagal menyalin teks ke clipboard.', 'error');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar (Navigation & Export Controls) */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-xl no-print">
        <button
          id="btn-back-to-generator-form"
          type="button"
          onClick={onBackToForm}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Formulir</span>
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Toggle Favorite */}
          <button
            id="btn-toggle-favorite-game"
            type="button"
            onClick={() => onToggleFavorite(game.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer ${
              game.isFavorite
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                : 'bg-slate-950 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Star className={`w-4 h-4 ${game.isFavorite ? 'fill-amber-400 text-amber-400' : 'text-slate-400'}`} />
            <span>{game.isFavorite ? 'Favorit ⭐' : 'Simpan'}</span>
          </button>

          {/* Copy Button */}
          <button
            id="btn-copy-game-text"
            type="button"
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer ${
              copied
                ? 'bg-emerald-500 border-emerald-500 text-slate-950 shadow-md'
                : 'bg-slate-950 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? '✓ Tersalin' : 'Salin Teks'}</span>
          </button>

          {/* Print / PDF Button */}
          <button
            id="btn-print-game"
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 text-xs sm:text-sm font-black uppercase tracking-wider transition-colors cursor-pointer shadow-md shadow-orange-500/20"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / PDF</span>
          </button>
        </div>
      </div>

      {/* Action Buttons for AI Quick Adaptations (Section 9) */}
      <div className="bg-slate-900 p-4 sm:p-5 rounded-2xl text-white shadow-xl border border-slate-800 no-print">
        <div className="flex items-center justify-between mb-3">
          <span className="font-heading font-black text-xs sm:text-sm uppercase italic tracking-wider text-orange-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span>Modifikasi Cepat Permainan dengan AI:</span>
          </span>
          {isRegenerating && (
            <span className="text-xs text-orange-400 font-bold uppercase tracking-wider animate-pulse">
              Sedang memproses...
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-2.5">
          {/* 1. Buat Variasi Baru */}
          <button
            id="btn-ai-new-variation"
            type="button"
            disabled={isRegenerating}
            onClick={() => onRegenerateVariation('new_variation')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-orange-400 ${isRegenerating ? 'animate-spin' : ''}`} />
            <span>🔄 Variasi Baru</span>
          </button>

          {/* 2. Buat Lebih Menantang */}
          <button
            id="btn-ai-more-challenging"
            type="button"
            disabled={isRegenerating}
            onClick={() => onRegenerateVariation('more_challenging')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/60 border border-rose-800 text-rose-300 text-xs font-black uppercase tracking-wider transition-all cursor-pointer active:scale-95 disabled:opacity-50"
          >
            <Flame className="w-3.5 h-3.5 text-rose-400" />
            <span>🔥 Lebih Menantang</span>
          </button>

          {/* 3. Buat Lebih Mudah */}
          <button
            id="btn-ai-easier"
            type="button"
            disabled={isRegenerating}
            onClick={() => onRegenerateVariation('easier')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-800 text-emerald-300 text-xs font-black uppercase tracking-wider transition-all cursor-pointer active:scale-95 disabled:opacity-50"
          >
            <Smile className="w-3.5 h-3.5 text-emerald-400" />
            <span>🙂 Lebih Mudah</span>
          </button>

          {/* 4. Sesuaikan Jumlah Siswa */}
          <button
            id="btn-ai-adjust-students"
            type="button"
            onClick={onOpenAdjustStudents}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer active:scale-95"
          >
            <Users2 className="w-3.5 h-3.5 text-orange-400" />
            <span>👥 Ubah Siswa</span>
          </button>

          {/* 5. Sesuaikan Lapangan */}
          <button
            id="btn-ai-adjust-field"
            type="button"
            onClick={onOpenAdjustField}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer active:scale-95 col-span-2 sm:col-span-1"
          >
            <MapPin className="w-3.5 h-3.5 text-orange-400" />
            <span>🏟 Ubah Lapangan</span>
          </button>
        </div>
      </div>

      {/* MAIN GAME CARD CONTENT (Section 7) */}
      <article
        id="generated-pjok-game-card"
        className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-6 sm:p-10 space-y-8 text-white print-card"
      >
        {/* Printable Header */}
        <div className="border-b border-slate-800 pb-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2 flex-wrap text-xs font-black">
                <span className="px-3 py-1 rounded-full bg-orange-500 text-slate-950 uppercase tracking-wider">
                  🎮 Permainan Terpilih
                </span>
                {game.inputSnapshot?.jenjang && (
                  <span className="px-3 py-1 rounded-full bg-slate-950 text-slate-300 border border-slate-800 uppercase tracking-wider">
                    {game.inputSnapshot.jenjang} ({game.inputSnapshot.faseKelas || ''})
                  </span>
                )}
                {game.inputSnapshot?.materi && (
                  <span className="px-3 py-1 rounded-full bg-slate-950 text-orange-400 border border-slate-800 uppercase tracking-wider">
                    Materi: {game.inputSnapshot.materi}
                  </span>
                )}
              </div>

              {/* 1. NAMA PERMAINAN */}
              <h1
                id="game-output-title"
                className="font-heading text-2xl sm:text-4xl md:text-5xl font-black uppercase italic tracking-tighter leading-none text-white"
              >
                {game.namaPermainan}
              </h1>

              {/* 2. DESKRIPSI SINGKAT */}
              <p
                id="game-output-description"
                className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-4xl font-medium"
              >
                {game.deskripsi}
              </p>
            </div>
          </div>
        </div>

        {/* 8. AI SAFETY CHECK PANEL */}
        <AISafetyPanel keamanan={game.keamanan} />

        {/* 3. TUJUAN & 4. KOMPETENSI */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tujuan Pembelajaran */}
          <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 space-y-2">
            <h3 className="font-heading font-black text-base uppercase italic tracking-tight text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-orange-500" />
              <span>🎯 Tujuan Pembelajaran</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
              {game.tujuan}
            </p>
          </div>

          {/* Kompetensi yang Dikembangkan */}
          <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 space-y-2">
            <h3 className="font-heading font-black text-base uppercase italic tracking-tight text-white flex items-center gap-2">
              <Brain className="w-5 h-5 text-orange-500" />
              <span>🧠 Kompetensi yang Dikembangkan</span>
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {game.kompetensi.map((komp, idx) => (
                <span
                  key={idx}
                  className="text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200"
                >
                  ✓ {komp}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 5. PESERTA, 6. ALAT, 7. AREA, 8. DURASI (QUICK METRICS GRID) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Peserta */}
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-orange-400 font-black text-xs uppercase tracking-wider">
              <Users2 className="w-4 h-4 text-orange-400" />
              <span>👥 Peserta</span>
            </div>
            <p className="font-heading font-black text-xl text-white">
              {game.peserta.jumlah}
            </p>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
              {game.peserta.kelompok} • {game.peserta.anggota}
            </p>
            {game.peserta.solusiGanjil && (
              <p className="text-[11px] text-orange-300 bg-slate-900 p-2 rounded-lg border border-slate-800 leading-tight font-medium">
                💡 {game.peserta.solusiGanjil}
              </p>
            )}
          </div>

          {/* Alat dan Bahan */}
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-orange-400 font-black text-xs uppercase tracking-wider">
              <Wrench className="w-4 h-4 text-orange-400" />
              <span>🧰 Alat & Bahan</span>
            </div>
            <ul className="text-xs text-slate-300 space-y-1 font-medium">
              {game.alat.map((alatItem, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                  <span className="truncate">{alatItem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Area Bermain */}
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-orange-400 font-black text-xs uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-orange-400" />
              <span>🏟 Area Bermain</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              {game.area}
            </p>
          </div>

          {/* Durasi */}
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-orange-400 font-black text-xs uppercase tracking-wider">
              <Clock className="w-4 h-4 text-orange-400" />
              <span>⏱ Alokasi Waktu</span>
            </div>
            <div className="space-y-1 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500">Pemanasan:</span>
                <span className="font-bold text-white">{game.durasi.persiapan}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Inti:</span>
                <span className="font-bold text-orange-400">{game.durasi.permainan}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pendinginan:</span>
                <span className="font-bold text-white">{game.durasi.refleksi}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 9. PERSIAPAN SEBELUM PERMAINAN */}
        <div className="space-y-3">
          <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white flex items-center gap-2 border-b border-slate-800 pb-2">
            <PlayCircle className="w-5 h-5 text-orange-500" />
            <span>▶ Persiapan Sebelum Permainan</span>
          </h3>
          <ol className="space-y-2">
            {game.persiapan.map((prep, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-300 font-medium">
                <span className="w-6 h-6 rounded-lg bg-orange-500 text-slate-950 font-black flex items-center justify-center text-xs shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{prep}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* 10. CARA BERMAIN */}
        <div className="space-y-3">
          <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white flex items-center gap-2 border-b border-slate-800 pb-2">
            <Compass className="w-5 h-5 text-orange-500" />
            <span>🎮 Cara Bermain (Langkah demi Langkah)</span>
          </h3>
          <div className="space-y-2.5">
            {game.caraBermain.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="w-7 h-7 rounded-xl bg-orange-500 text-slate-950 font-black flex items-center justify-center text-xs shrink-0 shadow-md">
                  {idx + 1}
                </div>
                <div className="flex-1 text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
                  {step}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 11. ATURAN & 12. SISTEM POIN */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Aturan Permainan */}
          <div className="space-y-3">
            <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <ScrollText className="w-5 h-5 text-orange-500" />
              <span>📜 Aturan Permainan</span>
            </h3>
            <ul className="space-y-2">
              {game.aturan.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 font-medium">
                  <span className="text-orange-500 font-black shrink-0">✔</span>
                  <span className="leading-relaxed">{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sistem Poin */}
          <div className="space-y-3">
            <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <Trophy className="w-5 h-5 text-orange-500" />
              <span>🏆 Sistem Poin / Penilaian</span>
            </h3>
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-900 text-slate-400 font-black uppercase tracking-wider">
                  <tr>
                    <th className="py-2.5 px-3">Aktivitas / Kriteria</th>
                    <th className="py-2.5 px-3 text-right">Poin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {game.sistemPoin.map((sp, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/50">
                      <td className="py-2.5 px-3 text-slate-200 font-medium">{sp.aktivitas}</td>
                      <td className="py-2.5 px-3 text-right font-black text-orange-400 font-heading">
                        +{sp.poin}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 13. VARIASI PERMAINAN (3 TINGKAT) */}
        <div className="space-y-3">
          <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white flex items-center gap-2 border-b border-slate-800 pb-2">
            <Sliders className="w-5 h-5 text-orange-500" />
            <span>🔄 Variasi Permainan (3 Tingkat Tantangan)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Level Mudah */}
            <div className="bg-slate-950 border border-emerald-500/40 rounded-xl p-4 space-y-1.5">
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">
                🟢 Level Mudah (Penyederhanaan)
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                {game.variasi.mudah.replace(/^🟢\s*Level\s*Mudah:?\s*/i, '')}
              </p>
            </div>

            {/* Level Sedang */}
            <div className="bg-slate-950 border border-amber-500/40 rounded-xl p-4 space-y-1.5">
              <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest block">
                🟡 Level Sedang (Standar)
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                {game.variasi.sedang.replace(/^🟡\s*Level\s*Sedang:?\s*/i, '')}
              </p>
            </div>

            {/* Level Tantangan */}
            <div className="bg-slate-950 border border-rose-500/40 rounded-xl p-4 space-y-1.5">
              <span className="text-[10px] font-black text-rose-400 uppercase tracking-widest block">
                🔴 Level Tantangan (Kompleksitas)
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                {game.variasi.tantangan.replace(/^🔴\s*Level\s*Tantangan:?\s*/i, '')}
              </p>
            </div>
          </div>
        </div>

        {/* 14. PENYESUAIAN (DIFERENSIASI) */}
        <div className="space-y-3">
          <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white flex items-center gap-2 border-b border-slate-800 pb-2">
            <span>♿ Penyesuaian & Pembelajaran Berdiferensiasi</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {game.penyesuaian.map((peny, idx) => (
              <div
                key={idx}
                className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed flex items-start gap-2.5 font-medium"
              >
                <span className="text-orange-500 font-bold shrink-0 mt-0.5">🔹</span>
                <span>{peny}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 16. PERTANYAAN REFLEKSI */}
        <div className="space-y-3 bg-slate-950 text-white rounded-xl p-6 border border-slate-800">
          <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-orange-400 flex items-center gap-2">
            <HelpCircle className="w-5 h-5" />
            <span>🧠 Pertanyaan Refleksi Siswa & Guru</span>
          </h3>
          <p className="text-xs text-slate-400 font-medium">
            Gunakan pertanyaan pemantik ini pada sesi pendinginan untuk memperdalam pemahaman makna pembelajaran:
          </p>
          <div className="space-y-2.5 pt-1">
            {game.refleksi.map((q, idx) => (
              <div key={idx} className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs sm:text-sm text-slate-200 font-medium">
                {q}
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};
