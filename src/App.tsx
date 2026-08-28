/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  GameFormData,
  PJOKGame,
  ToastMessage,
  GeneratorMode,
  LocationType,
  AreaCondition,
} from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ModeSelector } from './components/ModeSelector';
import { GameForm } from './components/GameForm';
import { GameResultView } from './components/GameResultView';
import { GameHistoryView } from './components/GameHistoryView';
import { TeacherGuideModal } from './components/TeacherGuideModal';
import { QuickAdjustModal } from './components/QuickAdjustModal';
import { ToastContainer } from './components/Toast';
import { Footer } from './components/Footer';
import {
  loadSavedGames,
  addGameToStorage,
  toggleFavoriteInStorage,
  deleteGameFromStorage,
} from './utils/formatters';
import { generateFallbackGame } from './utils/fallbackGenerator';

export default function App() {
  const [activeTab, setActiveTab] = useState<'generator' | 'history' | 'guide'>('generator');
  const [savedGames, setSavedGames] = useState<PJOKGame[]>([]);
  const [currentGame, setCurrentGame] = useState<PJOKGame | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Quick adjust modal state
  const [adjustModal, setAdjustModal] = useState<{
    isOpen: boolean;
    type: 'students' | 'field' | null;
  }>({
    isOpen: false,
    type: null,
  });

  // Form State
  const [formData, setFormData] = useState<GameFormData>({
    mode: 'cepat',
    jenjang: 'SMA',
    faseKelas: 'Fase E (Kelas 10)',
    materi: 'Permainan Invasi',
    customMateri: '',
    jumlahSiswa: 32,
    kondisiEnergi: 'energi_normal',
    tingkatKemampuan: 'campuran',
    lokasi: 'lapangan',
    kondisiArea: 'sedang',
    durasi: '30',
    alatTerpilih: ['Bola (Sepak/Voli/Basket/Kecil)', 'Cone / Kerucut', 'Peluit / Stopwatch', 'Marker / Garis Pembatas'],
    alatLainnya: '',
    tujuanPembelajaran: 'Peserta didik mampu menerapkan taktik passing dan membuka ruang dalam permainan invasi beregu dengan penuh sportivitas.',
    permainanAsal: '',
  });

  // Load saved games on mount
  useEffect(() => {
    const loaded = loadSavedGames();
    setSavedGames(loaded);
  }, []);

  // Toast Helper
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const newToast: ToastMessage = {
      id: 'toast_' + Date.now() + '_' + Math.random().toString(36).substring(2, 5),
      message,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Generate Game Handler
  const handleGenerateGame = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/generate-game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Gagal menghubungi AI server.');
      }

      const result: PJOKGame = await response.json();
      if (!result.namaPermainan) {
        throw new Error('Format respon AI tidak valid.');
      }

      setCurrentGame(result);
      const updatedList = addGameToStorage(result);
      setSavedGames(updatedList);
      showToast('✨ Permainan PJOK berhasil dibuat!', 'success');

      // Scroll to game result
      setTimeout(() => {
        const resultElement = document.getElementById('generated-pjok-game-card');
        if (resultElement) {
          resultElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } catch (err: any) {
      console.warn('AI API failed or fallback triggered:', err);
      // Seamless reliable fallback generator
      const fallbackResult = generateFallbackGame(formData);
      setCurrentGame(fallbackResult);
      const updatedList = addGameToStorage(fallbackResult);
      setSavedGames(updatedList);
      showToast('✨ Permainan PJOK siap digunakan!', 'success');

      setTimeout(() => {
        const resultElement = document.getElementById('generated-pjok-game-card');
        if (resultElement) {
          resultElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } finally {
      setIsLoading(false);
    }
  };

  // AI Adaptations (New Variation / More Challenging / Easier)
  const handleRegenerateVariation = async (type: 'new_variation' | 'more_challenging' | 'easier') => {
    if (!currentGame) return;
    setIsRegenerating(true);

    let promptModifier = '';
    if (type === 'more_challenging') {
      promptModifier = 'Tingkatkan kompleksitas permainan: buat aturan lebih ketat, percepat tempo, tambahkan defender aktif atau batasan waktu aksi.';
    } else if (type === 'easier') {
      promptModifier = 'Sederhanakan permainan: perbesar zona aman, minimalkan kontak, beri waktu lebih longgar untuk keberhasilan gerak.';
    } else {
      promptModifier = 'Rancang variasi permainan yang benar-benar baru dengan konsep dan alur berbeda namun tetap materi dan alat yang sama.';
    }

    const payload = {
      ...formData,
      adaptationPrompt: promptModifier,
    };

    try {
      const response = await fetch('/api/generate-game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Failed to adapt');
      const result: PJOKGame = await response.json();
      setCurrentGame(result);
      const updatedList = addGameToStorage(result);
      setSavedGames(updatedList);
      showToast(
        type === 'more_challenging'
          ? '🔥 Permainan berhasil dibuat lebih menantang!'
          : type === 'easier'
          ? '🙂 Permainan berhasil disederhanakan!'
          : '🔄 Variasi baru berhasil dibuat!',
        'success'
      );
    } catch {
      // Fallback adaptation
      const adapted = generateFallbackGame(formData, type);
      setCurrentGame(adapted);
      const updatedList = addGameToStorage(adapted);
      setSavedGames(updatedList);
      showToast('Permainan berhasil diperbarui!', 'success');
    } finally {
      setIsRegenerating(false);
    }
  };

  // Apply Quick Adjustment (Student Count / Field Location)
  const handleApplyAdjustment = async (
    newStudents?: number,
    newLocation?: LocationType,
    newArea?: AreaCondition
  ) => {
    const updatedForm = { ...formData };
    if (newStudents !== undefined) updatedForm.jumlahSiswa = newStudents;
    if (newLocation !== undefined) updatedForm.lokasi = newLocation;
    if (newArea !== undefined) updatedForm.kondisiArea = newArea;

    setFormData(updatedForm);
    setAdjustModal({ isOpen: false, type: null });

    setIsRegenerating(true);
    try {
      const response = await fetch('/api/generate-game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedForm),
      });

      if (!response.ok) throw new Error('Adaptation error');
      const result: PJOKGame = await response.json();
      setCurrentGame(result);
      const updatedList = addGameToStorage(result);
      setSavedGames(updatedList);
      showToast('✓ Kondisi berhasil disesuaikan!', 'success');
    } catch {
      const adapted = generateFallbackGame(updatedForm);
      setCurrentGame(adapted);
      const updatedList = addGameToStorage(adapted);
      setSavedGames(updatedList);
      showToast('✓ Kondisi berhasil disesuaikan!', 'success');
    } finally {
      setIsRegenerating(false);
    }
  };

  // Favorite toggle
  const handleToggleFavorite = (gameId: string) => {
    const updated = toggleFavoriteInStorage(gameId);
    setSavedGames(updated);
    if (currentGame && currentGame.id === gameId) {
      setCurrentGame({ ...currentGame, isFavorite: !currentGame.isFavorite });
    }
    showToast('Status favorit diperbarui.', 'info');
  };

  // Delete game from history
  const handleDeleteGame = (gameId: string) => {
    const updated = deleteGameFromStorage(gameId);
    setSavedGames(updated);
    if (currentGame && currentGame.id === gameId) {
      setCurrentGame(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between text-slate-50">
      {/* Toast Notification Layer */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        savedCount={savedGames.length}
        aiStatus={isLoading || isRegenerating ? 'loading' : 'ready'}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1 w-full">
        {activeTab === 'generator' && (
          <div className="space-y-8">
            {/* Hero Section */}
            {!currentGame && (
              <HeroSection
                onQuickStart={() => {
                  setFormData((prev) => ({ ...prev, mode: 'cepat' }));
                  const formElement = document.getElementById('pjok-game-generator-form');
                  if (formElement) {
                    formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              />
            )}

            {/* Mode Selector */}
            <ModeSelector
              selectedMode={formData.mode}
              onSelectMode={(mode) => setFormData((prev) => ({ ...prev, mode }))}
            />

            {/* If a game is generated, show Result View, otherwise show Form */}
            {currentGame ? (
              <GameResultView
                game={currentGame}
                onBackToForm={() => {
                  setCurrentGame(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onRegenerateVariation={handleRegenerateVariation}
                onOpenAdjustStudents={() =>
                  setAdjustModal({ isOpen: true, type: 'students' })
                }
                onOpenAdjustField={() =>
                  setAdjustModal({ isOpen: true, type: 'field' })
                }
                onToggleFavorite={handleToggleFavorite}
                isRegenerating={isRegenerating}
                onShowToast={showToast}
              />
            ) : (
              <GameForm
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleGenerateGame}
                isLoading={isLoading}
              />
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <GameHistoryView
            savedGames={savedGames}
            onSelectGame={(game) => {
              setCurrentGame(game);
              setActiveTab('generator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDeleteGame={handleDeleteGame}
            onToggleFavorite={handleToggleFavorite}
            onShowToast={showToast}
            onStartNew={() => {
              setCurrentGame(null);
              setActiveTab('generator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'guide' && (
          <TeacherGuideModal onBackToGenerator={() => setActiveTab('generator')} />
        )}
      </main>

      {/* Quick Adjust Modal */}
      <QuickAdjustModal
        isOpen={adjustModal.isOpen}
        type={adjustModal.type}
        onClose={() => setAdjustModal({ isOpen: false, type: null })}
        initialStudents={formData.jumlahSiswa}
        initialLocation={formData.lokasi}
        initialArea={formData.kondisiArea}
        onApplyAdjustment={handleApplyAdjustment}
        isLoading={isRegenerating}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
