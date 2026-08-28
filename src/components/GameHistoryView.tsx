import React, { useState } from 'react';
import { PJOKGame } from '../types';
import { formatGameToText } from '../utils/formatters';
import {
  Bookmark,
  Star,
  Trash2,
  Eye,
  Copy,
  Printer,
  Search,
  Filter,
  Calendar,
  Users2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

interface GameHistoryViewProps {
  savedGames: PJOKGame[];
  onSelectGame: (game: PJOKGame) => void;
  onDeleteGame: (gameId: string) => void;
  onToggleFavorite: (gameId: string) => void;
  onShowToast: (message: string, type: 'success' | 'error' | 'info') => void;
  onStartNew: () => void;
}

export const GameHistoryView: React.FC<GameHistoryViewProps> = ({
  savedGames,
  onSelectGame,
  onDeleteGame,
  onToggleFavorite,
  onShowToast,
  onStartNew,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterFavoriteOnly, setFilterFavoriteOnly] = useState(false);
  const [selectedMateriFilter, setSelectedMateriFilter] = useState('ALL');

  // Extract unique materials
  const uniqueMaterials = Array.from(
    new Set(savedGames.map((g) => g.inputSnapshot?.materi || 'Umum').filter(Boolean))
  );

  // Filter games
  const filteredGames = savedGames.filter((game) => {
    const matchesSearch =
      game.namaPermainan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.deskripsi.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (game.inputSnapshot?.materi && game.inputSnapshot.materi.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFav = filterFavoriteOnly ? !!game.isFavorite : true;
    const matchesMateri =
      selectedMateriFilter === 'ALL' || game.inputSnapshot?.materi === selectedMateriFilter;

    return matchesSearch && matchesFav && matchesMateri;
  });

  const handleCopySingle = async (game: PJOKGame, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const text = formatGameToText(game);
      await navigator.clipboard.writeText(text);
      onShowToast(`✓ "${game.namaPermainan}" berhasil disalin!`, 'success');
    } catch (err) {
      onShowToast('Gagal menyalin permainan.', 'error');
    }
  };

  const formatDate = (isoString: string) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'Tanggal tidak tersedia';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl sm:text-4xl font-black uppercase italic tracking-tight text-white flex items-center gap-3">
              <Bookmark className="w-8 h-8 text-orange-500" />
              <span>📚 Permainan Saya (Koleksi)</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
              Koleksi permainan PJOK yang telah Anda buat dan tersimpan aman di peramban Anda.
            </p>
          </div>

          <button
            id="btn-history-create-new"
            type="button"
            onClick={onStartNew}
            className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-heading font-black uppercase tracking-wider text-xs sm:text-sm shadow-md shadow-orange-500/20 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>Buat Permainan Baru</span>
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-6 pt-6 border-t border-slate-800 flex flex-wrap gap-3 items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              id="input-search-history"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama permainan atau materi..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-800 bg-slate-950 focus:bg-slate-900 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Filter Materi */}
            {uniqueMaterials.length > 0 && (
              <select
                id="select-filter-materi"
                value={selectedMateriFilter}
                onChange={(e) => setSelectedMateriFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-xs font-bold text-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
              >
                <option value="ALL">Semua Materi ({savedGames.length})</option>
                {uniqueMaterials.map((mat) => (
                  <option key={mat} value={mat}>
                    {mat}
                  </option>
                ))}
              </select>
            )}

            {/* Favorite Filter Toggle */}
            <button
              id="btn-filter-favorites-only"
              type="button"
              onClick={() => setFilterFavoriteOnly((prev) => !prev)}
              className={`px-3.5 py-2 rounded-xl border text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                filterFavoriteOnly
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${filterFavoriteOnly ? 'fill-amber-400 text-amber-400' : ''}`} />
              <span>Hanya Favorit</span>
            </button>
          </div>
        </div>
      </div>

      {/* Game Cards List */}
      {filteredGames.length === 0 ? (
        <div className="bg-slate-900 rounded-2xl border border-dashed border-slate-800 p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-950 text-orange-500 flex items-center justify-center text-3xl mx-auto border border-slate-800">
            🏃
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white">
              {savedGames.length === 0
                ? 'Belum Ada Permainan Tersimpan'
                : 'Tidak Ada Permainan yang Cocok'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">
              {savedGames.length === 0
                ? 'Gunakan Generator untuk merancang permainan PJOK pertama Anda. Semua hasil akan otomatis tersimpan di sini.'
                : 'Coba ubah kata kunci pencarian atau filter materi Anda.'}
            </p>
          </div>
          {savedGames.length === 0 && (
            <button
              id="btn-history-empty-start"
              type="button"
              onClick={onStartNew}
              className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-heading font-black uppercase tracking-wider text-xs sm:text-sm shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Buat Permainan Sekarang</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              id={`history-game-card-${game.id}`}
              onClick={() => onSelectGame(game)}
              className="bg-slate-900 rounded-2xl border border-slate-800 hover:border-orange-500/60 hover:shadow-xl transition-all p-5 flex flex-col justify-between cursor-pointer group relative"
            >
              <div>
                {/* Card Header Info */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-950 text-orange-400 border border-slate-800">
                      {game.inputSnapshot?.materi || 'Materi PJOK'}
                    </span>
                    {game.inputSnapshot?.jenjang && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-950 text-slate-400 border border-slate-800">
                        {game.inputSnapshot.jenjang}
                      </span>
                    )}
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        game.keamanan?.status === 'Aman'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : 'bg-amber-950 text-amber-300 border border-amber-800'
                      }`}
                    >
                      🛡 {game.keamanan?.status || 'Aman'}
                    </span>
                  </div>

                  {/* Favorite Toggle Button */}
                  <button
                    type="button"
                    title="Favoritkan"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(game.id);
                    }}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-amber-400 hover:bg-slate-800 transition-colors"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        game.isFavorite ? 'fill-amber-400 text-amber-400' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Title */}
                <h3 className="font-heading font-black text-base sm:text-lg uppercase italic tracking-tight text-white group-hover:text-orange-400 transition-colors mb-1.5">
                  {game.namaPermainan}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3 font-medium">
                  {game.deskripsi}
                </p>

                {/* Meta details */}
                <div className="flex items-center gap-3 text-[11px] text-slate-500 flex-wrap font-bold">
                  <div className="flex items-center gap-1">
                    <Users2 className="w-3.5 h-3.5 text-orange-400" />
                    <span>{game.peserta.jumlah || '32 Siswa'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{formatDate(game.createdAt)}</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    title="Salin Permainan"
                    onClick={(e) => handleCopySingle(game, e)}
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors text-xs font-black uppercase tracking-wider flex items-center gap-1"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Salin</span>
                  </button>

                  <button
                    type="button"
                    title="Hapus Permainan"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm(`Hapus permainan "${game.namaPermainan}" dari riwayat?`)) {
                        onDeleteGame(game.id);
                        onShowToast('Permainan dihapus dari riwayat.', 'info');
                      }
                    }}
                    className="p-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition-colors text-xs font-black uppercase tracking-wider flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Hapus</span>
                  </button>
                </div>

                <div className="flex items-center gap-1 text-xs font-black uppercase tracking-wider text-orange-400 group-hover:translate-x-1 transition-transform">
                  <span>Lihat Detail</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
