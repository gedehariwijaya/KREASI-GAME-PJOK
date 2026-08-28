import React from 'react';
import { GeneratorMode } from '../types';
import { GENERATOR_MODES } from '../data/pjokOptions';

interface ModeSelectorProps {
  selectedMode: GeneratorMode;
  onSelectMode: (mode: GeneratorMode) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ selectedMode, onSelectMode }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="font-heading text-lg sm:text-2xl font-black uppercase italic tracking-tight text-white flex items-center gap-2.5">
            <span>Pilih Mode Generator</span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-orange-500 text-slate-950 font-black uppercase tracking-wider not-italic">
              5 Mode
            </span>
          </h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
            Pilih fokus utama agar AI menghasilkan rekomendasi permainan yang paling presisi.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {GENERATOR_MODES.map((mode) => {
          const isSelected = selectedMode === mode.id;
          return (
            <button
              key={mode.id}
              id={`mode-button-${mode.id}`}
              type="button"
              onClick={() => onSelectMode(mode.id)}
              className={`text-left p-4 rounded-xl border transition-all relative overflow-hidden flex flex-col justify-between cursor-pointer group ${
                isSelected
                  ? 'bg-slate-900 border-orange-500 ring-2 ring-orange-500/30 shadow-xl shadow-orange-500/10'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 right-0 w-8 h-8 overflow-hidden">
                  <div className="bg-orange-500 text-slate-950 transform rotate-45 translate-x-3 -translate-y-2 text-[9px] font-black py-0.5 text-center w-12">
                    ✓
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-2xl" role="img" aria-label={mode.name}>
                    {mode.icon}
                  </span>
                  <span
                    className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-orange-500 text-slate-950'
                        : 'bg-slate-800 text-slate-300 group-hover:bg-slate-700'
                    }`}
                  >
                    {mode.badge}
                  </span>
                </div>
                <h3
                  className={`font-heading font-black text-sm uppercase italic tracking-tight mb-1 ${
                    isSelected ? 'text-orange-400' : 'text-white'
                  }`}
                >
                  {mode.name}
                </h3>
                <p className="text-xs text-slate-400 leading-snug font-medium line-clamp-3">
                  {mode.description}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                <span
                  className={
                    isSelected ? 'text-orange-400' : 'text-slate-500 group-hover:text-slate-300'
                  }
                >
                  {isSelected ? '● Mode Aktif' : 'Pilih Mode'}
                </span>
                <span className="text-orange-400 group-hover:translate-x-0.5 transition-transform">→</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
