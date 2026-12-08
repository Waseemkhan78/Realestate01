'use client';

import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Download,
  Edit3,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { Lead, LeadStage } from '@/types';

interface CrmPipelineSectionProps {
  leads: Lead[];
  onOpenNewLead: () => void;
  onEditLead: (lead: Lead) => void;
  onUpdateLeadStage: (id: string, stage: LeadStage) => void;
  onDeleteLead: (id: string) => void;
  onResetDemoData: () => void;
  onExportCsv: () => void;
}

const STAGES: Array<'All' | LeadStage> = [
  'All',
  'New',
  'Contacted',
  'Tour Scheduled',
  'Proposal',
  'Won',
];

export function CrmPipelineSection({
  leads,
  onOpenNewLead,
  onEditLead,
  onUpdateLeadStage,
  onDeleteLead,
  onResetDemoData,
  onExportCsv,
}: CrmPipelineSectionProps) {
  const [stageFilter, setStageFilter] = useState<'All' | LeadStage>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];

  const kpis = useMemo(() => {
    const totalInquiries = leads.length;
    const activePipelineValue = leads
      .filter((l) => l.stage !== 'Won')
      .reduce((acc, l) => acc + l.estimatedValue, 0);
    const toursToday = leads.filter((l) => l.preferredDate === todayStr).length;
    const closedWon = leads.filter((l) => l.stage === 'Won').length;

    return { totalInquiries, activePipelineValue, toursToday, closedWon };
  }, [leads, todayStr]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      const stageOk = stageFilter === 'All' || lead.stage === stageFilter;
      const textOk =
        !q ||
        lead.fullName.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.propertyName.toLowerCase().includes(q) ||
        lead.notes.toLowerCase().includes(q);
      return stageOk && textOk;
    });
  }, [leads, stageFilter, searchQuery]);

  const stageBadgeStyle: Record<LeadStage, string> = {
    New: 'border-sky-400/30 bg-sky-500/15 text-sky-300',
    Contacted: 'border-indigo-400/30 bg-indigo-500/15 text-indigo-300',
    'Tour Scheduled': 'border-amber-400/30 bg-amber-500/15 text-amber-300',
    Proposal: 'border-purple-400/30 bg-purple-500/15 text-purple-300',
    Won: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
  };

  return (
    <section id="lead-pipeline" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
            AGENT COMMAND CENTER • LOCALSTORAGE PERSISTED
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Client & Investor Lead Pipeline
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Demo Data</span>
          </button>

          <button
            type="button"
            onClick={onExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Leads to CSV</span>
          </button>

          <button
            type="button"
            onClick={onOpenNewLead}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            <span>Add Client Lead</span>
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#0f172a]/85 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Total Inquiries</span>
            <Users className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="mt-2 font-mono text-3xl font-bold text-white">{kpis.totalInquiries}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0f172a]/85 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Active Pipeline Value</span>
            <Briefcase className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-2 font-mono text-3xl font-bold text-amber-300">
            ${(kpis.activePipelineValue / 1000000).toFixed(1)}M
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0f172a]/85 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Tours Scheduled Today</span>
            <CalendarClock className="h-4 w-4 text-sky-400" />
          </div>
          <p className="mt-2 font-mono text-3xl font-bold text-white">{kpis.toursToday}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0f172a]/85 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Closed / Reserved</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-3xl font-bold text-emerald-400">{kpis.closedWon}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {STAGES.map((st) => {
            const active = stageFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(st)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'border border-white/10 bg-slate-900/70 text-slate-300 hover:text-white'
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter leads by name, property, notes..."
            className="w-full rounded-xl border border-white/10 bg-slate-900 py-2 pl-9 pr-4 text-xs text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none sm:w-72"
          />
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0f172a]/80 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-slate-950/70 font-mono text-[11px] uppercase text-slate-400">
                <th className="px-4 py-3.5">Client / Contact</th>
                <th className="px-4 py-3.5">Property Interest</th>
                <th className="px-4 py-3.5">Inquiry Type</th>
                <th className="px-4 py-3.5">Pipeline Stage</th>
                <th className="px-4 py-3.5">Follow-Up / Tour Date</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                    No client leads match your filter.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const isToday = lead.preferredDate === todayStr;
                  return (
                    <tr key={lead.id} className="transition hover:bg-white/[0.03]">
                      <td className="px-4 py-4">
                        <p className="font-bold text-white">{lead.fullName}</p>
                        <p className="text-slate-400">{lead.email}</p>
                        <p className="text-[11px] text-slate-500">{lead.phone}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-semibold text-slate-200">{lead.propertyName}</p>
                        <p className="font-mono text-[11px] text-amber-300">
                          ${(lead.estimatedValue / 1000000).toFixed(2)}M
                        </p>
                        {lead.notes && (
                          <p className="mt-1 max-w-xs truncate text-[11px] text-slate-400">
                            {lead.notes}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-4 text-slate-300">{lead.inquiryType}</td>
                      <td className="px-4 py-4">
                        <select
                          value={lead.stage}
                          onChange={(e) =>
                            onUpdateLeadStage(lead.id, e.target.value as LeadStage)
                          }
                          aria-label={`Change stage for ${lead.fullName}`}
                          className={`rounded-full border px-3 py-1 text-[11px] font-semibold focus:outline-none ${
                            stageBadgeStyle[lead.stage]
                          }`}
                        >
                          <option value="New" className="bg-slate-900 text-white">
                            New
                          </option>
                          <option value="Contacted" className="bg-slate-900 text-white">
                            Contacted
                          </option>
                          <option value="Tour Scheduled" className="bg-slate-900 text-white">
                            Tour Scheduled
                          </option>
                          <option value="Proposal" className="bg-slate-900 text-white">
                            Proposal
                          </option>
                          <option value="Won" className="bg-slate-900 text-white">
                            Won
                          </option>
                        </select>
                      </td>
                      <td className="px-4 py-4 font-mono">
                        <span
                          className={`rounded-md px-2 py-1 text-[11px] ${
                            isToday
                              ? 'bg-amber-500/20 font-bold text-amber-300'
                              : 'text-slate-300'
                          }`}
                        >
                          {lead.preferredDate} {isToday && '(Today)'}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onEditLead(lead)}
                            title="Edit Lead"
                            className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-indigo-400/50 hover:text-white"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(lead.id)}
                            title="Delete Lead"
                            className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-rose-400/50 hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-6 shadow-2xl">
            <h4 className="text-lg font-bold text-white">Remove Client Lead?</h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              This will permanently remove the selected inquiry record from your CRM pipeline.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteLead(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
                className="rounded-xl bg-rose-500 px-4 py-2 text-xs font-bold text-white hover:bg-rose-600"
              >
                Delete Lead
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmResetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-6 shadow-2xl">
            <h4 className="text-lg font-bold text-white">Reset Demo Pipeline Data?</h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              This will restore the default pre-loaded institutional & private client leads in
              LocalStorage.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDemoData();
                  setConfirmResetOpen(false);
                }}
                className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950"
              >
                Restore Defaults
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
