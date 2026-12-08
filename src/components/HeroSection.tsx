'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building,
  Calendar,
  Compass,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { ScenePresetId } from '@/types';
import { SCENE_PRESETS } from '@/scene/ScenePresets';
import { SafeHeroCanvas } from '@/scene/SafeCanvas';
import { useMotionPreference } from '@/context/MotionContext';

interface HeroSectionProps {
  onOpenConsultation: () => void;
}

export function HeroSection({ onOpenConsultation }: HeroSectionProps) {
  const [activePresetId, setActivePresetId] = useState<ScenePresetId>('skyline');
  const { reducedMotion } = useMotionPreference();
  const activePreset = SCENE_PRESETS[activePresetId];

  const metrics = [
    { label: 'Active Developments', value: '$480M+', icon: Building },
    { label: 'Spatial Walkthroughs', value: '60 FPS CAD', icon: Compass },
    { label: 'Avg. Projected IRR', value: '14.8%', icon: TrendingUp },
  ];

  return (
    <section
      id="hero-stage"
      className="relative min-h-[88vh] w-full overflow-hidden border-b border-white/10 bg-[#060913]"
    >
      <div className="absolute inset-0 z-0">
        <SafeHeroCanvas preset={activePreset} />
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#060913]/95 via-[#060913]/65 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#060913] to-transparent" />

      <div className="relative z-20 mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-between px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl pt-4">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-slate-900/80 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-xs tracking-wide text-amber-300">
              LIVE PROCEDURAL 3D ARCHITECTURAL STAGE
            </span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.08 }}
            className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Spatial Real Estate for{' '}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-indigo-400 bg-clip-text text-transparent">
              Visionary Investors.
            </span>
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.14 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            Inspect volumetric massing, exploded floorplates, and live yield telemetry in real-time
            3D before breaking ground. Drag the stage to orbit or switch architectural typologies
            below.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#properties"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-amber-500/20 transition hover:brightness-110"
            >
              <span>Explore 3D Properties</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/75 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-indigo-400/50 hover:bg-slate-800/80"
            >
              <Calendar className="h-4 w-4 text-indigo-400" />
              <span>Schedule Consultation</span>
            </button>
          </motion.div>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:max-w-lg">
            {metrics.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/10 bg-slate-950/70 p-3.5 backdrop-blur-md"
                >
                  <Icon className="h-4 w-4 text-amber-400" />
                  <p className="mt-2 font-mono text-lg font-bold text-white sm:text-xl">
                    {m.value}
                  </p>
                  <p className="text-[11px] text-slate-400">{m.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-slate-950/80 p-3.5 backdrop-blur-xl lg:flex-row lg:items-center">
          <div className="flex items-center gap-2.5 px-2">
            <Layers className="h-4 w-4 text-indigo-400" />
            <div>
              <p className="text-xs font-semibold text-white">{activePreset.label}</p>
              <p className="text-[11px] text-slate-400">{activePreset.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(SCENE_PRESETS) as ScenePresetId[]).map((presetKey) => {
              const preset = SCENE_PRESETS[presetKey];
              const isSelected = presetKey === activePresetId;
              return (
                <button
                  key={presetKey}
                  type="button"
                  onClick={() => setActivePresetId(presetKey)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                      : 'border border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
