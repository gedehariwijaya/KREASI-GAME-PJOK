import { PJOKGame } from '../types';

export function formatGameToText(game: PJOKGame): string {
  return `=====================================================
🎮 KREASI GAME PJOK — AI Generator Permainan Guru PJOK
=====================================================

📌 NAMA PERMAINAN:
${game.namaPermainan}

💡 DESKRIPSI SINGKAT:
${game.deskripsi}

🎯 TUJUAN PEMBELAJARAN:
${game.tujuan}

🧠 KOMPETENSI YANG DIKEMBANGKAN:
${game.kompetensi.map((k) => `• ${k}`).join('\n')}

👥 PESERTA:
• Jumlah: ${game.peserta.jumlah}
• Pembagian: ${game.peserta.kelompok} (${game.peserta.anggota})
${game.peserta.solusiGanjil ? `• Solusi Siswa Ganjil: ${game.peserta.solusiGanjil}` : ''}

🧰 ALAT DAN BAHAN:
${game.alat.map((a) => `• ${a}`).join('\n')}

🏟 AREA BERMAIN:
${game.area}

⏱ DURASI PEMBELAJARAN (${game.durasi.total || ''}):
• Persiapan & Pemanasan: ${game.durasi.persiapan}
• Permainan Inti: ${game.durasi.permainan}
• Refleksi & Pendinginan: ${game.durasi.refleksi}

▶ PERSIAPAN:
${game.persiapan.map((p, i) => `${i + 1}. ${p}`).join('\n')}

🎮 CARA BERMAIN:
${game.caraBermain.map((c, i) => `${i + 1}. ${c}`).join('\n')}

📜 ATURAN PERMAINAN:
${game.aturan.map((a, i) => `${i + 1}. ${a}`).join('\n')}

🏆 SISTEM POIN / PENILAIAN:
${game.sistemPoin.map((sp) => `• ${sp.aktivitas} : ${sp.poin} Poin`).join('\n')}

🔄 VARIASI PERMAINAN (3 TINGKAT):
${game.variasi.mudah}
${game.variasi.sedang}
${game.variasi.tantangan}

♿ PENYESUAIAN & DIFERENSIASI:
${game.penyesuaian.map((p) => `• ${p}`).join('\n')}

🛡 CATATAN KEAMANAN (Status: ${game.keamanan.status}):
${game.keamanan.catatan.map((k) => `• ${k}`).join('\n')}

🧠 PERTANYAAN REFLEKSI:
${game.refleksi.join('\n')}

-----------------------------------------------------
Dibuat dengan Aplikasi KREASI GAME PJOK © 2026
"Masukkan Kondisinya. AI Ciptakan Permainannya."
=====================================================`;
}

const STORAGE_KEY = 'kreasi_game_pjok_history_v1';

export function loadSavedGames(): PJOKGame[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch (err) {
    console.error('Failed to load saved games from LocalStorage:', err);
    return [];
  }
}

export function saveGamesToStorage(games: PJOKGame[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
    return true;
  } catch (err) {
    console.error('Failed to save games to LocalStorage:', err);
    return false;
  }
}

export function addGameToStorage(newGame: PJOKGame): PJOKGame[] {
  try {
    const current = loadSavedGames();
    // Cek jika sudah ada game dengan ID sama
    const filtered = current.filter((g) => g.id !== newGame.id);
    const updated = [newGame, ...filtered];
    // Batasi histori hingga 50 permainan
    const trimmed = updated.slice(0, 50);
    saveGamesToStorage(trimmed);
    return trimmed;
  } catch (err) {
    console.error('Error adding game to storage:', err);
    return [newGame];
  }
}

export function toggleFavoriteInStorage(gameId: string): PJOKGame[] {
  try {
    const current = loadSavedGames();
    const updated = current.map((g) => (g.id === gameId ? { ...g, isFavorite: !g.isFavorite } : g));
    saveGamesToStorage(updated);
    return updated;
  } catch (err) {
    console.error('Error toggling favorite:', err);
    return [];
  }
}

export function deleteGameFromStorage(gameId: string): PJOKGame[] {
  try {
    const current = loadSavedGames();
    const updated = current.filter((g) => g.id !== gameId);
    saveGamesToStorage(updated);
    return updated;
  } catch (err) {
    console.error('Error deleting game from storage:', err);
    return [];
  }
}
