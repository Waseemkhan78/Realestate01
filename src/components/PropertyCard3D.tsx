'use client';

import React, { useRef, useState } from 'react';
import {
  Box,
  CheckSquare,
  MapPin,
  Maximize2,
  Send,
  Square,
  TrendingUp,
} from 'lucide-react';
import { Property } from '@/types';
import { useMotionPreference } from '@/context/MotionContext';

interface PropertyCard3DProps {
  property: Property;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
  onInspect3D: (property: Property) => void;
  onInquire: (property: Property) => void;
}

export function PropertyCard3D({
  property,
  isCompared,
  onToggleCompare,
  onInspect3D,
  onInquire,
}: PropertyCard3DProps) {
  const { reducedMotion } = useMotionPreference();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 7,
      rotateY: x * 7,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const statusStyles: Record<Property['status'], string> = {
    Available: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
    'Pre-Launch': 'border-amber-400/30 bg-amber-500/15 text-amber-300',
    Reserved: 'border-indigo-400/30 bg-indigo-500/15 text-indigo-300',
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 180ms ease-out',
      }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0f172a]/85 p-5 shadow-2xl backdrop-blur-xl transition-colors hover:border-amber-400/40"
    >
      <div>
        <div className="relative mb-4 h-40 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#060913] via-slate-900 to-indigo-950/60 p-4">
          <svg
            viewBox="0 0 260 120"
            className="h-full w-full opacity-85 transition-transform duration-500 group-hover:scale-105"
          >
            <defs>
              <linearGradient id={`grad-${property.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={property.blueprint.accentColor} stopOpacity="0.45" />
                <stop offset="100%" stopColor={property.blueprint.interiorGlow} stopOpacity="0.15" />
              </linearGradient>
            </defs>
            <path
              d="M20 95 L130 115 L240 95 L130 75 Z"
              fill="none"
              stroke="rgba(148,163,184,0.2)"
              strokeWidth="1"
            />
            {property.blueprint.archetype === 'tower' && (
              <>
                <rect
                  x="102"
                  y="14"
                  width="56"
                  height="86"
                  fill={`url(#grad-${property.id})`}
                  stroke={property.blueprint.accentColor}
                  strokeWidth="1.4"
                />
                <line x1="102" y1="35" x2="158" y2="35" stroke="rgba(255,255,255,0.3)" />
                <line x1="102" y1="56" x2="158" y2="56" stroke="rgba(255,255,255,0.3)" />
                <line x1="102" y1="77" x2="158" y2="77" stroke="rgba(255,255,255,0.3)" />
              </>
            )}
            {property.blueprint.archetype === 'villa' && (
              <>
                <rect
                  x="48"
                  y="56"
                  width="140"
                  height="34"
                  fill={`url(#grad-${property.id})`}
                  stroke={property.blueprint.accentColor}
                  strokeWidth="1.4"
                />
                <rect
                  x="76"
                  y="32"
                  width="136"
                  height="24"
                  fill="rgba(245,158,11,0.18)"
                  stroke="#fbbf24"
                  strokeWidth="1.4"
                />
              </>
            )}
            {property.blueprint.archetype === 'campus' && (
              <>
                <rect
                  x="44"
                  y="40"
                  width="74"
                  height="54"
                  fill={`url(#grad-${property.id})`}
                  stroke={property.blueprint.accentColor}
                  strokeWidth="1.4"
                />
                <rect
                  x="134"
                  y="28"
                  width="82"
                  height="66"
                  fill={`url(#grad-${property.id})`}
                  stroke="#34d399"
                  strokeWidth="1.4"
                />
              </>
            )}
          </svg>

          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                statusStyles[property.status]
              }`}
            >
              {property.status}
            </span>
            <span className="rounded-full border border-white/10 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
              {property.category}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleCompare(property.id)}
            className={`absolute right-3 top-3 flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md transition ${
              isCompared
                ? 'border-emerald-400/60 bg-emerald-500/25 text-emerald-200'
                : 'border-white/15 bg-slate-950/75 text-slate-300 hover:border-white/35'
            }`}
          >
            {isCompared ? (
              <CheckSquare className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Square className="h-3.5 w-3.5" />
            )}
            <span>Compare</span>
          </button>
        </div>

        <h3 className="text-lg font-bold text-white transition group-hover:text-amber-300">
          {property.name}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>{property.location}</span>
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-slate-950/60 p-3">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Valuation</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-white">
              ${(property.price / 1000000).toFixed(2)}M
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Est. Cap Rate</p>
            <p className="mt-0.5 flex items-center gap-1 font-mono text-sm font-bold text-emerald-400">
              <TrendingUp className="h-3.5 w-3.5" />
              {property.capRate.toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Area</p>
            <p className="mt-0.5 flex items-center gap-1 font-mono text-sm font-bold text-slate-200">
              <Maximize2 className="h-3 w-3 text-indigo-400" />
              {property.sqft.toLocaleString()}
            </p>
          </div>
        </div>

        <ul className="mt-4 space-y-1.5">
          {property.highlights.slice(0, 2).map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => onInspect3D(property)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-3 py-2.5 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/30 hover:text-white"
        >
          <Box className="h-3.5 w-3.5" />
          <span>Inspect in 3D</span>
        </button>
        <button
          type="button"
          onClick={() => onInquire(property)}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2.5 text-xs font-bold text-slate-950 transition hover:brightness-110"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Book Tour</span>
        </button>
      </div>
    </div>
  );
}
