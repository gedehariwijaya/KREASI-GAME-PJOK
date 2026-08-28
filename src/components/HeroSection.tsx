import React from 'react';
import { Zap, ShieldCheck, Activity, GraduationCap, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onQuickStart: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onQuickStart }) => {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 rounded-2xl shadow-2xl mb-8 border border-slate-800">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center space-y-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950 border border-orange-500/40 text-orange-400 text-xs font-black tracking-widest uppercase shadow-md">
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span>“Masukkan Kondisinya. AI Ciptakan Permainannya.”</span>
        </div>

        {/* Main Title */}
        <h1
          id="hero-main-title"
          className="font-heading text-3xl sm:text-5xl md:text-6xl font-black uppercase italic tracking-tighter leading-none text-white"
        >
          Mau Membuat Permainan PJOK <br className="hidden sm:inline" />
          <span className="text-orange-500 underline decoration-orange-500/30 decoration-wavy underline-offset-8">
            Seperti Apa Hari Ini?
          </span>
        </h1>

        {/* Description */}
        <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
          Masukkan kebutuhan pembelajaran Anda. AI menciptakan permainan PJOK yang kreatif, 100% aktif bergerak, aman, dan disesuaikan dengan kondisi riil peralatan serta lapangan sekolah.
        </p>

        {/* Quick Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            id="hero-quick-start-btn"
            onClick={onQuickStart}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-heading font-black text-sm sm:text-base uppercase tracking-widest shadow-xl shadow-orange-500/25 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <Zap className="w-5 h-5 fill-slate-950 text-slate-950" />
            <span>⚡ Buat Game Cepat</span>
          </button>
        </div>

        {/* Pillars / Feature Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 text-left max-w-3xl mx-auto">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-white">100% Aktif</p>
              <p className="text-[10px] text-slate-400 font-medium">Bergerak serentak</p>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-white">AI Safety Check</p>
              <p className="text-[10px] text-slate-400 font-medium">Audit risiko & ruang</p>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-white">Fase A — F</p>
              <p className="text-[10px] text-slate-400 font-medium">Kurikulum Merdeka</p>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <span className="text-sm">🧰</span>
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-white">Alat Riil</p>
              <p className="text-[10px] text-slate-400 font-medium">Anti alat fiktif</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
