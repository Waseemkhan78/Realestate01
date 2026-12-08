'use client';

import React, { useState } from 'react';
import {
  Building2,
  GitCompare,
  Sparkles,
  CalendarCheck,
  Menu,
  X,
  Activity,
} from 'lucide-react';
import { useMotionPreference } from '@/context/MotionContext';

interface NavbarProps {
  compareCount: number;
  onOpenCompare: () => void;
  onOpenBooking: () => void;
}

export function Navbar({ compareCount, onOpenCompare, onOpenBooking }: NavbarProps) {
  const { reducedMotion, toggleMotion } = useMotionPreference();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#hero-stage', label: '3D Stage' },
    { href: '#properties', label: 'Properties' },
    { href: '#roi-calculator', label: 'ROI Calculator' },
    { href: '#lead-pipeline', label: 'Lead Pipeline' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060913]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#hero-stage" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/30 bg-gradient-to-br from-amber-500/20 to-indigo-500/20 text-amber-400 shadow-lg shadow-amber-500/10">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-white">
              Aether<span className="text-amber-400">Estate</span>
            </span>
            <span className="ml-1.5 rounded bg-indigo-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-300">
              3D
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleMotion}
            title="Toggle 3D camera choreography and spring animations"
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-indigo-400/50 hover:text-white"
          >
            {reducedMotion ? (
              <>
                <Activity className="h-3.5 w-3.5 text-slate-400" />
                <span>Motion: Reduced</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>Motion: Full</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCompare}
            className="relative flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-400/50 hover:text-white"
          >
            <GitCompare className="h-3.5 w-3.5 text-emerald-400" />
            <span>Compare</span>
            <span className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/20 font-mono text-[10px] font-bold text-emerald-300">
              {compareCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-110 active:scale-[0.98]"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            <span>Book Private Tour</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg border border-white/10 p-2 text-slate-300 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="space-y-3 border-t border-white/10 bg-[#060913] px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={toggleMotion}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-slate-300"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>{reducedMotion ? 'Motion: Reduced' : 'Motion: Full'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCompare();
              }}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-slate-200"
            >
              <GitCompare className="h-3.5 w-3.5 text-emerald-400" />
              <span>Compare ({compareCount})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full rounded-xl bg-amber-400 py-2.5 text-center text-xs font-bold text-slate-950"
            >
              Book Private Tour
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
