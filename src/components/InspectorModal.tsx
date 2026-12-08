'use client';

import React, { useState } from 'react';
import {
  Box,
  CalendarCheck,
  Eye,
  Layers,
  MapPin,
  Moon,
  RotateCw,
  Sun,
  X,
} from 'lucide-react';
import { Property } from '@/types';
import { SafeInspectorCanvas } from '@/scene/SafeCanvas';

interface InspectorModalProps {
  property: Property | null;
  onClose: () => void;
  onRequestTour: (property: Property) => void;
}

export function InspectorModal({ property, onClose, onRequestTour }: InspectorModalProps) {
  const [autoRotateSpeed, setAutoRotateSpeed] = useState(0.35);
  const [explodeFactor, setExplodeFactor] = useState(0);
  const [fov, setFov] = useState(45);
  const [lightingMode, setLightingMode] = useState<'twilight' | 'day'>('twilight');
  const [wireframeOverlay, setWireframeOverlay] = useState(false);

  if (!property) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6">
      <div className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0a0f1d] shadow-2xl lg:flex-row">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close 3D Inspector"
          className="absolute right-4 top-4 z-30 rounded-full border border-white/15 bg-slate-950/80 p-2 text-slate-300 transition hover:border-white/40 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-[360px] w-full bg-[#060913] lg:h-auto lg:w-3/5">
          <SafeInspectorCanvas
            property={property}
            autoRotateSpeed={autoRotateSpeed}
            explodeFactor={explodeFactor}
            fov={fov}
            lightingMode={lightingMode}
            wireframeOverlay={wireframeOverlay}
          />

          <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-white/10 bg-slate-950/80 px-3.5 py-2 backdrop-blur-md">
            <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
              INTERACTIVE SPATIAL MODEL • DRAG TO ORBIT / SCROLL TO ZOOM
            </p>
            <p className="text-xs font-semibold text-white">
              {property.blueprint.tiers} Structural Tiers • {property.sqft.toLocaleString()} Sq.Ft.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col justify-between overflow-y-auto border-t border-white/10 p-6 lg:w-2/5 lg:border-l lg:border-t-0">
          <div>
            <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-300">
              {property.category} • {property.status}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-white">{property.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              <span>{property.location}</span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-300">{property.description}</p>

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-slate-900/70 p-3">
              <div>
                <p className="text-[10px] text-slate-400">Offering Price</p>
                <p className="font-mono text-sm font-bold text-white">
                  ${(property.price / 1000000).toFixed(2)}M
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400">Cap Rate</p>
                <p className="font-mono text-sm font-bold text-emerald-400">
                  {property.capRate}%
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400">Delivery</p>
                <p className="font-mono text-xs font-semibold text-slate-200">
                  {property.deliveryTimeline}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                3D Viewport & Blueprint Controls
              </p>

              <div>
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <Layers className="h-3.5 w-3.5 text-indigo-400" />
                    Exploded Floor Spacing
                  </span>
                  <span className="font-mono text-amber-300">
                    {Math.round(explodeFactor * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={explodeFactor}
                  onChange={(e) => setExplodeFactor(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-amber-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <RotateCw className="h-3.5 w-3.5 text-indigo-400" />
                    Turntable Orbit Speed
                  </span>
                  <span className="font-mono text-slate-300">{autoRotateSpeed.toFixed(2)}x</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1.5}
                  step={0.05}
                  value={autoRotateSpeed}
                  onChange={(e) => setAutoRotateSpeed(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-indigo-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <Eye className="h-3.5 w-3.5 text-indigo-400" />
                    Lens Field of View (FOV)
                  </span>
                  <span className="font-mono text-slate-300">{fov}°</span>
                </div>
                <input
                  type="range"
                  min={35}
                  max={75}
                  step={1}
                  value={fov}
                  onChange={(e) => setFov(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setLightingMode((prev) => (prev === 'twilight' ? 'day' : 'twilight'))
                  }
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-slate-900 py-2 text-xs font-medium text-slate-200 hover:border-amber-400/50"
                >
                  {lightingMode === 'twilight' ? (
                    <>
                      <Moon className="h-3.5 w-3.5 text-indigo-400" />
                      <span>Twilight Mode</span>
                    </>
                  ) : (
                    <>
                      <Sun className="h-3.5 w-3.5 text-amber-400" />
                      <span>Daylight Studio</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setWireframeOverlay((prev) => !prev)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-medium transition ${
                    wireframeOverlay
                      ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                      : 'border-white/10 bg-slate-900 text-slate-200 hover:border-white/30'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  <span>CAD Wireframe</span>
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onRequestTour(property)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-3.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-110"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Request Tour for This Property</span>
          </button>
        </div>
      </div>
    </div>
  );
}
