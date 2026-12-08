'use client';

import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Property, PropertyCategory } from '@/types';
import { PropertyCard3D } from './PropertyCard3D';

interface PropertyGridProps {
  properties: Property[];
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onInspect3D: (property: Property) => void;
  onInquire: (property: Property) => void;
}

const CATEGORIES: Array<'All' | PropertyCategory> = [
  'All',
  'Penthouse',
  'Villa',
  'Commercial',
  'Master-Planned',
];

export function PropertyGrid({
  properties,
  compareIds,
  onToggleCompare,
  onInspect3D,
  onInquire,
}: PropertyGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PropertyCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'roi-desc'>(
    'featured'
  );

  const filteredProperties = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matches = properties.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const textMatch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query) ||
        p.highlights.some((h) => h.toLowerCase().includes(query));
      return catMatch && textMatch;
    });

    if (sortBy === 'price-asc') {
      return [...matches].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...matches].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'roi-desc') {
      return [...matches].sort((a, b) => b.capRate - a.capRate);
    }
    return matches;
  }, [properties, selectedCategory, searchQuery, sortBy]);

  return (
    <section id="properties" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
            CURATED PORTFOLIO
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Architectural & Institutional Assets
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Launch the live 3D CAD inspector to examine exploded floor elevations, or select up to
            3 properties for side-by-side yield comparison.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city, asset, feature..."
              className="w-60 rounded-xl border border-white/10 bg-slate-900/90 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-400 focus:border-amber-400/60 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/90 px-3 py-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort properties"
              className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none"
            >
              <option value="featured" className="bg-slate-900">
                Sort: Featured
              </option>
              <option value="roi-desc" className="bg-slate-900">
                Highest Cap Rate / ROI
              </option>
              <option value="price-desc" className="bg-slate-900">
                Price: High to Low
              </option>
              <option value="price-asc" className="bg-slate-900">
                Price: Low to High
              </option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'border border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filteredProperties.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-white/10 bg-slate-900/50 p-12 text-center">
          <p className="text-sm font-medium text-slate-300">
            No properties match your current filter criteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => (
            <PropertyCard3D
              key={property.id}
              property={property}
              isCompared={compareIds.includes(property.id)}
              onToggleCompare={onToggleCompare}
              onInspect3D={onInspect3D}
              onInquire={onInquire}
            />
          ))}
        </div>
      )}
    </section>
  );
}
