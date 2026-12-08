'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { ScenePreset, Property } from '@/types';

function GlassCanvasSkeleton({ label = 'Initializing Spatial 3D Stage...' }: { label?: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#060913] text-slate-300">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 animate-ping rounded-full border border-indigo-500/40" />
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
      </div>
      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-slate-400">{label}</p>
    </div>
  );
}

const DynamicHeroScene = dynamic(() => import('./HeroArchitecturalScene'), {
  ssr: false,
  loading: () => <GlassCanvasSkeleton label="Loading Architectural Viewport..." />,
});

const DynamicInspectorScene = dynamic(() => import('./PropertyInspectorScene'), {
  ssr: false,
  loading: () => <GlassCanvasSkeleton label="Calibrating 3D CAD Blueprint..." />,
});

export function SafeHeroCanvas({ preset }: { preset: ScenePreset }) {
  return <DynamicHeroScene preset={preset} />;
}

export function SafeInspectorCanvas(props: {
  property: Property;
  autoRotateSpeed: number;
  explodeFactor: number;
  fov: number;
  lightingMode: 'twilight' | 'day';
  wireframeOverlay: boolean;
}) {
  return <DynamicInspectorScene {...props} />;
}
