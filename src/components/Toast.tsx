import React from 'react';
import { ToastMessage } from '../types';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none no-print">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-xl shadow-2xl border flex items-center justify-between gap-3 text-xs sm:text-sm font-black uppercase tracking-wider transition-all animate-slideUp ${
              isSuccess
                ? 'bg-slate-900 text-emerald-300 border-emerald-500/50 shadow-emerald-950/40'
                : isError
                ? 'bg-slate-900 text-rose-300 border-rose-500/50 shadow-rose-950/40'
                : 'bg-slate-900 text-orange-300 border-orange-500/50 shadow-orange-950/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 stroke-[2.5]" />}
              {isError && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 stroke-[2.5]" />}
              {!isSuccess && !isError && <Info className="w-5 h-5 text-orange-400 shrink-0 stroke-[2.5]" />}
              <span className="leading-snug not-italic">{toast.message}</span>
            </div>

            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
