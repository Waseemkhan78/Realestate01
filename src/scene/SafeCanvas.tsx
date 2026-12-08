'use client';

import dynamic from 'next/dynamic';
import React, { Component, ErrorInfo, ReactNode } from 'react';
import { ScenePreset, Property } from '@/types';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackLabel?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('3D Canvas fallback triggered:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#060913] p-6 text-center text-slate-300">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
            3D Viewport Fallback Mode
          </p>
          <p className="mt-2 max-w-md text-xs text-slate-400">
            {this.props.fallbackLabel ||
              'Interactive WebGL scene could not initialize on this device/browser.'}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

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
  return (
    <CanvasErrorBoundary fallbackLabel="Architectural hero 3D preview is unavailable in this session.">
      <DynamicHeroScene preset={preset} />
    </CanvasErrorBoundary>
  );
}

export function SafeInspectorCanvas(props: {
  property: Property;
  autoRotateSpeed: number;
  explodeFactor: number;
  fov: number;
  lightingMode: 'twilight' | 'day';
  wireframeOverlay: boolean;
}) {
  return (
    <CanvasErrorBoundary fallbackLabel="3D property inspector is unavailable in this session.">
      <DynamicInspectorScene {...props} />
    </CanvasErrorBoundary>
  );
}
