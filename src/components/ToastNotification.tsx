'use client';

import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { ToastMessage } from '@/types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed right-4 top-20 z-50 flex w-80 flex-col gap-2.5">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="flex items-start justify-between gap-3 rounded-2xl border border-white/15 bg-slate-950/95 p-3.5 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-start gap-2.5">
            {t.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            )}
            <div>
              <p className="text-xs font-bold text-white">{t.title}</p>
              {t.description && (
                <p className="mt-0.5 text-[11px] text-slate-400">{t.description}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            className="text-slate-500 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
