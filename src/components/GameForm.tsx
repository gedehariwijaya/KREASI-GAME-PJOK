import React, { useState, useEffect } from 'react';
import {
  GameFormData,
  EducationLevel,
  GeneratorMode,
  StudentEnergy,
  StudentAbility,
  LocationType,
  AreaCondition,
  DurationOption,
} from '../types';
import {
  FASE_BY_JENJANG,
  MATERI_PJOK_LIST,
  ALAT_OPTIONS,
  ENERGY_OPTIONS,
  ABILITY_OPTIONS,
  LOCATION_OPTIONS,
  AREA_CONDITIONS,
  DURATION_OPTIONS,
  GOAL_SUGGESTIONS,
  GENERATOR_MODES,
} from '../data/pjokOptions';
import {
  GraduationCap,
  Users,
  MapPin,
  Clock,
  Sparkles,
  Layers,
  Wrench,
  Target,
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  Shuffle,
} from 'lucide-react';

interface GameFormProps {
  formData: GameFormData;
  setFormData: React.Dispatch<React.SetStateAction<GameFormData>>;
  onSubmit: () => void;
  isLoading: boolean;
}

export const GameForm: React.FC<GameFormProps> = ({
  formData,
  setFormData,
  onSubmit,
  isLoading,
}) => {
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [showManualMateri, setShowManualMateri] = useState(formData.materi === 'Aktivitas Lainnya');

  // Sync faseKelas whenever jenjang changes
  useEffect(() => {
    const availableFases = FASE_BY_JENJANG[formData.jenjang];
    const isCurrentFaseValid = availableFases.some((f) => f.value === formData.faseKelas);
    if (!isCurrentFaseValid && availableFases.length > 0) {
      setFormData((prev) => ({
        ...prev,
        faseKelas: availableFases[0].value,
      }));
    }
  }, [formData.jenjang, setFormData, formData.faseKelas]);

  // Handle equipment toggle
  const toggleEquipment = (eqName: string) => {
    setFormData((prev) => {
      const exists = prev.alatTerpilih.includes(eqName);
      if (exists) {
        return { ...prev, alatTerpilih: prev.alatTerpilih.filter((a) => a !== eqName) };
      } else {
        return { ...prev, alatTerpilih: [...prev.alatTerpilih, eqName] };
      }
    });
  };

  // Select all / clear all equipment helper
  const selectAllEquipment = () => {
    setFormData((prev) => ({
      ...prev,
      alatTerpilih: ALAT_OPTIONS.map((a) => a.name),
    }));
  };

  const clearAllEquipment = () => {
    setFormData((prev) => ({
      ...prev,
      alatTerpilih: [],
    }));
  };

  // Handle validation and submission
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];

    if (!formData.jenjang) {
      errors.push('Silakan pilih Jenjang Pendidikan terlebih dahulu.');
    }
    if (!formData.materi) {
      errors.push('Silakan pilih Materi PJOK terlebih dahulu.');
    }
    if (formData.materi === 'Aktivitas Lainnya' && (!formData.customMateri || !formData.customMateri.trim())) {
      errors.push('Silakan tuliskan nama materi aktivitas lainnya.');
    }
    if (!formData.jumlahSiswa || Number(formData.jumlahSiswa) < 1) {
      errors.push('Silakan masukkan jumlah peserta didik (minimal 1 siswa).');
    }
    if (!formData.lokasi) {
      errors.push('Silakan tentukan Lokasi Pembelajaran.');
    }
    if (!formData.durasi) {
      errors.push('Silakan pilih Durasi Pembelajaran.');
    }
    if (formData.mode === 'variasi' && (!formData.permainanAsal || !formData.permainanAsal.trim())) {
      errors.push('Pada Mode Variasi, silakan masukkan nama permainan asal (misal: "Estafet Bola").');
    }

    if (errors.length > 0) {
      setValidationErrors(errors);
      // Scroll to validation notice
      const notice = document.getElementById('validation-notice-banner');
      if (notice) {
        notice.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setValidationErrors([]);
    onSubmit();
  };

  const currentGoalSuggestions = GOAL_SUGGESTIONS[formData.materi] || [
    `Peserta didik mampu mempraktikkan keterampilan gerak fundamental dan kerja sama dalam materi ${formData.materi}.`,
  ];

  return (
    <form
      id="pjok-game-generator-form"
      onSubmit={handleFormSubmit}
      className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-5 sm:p-8 space-y-8 text-white"
    >
      {/* Form Header Info */}
      <div className="border-b border-slate-800 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-black uppercase italic tracking-tight text-white flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-orange-500 text-slate-950 flex items-center justify-center text-sm font-black not-italic">
                1
              </span>
              <span>Formulir Kebutuhan & Kondisi Pembelajaran</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider mt-1">
              Lengkapi kondisi faktual di sekolah Anda agar AI menghasilkan permainan yang 100% realistis dan aman.
            </p>
          </div>

          <div className="text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-xl bg-slate-950 text-orange-400 border border-slate-800 flex items-center gap-1.5">
            <span>Mode:</span>
            <span className="text-white font-black">
              {GENERATOR_MODES.find((m) => m.id === formData.mode)?.name || 'Game Cepat'}
            </span>
          </div>
        </div>
      </div>

      {/* Validation Error Banner */}
      {validationErrors.length > 0 && (
        <div
          id="validation-notice-banner"
          className="p-4 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-200 space-y-2 animate-shake"
        >
          <div className="flex items-center gap-2 font-black uppercase tracking-wide text-xs">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <span>Mohon lengkapi data input berikut:</span>
          </div>
          <ul className="list-disc list-inside text-xs space-y-1 text-rose-300 ml-2 font-medium">
            {validationErrors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Mode Variasi Extra Field */}
      {formData.mode === 'variasi' && (
        <div className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-orange-500/50 space-y-2">
          <div className="flex items-center gap-2">
            <Shuffle className="w-5 h-5 text-orange-400" />
            <label htmlFor="permainanAsal" className="font-heading font-black uppercase italic text-sm text-white">
              Nama Permainan yang Ingin Divariasikan <span className="text-rose-400">*</span>
            </label>
          </div>
          <p className="text-xs text-slate-400 font-medium">
            Masukkan permainan konvensional yang biasa Anda mainkan bersama siswa untuk dimodifikasi oleh AI.
          </p>
          <input
            id="permainanAsal"
            type="text"
            value={formData.permainanAsal || ''}
            onChange={(e) => setFormData((prev) => ({ ...prev, permainanAsal: e.target.value }))}
            placeholder="Contoh: Estafet Bola, Bentengan, Kucing dan Tikus, Gobak Sodor"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 font-medium focus:outline-none"
          />
        </div>
      )}

      {/* SEKSI 1: IDENTITAS PEMBELAJARAN */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-white font-heading font-black uppercase italic text-base sm:text-lg">
          <GraduationCap className="w-5 h-5 text-orange-500" />
          <h3>Identitas Pembelajaran</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Jenjang Pendidikan */}
          <div>
            <label htmlFor="jenjang-select" className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
              Jenjang Pendidikan <span className="text-rose-400">*</span>
            </label>
            <select
              id="jenjang-select"
              value={formData.jenjang}
              onChange={(e) => setFormData((prev) => ({ ...prev, jenjang: e.target.value as EducationLevel }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-sm font-bold focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-all"
            >
              <option value="SD">SD (Sekolah Dasar)</option>
              <option value="SMP">SMP (Sekolah Menengah Pertama)</option>
              <option value="SMA">SMA (Sekolah Menengah Atas)</option>
              <option value="SMK">SMK (Sekolah Menengah Kejuruan)</option>
            </select>
          </div>

          {/* Fase / Kelas */}
          <div>
            <label htmlFor="fase-select" className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
              Fase & Kelas (Kurikulum Merdeka) <span className="text-rose-400">*</span>
            </label>
            <select
              id="fase-select"
              value={formData.faseKelas}
              onChange={(e) => setFormData((prev) => ({ ...prev, faseKelas: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-sm font-bold focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-all"
            >
              {FASE_BY_JENJANG[formData.jenjang].map((fase) => (
                <option key={fase.value} value={fase.value}>
                  {fase.label}
                </option>
              ))}
            </select>
          </div>

          {/* Materi PJOK */}
          <div>
            <label htmlFor="materi-select" className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
              Materi Pembelajaran PJOK <span className="text-rose-400">*</span>
            </label>
            <select
              id="materi-select"
              value={formData.materi}
              onChange={(e) => {
                const val = e.target.value;
                setFormData((prev) => ({ ...prev, materi: val }));
                setShowManualMateri(val === 'Aktivitas Lainnya');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-sm font-bold focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-all"
            >
              {MATERI_PJOK_LIST.map((mat) => (
                <option key={mat} value={mat}>
                  {mat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Custom Materi Input if "Aktivitas Lainnya" */}
        {showManualMateri && (
          <div className="pt-1">
            <label htmlFor="custom-materi-input" className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
              Tuliskan Materi Spesifik / Custom: <span className="text-rose-400">*</span>
            </label>
            <input
              id="custom-materi-input"
              type="text"
              value={formData.customMateri || ''}
              onChange={(e) => setFormData((prev) => ({ ...prev, customMateri: e.target.value }))}
              placeholder="Contoh: Permainan Kasti Tradisional Sunda / Senam Poco-Poco / Woodball"
              className="w-full px-3.5 py-2.5 rounded-xl border border-orange-500/60 bg-slate-950 text-white text-sm font-medium focus:ring-1 focus:ring-orange-500 focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* SEKSI 2: KONDISI PESERTA DIDIK */}
      <div className="space-y-4 pt-4 border-t border-slate-800">
        <div className="flex items-center gap-2 text-white font-heading font-black uppercase italic text-base sm:text-lg">
          <Users className="w-5 h-5 text-orange-500" />
          <h3>Kondisi Peserta Didik</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Jumlah Siswa */}
          <div>
            <label htmlFor="jumlah-siswa-input" className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
              Jumlah Siswa di Kelas <span className="text-rose-400">*</span>
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                id="btn-decrement-students"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    jumlahSiswa: Math.max(4, (Number(prev.jumlahSiswa) || 32) - 2),
                  }))
                }
                className="w-10 h-10 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-white font-black flex items-center justify-center text-lg transition-colors cursor-pointer"
              >
                -
              </button>
              <div className="relative flex-1">
                <input
                  id="jumlah-siswa-input"
                  type="number"
                  min={4}
                  max={80}
                  value={formData.jumlahSiswa}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      jumlahSiswa: parseInt(e.target.value) || 0,
                    }))
                  }
                  className="w-full text-center font-heading font-black text-lg px-3 py-2 rounded-xl border border-slate-700 bg-slate-950 text-white focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
                />
                <span className="absolute right-3 top-2.5 text-[10px] uppercase font-bold text-slate-500">Siswa</span>
              </div>
              <button
                type="button"
                id="btn-increment-students"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    jumlahSiswa: Math.min(80, (Number(prev.jumlahSiswa) || 32) + 2),
                  }))
                }
                className="w-10 h-10 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-white font-black flex items-center justify-center text-lg transition-colors cursor-pointer"
              >
                +
              </button>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mt-1">
              AI akan menghitung formasi tim dan solusi jika jumlah ganjil.
            </p>
          </div>

          {/* Kondisi Energi Siswa */}
          <div className="md:col-span-2">
            <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
              Kondisi Energi Siswa Saat Ini
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ENERGY_OPTIONS.map((energy) => {
                const isSelected = formData.kondisiEnergi === energy.id;
                return (
                  <button
                    key={energy.id}
                    id={`energy-option-${energy.id}`}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, kondisiEnergi: energy.id }))}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-950 border-orange-500 ring-2 ring-orange-500/30 text-orange-400 font-bold shadow-lg'
                        : 'bg-slate-950/60 border-slate-800 hover:bg-slate-950 text-slate-400 font-medium'
                    }`}
                  >
                    <div className="text-lg mb-0.5">{energy.icon}</div>
                    <div className="text-xs font-bold leading-tight uppercase tracking-wider">{energy.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tingkat Kemampuan */}
        <div className="pt-2">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
            Tingkat Kemampuan Motorik Siswa
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {ABILITY_OPTIONS.map((ability) => {
              const isSelected = formData.tingkatKemampuan === ability.id;
              return (
                <button
                  key={ability.id}
                  id={`ability-option-${ability.id}`}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, tingkatKemampuan: ability.id }))}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 border-orange-500 ring-2 ring-orange-500/30 text-orange-400 shadow-lg'
                      : 'bg-slate-950/60 border-slate-800 hover:bg-slate-950 text-slate-400'
                  }`}
                >
                  <div className="text-xs font-bold uppercase tracking-wider">{ability.label}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">{ability.desc}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SEKSI 3: KONDISI PEMBELAJARAN */}
      <div className="space-y-4 pt-4 border-t border-slate-800">
        <div className="flex items-center gap-2 text-white font-heading font-black uppercase italic text-base sm:text-lg">
          <MapPin className="w-5 h-5 text-orange-500" />
          <h3>Kondisi Lokasi & Durasi Waktu</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Lokasi */}
          <div>
            <label htmlFor="lokasi-select" className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
              Lokasi Pembelajaran <span className="text-rose-400">*</span>
            </label>
            <select
              id="lokasi-select"
              value={formData.lokasi}
              onChange={(e) => setFormData((prev) => ({ ...prev, lokasi: e.target.value as LocationType }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-sm font-bold focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-all"
            >
              {LOCATION_OPTIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.icon} {loc.label}
                </option>
              ))}
            </select>
          </div>

          {/* Kondisi Luas Area */}
          <div>
            <label htmlFor="area-select" className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
              Kondisi Luas Area Lapangan <span className="text-rose-400">*</span>
            </label>
            <select
              id="area-select"
              value={formData.kondisiArea}
              onChange={(e) => setFormData((prev) => ({ ...prev, kondisiArea: e.target.value as AreaCondition }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-sm font-bold focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-all"
            >
              {AREA_CONDITIONS.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.label} — {area.desc}
                </option>
              ))}
            </select>
          </div>

          {/* Durasi */}
          <div>
            <label htmlFor="durasi-select" className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
              Total Durasi Permainan <span className="text-rose-400">*</span>
            </label>
            <select
              id="durasi-select"
              value={formData.durasi}
              onChange={(e) => setFormData((prev) => ({ ...prev, durasi: e.target.value as DurationOption }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-sm font-bold focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-all"
            >
              {DURATION_OPTIONS.map((dur) => (
                <option key={dur.value} value={dur.value}>
                  ⏱ {dur.label} ({dur.sub})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* SEKSI 4: ALAT YANG TERSEDIA */}
      <div className="space-y-4 pt-4 border-t border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-white font-heading font-black uppercase italic text-base sm:text-lg">
            <Wrench className="w-5 h-5 text-orange-500" />
            <h3>Alat yang Tersedia di Sekolah</h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
            <button
              type="button"
              id="btn-select-all-tools"
              onClick={selectAllEquipment}
              className="text-orange-400 hover:text-orange-300 cursor-pointer underline"
            >
              Pilih Semua
            </button>
            <span className="text-slate-600">|</span>
            <button
              type="button"
              id="btn-clear-all-tools"
              onClick={clearAllEquipment}
              className="text-slate-400 hover:text-white cursor-pointer underline"
            >
              Kosongkan
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-400 font-medium">
          Centang alat yang benar-benar ada di gudang olahraga Anda. AI tidak akan menambahkan alat fiktif di luar pilihan ini.
        </p>

        {/* Checkbox Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {ALAT_OPTIONS.map((alat) => {
            const isChecked = formData.alatTerpilih.includes(alat.name);
            return (
              <button
                key={alat.id}
                id={`tool-checkbox-${alat.id}`}
                type="button"
                onClick={() => toggleEquipment(alat.name)}
                className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 cursor-pointer select-none ${
                  isChecked
                    ? 'bg-slate-950 border-orange-500 ring-2 ring-orange-500/30 text-white font-bold shadow-lg'
                    : 'bg-slate-950/60 border-slate-800 hover:bg-slate-950 text-slate-400 font-medium'
                }`}
              >
                <span className="text-xl shrink-0" role="img" aria-label={alat.name}>
                  {alat.icon}
                </span>
                <span className="text-xs leading-tight flex-1">{alat.name}</span>
                <div
                  className={`w-4 h-4 rounded-md flex items-center justify-center text-[10px] shrink-0 border ${
                    isChecked ? 'bg-orange-500 border-orange-500 text-slate-950 font-black' : 'border-slate-700 bg-slate-900'
                  }`}
                >
                  {isChecked ? '✓' : ''}
                </div>
              </button>
            );
          })}
        </div>

        {/* Alat Lainnya */}
        <div className="pt-1">
          <label htmlFor="alat-lainnya-input" className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
            Alat Lainnya (Opsional / Spesifik):
          </label>
          <input
            id="alat-lainnya-input"
            type="text"
            value={formData.alatLainnya}
            onChange={(e) => setFormData((prev) => ({ ...prev, alatLainnya: e.target.value }))}
            placeholder="Contoh: 10 Kardus bekas, 5 bilah bambu, 4 bola spons mini"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-sm font-medium focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
          />
        </div>
      </div>

      {/* SEKSI 5: TUJUAN PEMBELAJARAN */}
      <div className="space-y-4 pt-4 border-t border-slate-800">
        <div className="flex items-center gap-2 text-white font-heading font-black uppercase italic text-base sm:text-lg">
          <Target className="w-5 h-5 text-orange-500" />
          <h3>Tujuan Pembelajaran (TP)</h3>
        </div>

        <p className="text-xs text-slate-400 font-medium">
          Masukkan TP dari modul ajar Anda, atau klik rekomendasi cepat di bawah:
        </p>

        <textarea
          id="tujuan-pembelajaran-input"
          rows={3}
          value={formData.tujuanPembelajaran}
          onChange={(e) => setFormData((prev) => ({ ...prev, tujuanPembelajaran: e.target.value }))}
          placeholder="Contoh: Peserta didik mampu menerapkan variasi gerak passing dan dribbling dalam permainan bola basket dengan koordinasi yang baik serta menunjukkan sportivitas."
          className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-950 text-white text-sm font-medium focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none leading-relaxed"
        />

        {/* Suggestion Chips */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
            💡 Rekomendasi TP Cepat untuk materi &ldquo;{formData.materi}&rdquo;:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {currentGoalSuggestions.map((suggestion, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, tujuanPembelajaran: suggestion }))}
                className="text-left text-xs bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white px-3 py-1.5 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer"
              >
                &ldquo;{suggestion}&rdquo;
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SEKSI 6: TOMBOL UTAMA GENERATE */}
      <div className="pt-6 border-t border-slate-800">
        <button
          id="btn-submit-generate-game"
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 sm:py-5 px-6 rounded-xl font-heading font-black text-lg sm:text-xl uppercase tracking-widest text-slate-950 shadow-2xl flex items-center justify-center gap-3 transition-all cursor-pointer ${
            isLoading
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-90'
              : 'bg-orange-500 hover:bg-orange-400 shadow-orange-500/25 active:scale-[0.99]'
          }`}
        >
          {isLoading ? (
            <div className="flex items-center gap-3 text-white">
              <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
              <span className="text-sm sm:text-base font-black uppercase tracking-wider">
                🤖 AI sedang merancang permainan PJOK yang sesuai dengan kondisi Anda...
              </span>
            </div>
          ) : (
            <>
              <Sparkles className="w-6 h-6 text-slate-950 fill-slate-950 animate-pulse" />
              <span>✨ BUATKAN PERMAINAN SAYA</span>
            </>
          )}
        </button>

        {isLoading && (
          <div className="mt-3 text-center">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider animate-pulse">
              Sedang menganalisis pembagian pos, alokasi waktu ({formData.durasi} mnt), keselamatan, dan diferensiasi materi...
            </p>
          </div>
        )}
      </div>
    </form>
  );
};
