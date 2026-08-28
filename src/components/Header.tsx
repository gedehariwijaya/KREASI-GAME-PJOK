import React from 'react';
import { Sparkles, Bookmark, Compass, Dumbbell, Zap } from 'lucide-react';

interface HeaderProps {
  activeTab: 'generator' | 'history' | 'guide';
  setActiveTab: (tab: 'generator' | 'history' | 'guide') => void;
  savedCount: number;
  aiStatus: 'ready' | 'loading' | 'offline';
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  aiStatus,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 shadow-xl no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Identity */}
          <div
            id="brand-logo"
            onClick={() => setActiveTab('generator')}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 group-hover:bg-orange-400 transition-all duration-200">
              <span className="text-xl sm:text-2xl select-none" role="img" aria-label="Game">
                🎮
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-heading text-lg sm:text-2xl font-black tracking-tighter uppercase italic text-white flex items-center gap-1.5">
                  KREASI GAME PJOK
                  <span className="inline-block text-orange-500 not-italic">🏃</span>
                </span>
                {/* AI Ready Indicator */}
                <div
                  id="ai-status-indicator"
                  className={`hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full border ${
                    aiStatus === 'loading'
                      ? 'bg-amber-950/60 text-amber-400 border-amber-800'
                      : 'bg-slate-900 text-emerald-400 border-slate-700'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      aiStatus === 'loading' ? 'bg-amber-400 animate-ping' : 'bg-emerald-400 animate-pulse'
                    }`}
                  />
                  <span className="text-[10px] font-black tracking-widest uppercase">
                    {aiStatus === 'loading' ? 'Generating...' : 'AI Ready'}
                  </span>
                </div>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400 font-bold tracking-widest uppercase hidden sm:block">
                AI Generator Permainan Kreatif Guru PJOK
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1.5 sm:gap-2">
            <button
              id="nav-tab-generator"
              onClick={() => setActiveTab('generator')}
              className={`flex items-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'generator'
                  ? 'bg-orange-500 text-slate-950 shadow-lg shadow-orange-500/25 scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Generator</span>
            </button>

            <button
              id="nav-tab-history"
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer relative ${
                activeTab === 'history'
                  ? 'bg-orange-500 text-slate-950 shadow-lg shadow-orange-500/25 scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span className="hidden xs:inline">Permainan Saya</span>
              <span className="xs:hidden">Simpan</span>
              {savedCount > 0 && (
                <span
                  id="saved-games-count-badge"
                  className={`ml-1 px-2 py-0.5 rounded-full text-[10px] font-black ${
                    activeTab === 'history'
                      ? 'bg-slate-950 text-orange-400'
                      : 'bg-slate-800 text-orange-400 border border-slate-700'
                  }`}
                >
                  {savedCount}
                </span>
              )}
            </button>

            <button
              id="nav-tab-guide"
              onClick={() => setActiveTab('guide')}
              className={`flex items-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'guide'
                  ? 'bg-orange-500 text-slate-950 shadow-lg shadow-orange-500/25 scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span className="hidden sm:inline">Panduan Guru</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
