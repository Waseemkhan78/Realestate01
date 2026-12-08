'use client';

import React from 'react';
import { GitCompare, Trash2, X, CalendarCheck } from 'lucide-react';
import { Property } from '@/types';

interface ComparisonDrawerProps {
  selectedProperties: Property[];
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onRemoveProperty: (id: string) => void;
  onClearAll: () => void;
  onSelectForTour: (property: Property) => void;
}

export function ComparisonDrawer({
  selectedProperties,
  isModalOpen,
  onOpenModal,
  onCloseModal,
  onRemoveProperty,
  onClearAll,
  onSelectForTour,
}: ComparisonDrawerProps) {
  if (selectedProperties.length === 0) return null;

  const calcMonthlyEst = (price: number) => {
    const loan = price * 0.75;
    const r = 0.0625 / 12;
    const n = 360;
    return (loan * r) / (1 - Math.pow(1 + r, -n));
  };

  return (
    <>
      <div className="fixed bottom-4 left-1/2 z-30 w-[95%] max-w-4xl -translate-x-1/2 rounded-2xl border border-emerald-400/30 bg-[#091122]/90 p-3.5 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
              <GitCompare className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">
                Compare Portfolio Assets ({selectedProperties.length}/3)
              </p>
              <p className="text-[11px] text-slate-400">
                {selectedProperties.map((p) => p.name).join(' • ')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClearAll}
              className="rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={onOpenModal}
              disabled={selectedProperties.length < 2}
              className="rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {selectedProperties.length < 2 ? 'Select 1 More' : 'Compare Now'}
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="max-h-[90vh] w-full max-w-5xl overflow-auto rounded-3xl border border-white/15 bg-[#0a0f1d] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
                  INVESTMENT MATRIX
                </span>
                <h3 className="text-xl font-bold text-white">Side-by-Side Asset Comparison</h3>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                className="rounded-full border border-white/15 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-3 pr-4 font-mono text-slate-400">METRIC</th>
                    {selectedProperties.map((prop) => (
                      <th key={prop.id} className="min-w-[200px] px-4 py-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-bold text-white">{prop.name}</p>
                            <p className="font-normal text-slate-400">{prop.location}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveProperty(prop.id)}
                            title="Remove from comparison"
                            className="text-slate-500 hover:text-rose-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-200">
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-400">Offering Price</td>
                    {selectedProperties.map((p) => (
                      <td key={p.id} className="px-4 py-3.5 font-mono text-sm font-bold text-white">
                        ${p.price.toLocaleString()}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-400">Price / Sq.Ft.</td>
                    {selectedProperties.map((p) => (
                      <td key={p.id} className="px-4 py-3.5 font-mono">
                        ${Math.round(p.price / p.sqft).toLocaleString()} / sq.ft.
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-400">
                      Projected Cap Rate / ROI
                    </td>
                    {selectedProperties.map((p) => (
                      <td
                        key={p.id}
                        className="px-4 py-3.5 font-mono text-sm font-bold text-emerald-400"
                      >
                        {p.capRate.toFixed(1)}%
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-400">
                      Est. Monthly Debt Service (25% Down)
                    </td>
                    {selectedProperties.map((p) => (
                      <td key={p.id} className="px-4 py-3.5 font-mono text-amber-300">
                        ${Math.round(calcMonthlyEst(p.price)).toLocaleString()} / mo
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-400">Delivery Timeline</td>
                    {selectedProperties.map((p) => (
                      <td key={p.id} className="px-4 py-3.5">
                        {p.deliveryTimeline}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-400">Configuration</td>
                    {selectedProperties.map((p) => (
                      <td key={p.id} className="px-4 py-3.5">
                        {p.bedroomsOrUnits} ({p.sqft.toLocaleString()} sq.ft.)
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-400">Key Amenities</td>
                    {selectedProperties.map((p) => (
                      <td key={p.id} className="px-4 py-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {p.amenities.map((a) => (
                            <span
                              key={a}
                              className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-300"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 pr-4" />
                    {selectedProperties.map((p) => (
                      <td key={p.id} className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => {
                            onCloseModal();
                            onSelectForTour(p);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-slate-950 hover:brightness-110"
                        >
                          <CalendarCheck className="h-3.5 w-3.5" />
                          <span>Book Private Tour</span>
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
