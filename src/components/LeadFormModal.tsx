'use client';

import React, { useEffect, useState } from 'react';
import { CalendarCheck, X } from 'lucide-react';
import { InquiryType, Lead, LeadStage, Property } from '@/types';

interface LeadFormModalProps {
  isOpen: boolean;
  properties: Property[];
  initialPropertyId?: string;
  initialNotes?: string;
  editingLead?: Lead | null;
  onClose: () => void;
  onSaveLead: (leadData: Omit<Lead, 'id' | 'createdAt'>, existingId?: string) => void;
}

export function LeadFormModal({
  isOpen,
  properties,
  initialPropertyId,
  initialNotes,
  editingLead,
  onClose,
  onSaveLead,
}: LeadFormModalProps) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyId, setPropertyId] = useState(properties[0]?.id ?? '');
  const [inquiryType, setInquiryType] = useState<InquiryType>('Private 3D/In-Person Tour');
  const [stage, setStage] = useState<LeadStage>('New');
  const [preferredDate, setPreferredDate] = useState(todayStr);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingLead) {
      setFullName(editingLead.fullName);
      setEmail(editingLead.email);
      setPhone(editingLead.phone);
      setPropertyId(editingLead.propertyId);
      setInquiryType(editingLead.inquiryType);
      setStage(editingLead.stage);
      setPreferredDate(editingLead.preferredDate);
      setNotes(editingLead.notes);
    } else {
      setFullName('');
      setEmail('');
      setPhone('');
      setPropertyId(initialPropertyId || properties[0]?.id || '');
      setInquiryType('Private 3D/In-Person Tour');
      setStage('New');
      setPreferredDate(todayStr);
      setNotes(initialNotes || '');
    }
  }, [editingLead, initialPropertyId, initialNotes, properties, isOpen, todayStr]);

  if (!isOpen) return null;

  const selectedProp = properties.find((p) => p.id === propertyId) || properties[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;

    onSaveLead(
      {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || 'Not provided',
        propertyId: selectedProp.id,
        propertyName: selectedProp.name,
        estimatedValue: selectedProp.price,
        inquiryType,
        stage,
        preferredDate,
        notes: notes.trim(),
      },
      editingLead?.id
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0a0f1d] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close form"
          className="absolute right-5 top-5 rounded-full border border-white/15 p-2 text-slate-300 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
          PRIVATE CLIENT CONCIERGE
        </span>
        <h3 className="mt-1 text-2xl font-bold text-white">
          {editingLead ? 'Update Client Lead Record' : 'Schedule Private 3D Tour / Inquiry'}
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          Submissions sync directly to the live Agent CRM Pipeline below.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">Full Name *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Julian Mercer"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="julian@mercerfamily.io"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (212) 555-0199"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">Preferred Date</label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">Selected Property</label>
            <select
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs text-white focus:border-amber-400 focus:outline-none"
            >
              {properties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — ${(p.price / 1000000).toFixed(2)}M
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">Inquiry Type</label>
              <select
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs text-white focus:border-amber-400 focus:outline-none"
              >
                <option value="Private 3D/In-Person Tour">Private 3D/In-Person Tour</option>
                <option value="Investor Deck">Investor Deck</option>
                <option value="Financing Consultation">Financing Consultation</option>
              </select>
            </div>

            {editingLead && (
              <div>
                <label className="block text-xs font-medium text-slate-300">Pipeline Stage</label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value as LeadStage)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs text-white focus:border-amber-400 focus:outline-none"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Tour Scheduled">Tour Scheduled</option>
                  <option value="Proposal">Proposal</option>
                  <option value="Won">Won</option>
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">
              Client Requirements / Underwriting Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Specify preferred viewing times, 1031 exchange timeline, or attached ROI calculations..."
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>{editingLead ? 'Save Changes' : 'Submit Inquiry'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
