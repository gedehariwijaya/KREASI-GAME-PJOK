import React, { useState } from 'react';
import { AreaCondition, LocationType } from '../types';
import { LOCATION_OPTIONS, AREA_CONDITIONS } from '../data/pjokOptions';
import { X, Users, MapPin, Sparkles } from 'lucide-react';

interface QuickAdjustModalProps {
  isOpen: boolean;
  type: 'students' | 'field' | null;
  onClose: () => void;
  initialStudents: number;
  initialLocation: LocationType;
  initialArea: AreaCondition;
  onApplyAdjustment: (newStudents?: number, newLocation?: LocationType, newArea?: AreaCondition) => void;
  isLoading: boolean;
}

export const QuickAdjustModal: React.FC<QuickAdjustModalProps> = ({
  isOpen,
  type,
  onClose,
  initialStudents,
  initialLocation,
  initialArea,
  onApplyAdjustment,
  isLoading,
}) => {
  const [students, setStudents] = useState(initialStudents || 32);
  const [location, setLocation] = useState<LocationType>(initialLocation || 'lapangan');
  const [area, setArea] = useState<AreaCondition>(initialArea || 'sedang');

  if (!isOpen || !type) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'students') {
      onApplyAdjustment(students, undefined, undefined);
    } else {
      onApplyAdjustment(undefined, location, area);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm no-print">
      <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-6 animate-scaleIn text-white">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-slate-950 flex items-center justify-center font-bold">
              {type === 'students' ? <Users className="w-5 h-5 stroke-[2.5]" /> : <MapPin className="w-5 h-5 stroke-[2.5]" />}
            </div>
            <div>
              <h3 className="font-heading font-black text-lg uppercase italic tracking-tight text-white">
                {type === 'students' ? 'Sesuaikan Siswa' : 'Sesuaikan Lapangan'}
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                AI akan merombak formasi tim & jalur bermain secara cerdas.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {type === 'students' ? (
            <div className="space-y-3">
              <label className="block text-xs font-black uppercase tracking-wider text-slate-300">
                Jumlah Peserta Didik Baru:
              </label>
              <div className="flex items-center gap-3 justify-center py-2">
                <button
                  type="button"
                  onClick={() => setStudents((prev) => Math.max(4, prev - 2))}
                  className="w-12 h-12 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-white font-black text-2xl flex items-center justify-center transition-colors"
                >
                  -
                </button>
                <div className="w-32 text-center">
                  <input
                    type="number"
                    min={4}
                    max={80}
                    value={students}
                    onChange={(e) => setStudents(parseInt(e.target.value) || 0)}
                    className="w-full text-center font-heading font-black text-3xl py-2 rounded-xl border border-slate-800 bg-slate-950 focus:bg-slate-900 text-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mt-1">Peserta Didik</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStudents((prev) => Math.min(80, prev + 2))}
                  className="w-12 h-12 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-white font-black text-2xl flex items-center justify-center transition-colors"
                >
                  +
                </button>
              </div>
              <p className="text-[11px] text-slate-400 text-center font-medium">
                AI akan merevisi pembagian kelompok dan solusi jika siswa ganjil.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
                  Pilih Lokasi Baru:
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value as LocationType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-sm font-bold text-white focus:ring-2 focus:ring-orange-500 focus:outline-none cursor-pointer"
                >
                  {LOCATION_OPTIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.icon} {loc.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1.5">
                  Kondisi Luas Area Baru:
                </label>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value as AreaCondition)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-sm font-bold text-white focus:ring-2 focus:ring-orange-500 focus:outline-none cursor-pointer"
                >
                  {AREA_CONDITIONS.map((cond) => (
                    <option key={cond.id} value={cond.id}>
                      {cond.label} — {cond.desc}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Modal Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 font-bold uppercase tracking-wider text-xs transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-heading font-black uppercase tracking-wider text-xs sm:text-sm shadow-md shadow-orange-500/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Menyesuaikan...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Terapkan</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
