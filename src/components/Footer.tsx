import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-10 px-4 sm:px-6 lg:px-8 mt-12 text-center no-print">
      <div className="max-w-7xl mx-auto space-y-2">
        <div className="flex items-center justify-center gap-2">
          <span className="text-xl" role="img" aria-label="Game and Runner">
            🎮 🏃
          </span>
          <span className="font-heading font-black text-base sm:text-lg uppercase italic tracking-wider text-white">
            KREASI GAME PJOK
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">
          AI Generator Permainan Kreatif untuk Guru PJOK
        </p>
        <p className="text-xs text-slate-500 font-medium">
          “Masukkan Kondisinya. AI Ciptakan Permainannya.” &bull; &copy; 2026
        </p>
      </div>
    </footer>
  );
};
