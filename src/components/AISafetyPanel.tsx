import React from 'react';
import { KeamananInfo } from '../types';
import { ShieldCheck, AlertTriangle, CheckCircle, Info, ShieldAlert } from 'lucide-react';

interface AISafetyPanelProps {
  keamanan: KeamananInfo;
}

export const AISafetyPanel: React.FC<AISafetyPanelProps> = ({ keamanan }) => {
  const isSafe = keamanan.status === 'Aman';

  return (
    <div
      id="ai-safety-check-panel"
      className={`rounded-2xl border p-5 sm:p-6 transition-all ${
        isSafe
          ? 'bg-slate-950 border-emerald-500/40 text-slate-100'
          : 'bg-slate-950 border-amber-500/40 text-slate-100'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              isSafe ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950'
            }`}
          >
            {isSafe ? <ShieldCheck className="w-6 h-6 stroke-[2.5]" /> : <ShieldAlert className="w-6 h-6 stroke-[2.5]" />}
          </div>
          <div>
            <h3 className="font-heading font-black text-base sm:text-lg uppercase italic tracking-tight text-white flex items-center gap-2">
              <span>🛡 AI Safety Check</span>
              <span
                id="safety-status-badge"
                className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full not-italic inline-flex items-center gap-1 ${
                  isSafe
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                    : 'bg-amber-950 text-amber-300 border border-amber-700'
                }`}
              >
                {isSafe ? '🟢 Aman' : '🟡 Perlu Penyesuaian'}
              </span>
            </h3>
            <p className="text-xs text-slate-400 font-medium">
              Evaluasi otomatis parameter risiko cedera & keselamatan aktivitas fisik siswa
            </p>
          </div>
        </div>

        {keamanan.skorKeamanan && (
          <div className="text-right">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">
              Skor Keselamatan
            </span>
            <span
              className={`font-heading font-black text-2xl sm:text-3xl ${
                isSafe ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {keamanan.skorKeamanan}/100
            </span>
          </div>
        )}
      </div>

      {/* Evaluasi Parametrik Grid */}
      {keamanan.evaluasi && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4 text-xs">
          <div className="bg-slate-900 rounded-xl p-2.5 border border-slate-800">
            <span className="text-slate-500 font-bold block text-[9px] uppercase tracking-wider">Kepadatan Siswa</span>
            <span className="font-bold text-slate-200">{keamanan.evaluasi.kepadatanSiswa}</span>
          </div>
          <div className="bg-slate-900 rounded-xl p-2.5 border border-slate-800">
            <span className="text-slate-500 font-bold block text-[9px] uppercase tracking-wider">Luas Area Lapangan</span>
            <span className="font-bold text-slate-200">{keamanan.evaluasi.luasArea}</span>
          </div>
          <div className="bg-slate-900 rounded-xl p-2.5 border border-slate-800">
            <span className="text-slate-500 font-bold block text-[9px] uppercase tracking-wider">Risiko Tabrakan</span>
            <span className="font-bold text-slate-200">{keamanan.evaluasi.risikoTabrakan}</span>
          </div>
          <div className="bg-slate-900 rounded-xl p-2.5 border border-slate-800">
            <span className="text-slate-500 font-bold block text-[9px] uppercase tracking-wider">Intensitas Aktivitas</span>
            <span className="font-bold text-slate-200">{keamanan.evaluasi.intensitasAktivitas}</span>
          </div>
          <div className="bg-slate-900 rounded-xl p-2.5 border border-slate-800">
            <span className="text-slate-500 font-bold block text-[9px] uppercase tracking-wider">Kesesuaian Alat</span>
            <span className="font-bold text-slate-200">{keamanan.evaluasi.kesesuaianAlat}</span>
          </div>
          <div className="bg-slate-900 rounded-xl p-2.5 border border-slate-800">
            <span className="text-slate-500 font-bold block text-[9px] uppercase tracking-wider">Kesesuaian Usia</span>
            <span className="font-bold text-slate-200">{keamanan.evaluasi.kesesuaianUsia}</span>
          </div>
        </div>
      )}

      {/* Catatan Keselamatan & Mitigasi */}
      <div className="space-y-1.5">
        <h4 className="text-xs font-black uppercase tracking-wider text-orange-400 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-orange-400" />
          <span>Rekomendasi Keselamatan & Prosedur Guru:</span>
        </h4>
        <ul className="space-y-1.5">
          {keamanan.catatan.map((note, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
              <span className="text-orange-500 font-black shrink-0 mt-0.5">•</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
