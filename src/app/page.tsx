'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { PROPERTIES, getInitialLeads } from '@/data/mockData';
import { Lead, LeadStage, Property, ToastMessage } from '@/types';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { PropertyGrid } from '@/components/PropertyGrid';
import { InspectorModal } from '@/components/InspectorModal';
import { ComparisonDrawer } from '@/components/ComparisonDrawer';
import { RoiCalculator } from '@/components/RoiCalculator';
import { LeadFormModal } from '@/components/LeadFormModal';
import { CrmPipelineSection } from '@/components/CrmPipelineSection';
import { ToastContainer } from '@/components/ToastNotification';

const STORAGE_KEY = 'aether_estate_3d_leads_v1';

export default function HomePage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [inspectedProperty, setInspectedProperty] = useState<Property | null>(null);

  const [compareIds, setCompareIds] = useState<string[]>([
    'prop-celestia-ph',
    'prop-solstice-villa',
  ]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [prefillPropertyId, setPrefillPropertyId] = useState<string | undefined>(undefined);
  const [prefillNotes, setPrefillNotes] = useState<string | undefined>(undefined);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback(
    (title: string, description?: string, type: ToastMessage['type'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, description, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Lead[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setLeads(parsed);
          setHydrated(true);
          return;
        }
      }
    } catch {
      // Fallback to demo seed
    }
    const seed = getInitialLeads();
    setLeads(seed);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // Ignore storage quota errors
    }
  }, [leads, hydrated]);

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        pushToast(
          'Comparison Limit Reached',
          'You can compare up to 3 properties simultaneously.',
          'warning'
        );
        return prev;
      }
      return [...prev, id];
    });
  };

  const comparedProperties = useMemo(
    () => PROPERTIES.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const openLeadFormForProperty = (property?: Property, customNotes?: string) => {
    setEditingLead(null);
    setPrefillPropertyId(property?.id);
    setPrefillNotes(customNotes);
    setIsLeadModalOpen(true);
  };

  const handleSaveLead = (
    leadData: Omit<Lead, 'id' | 'createdAt'>,
    existingId?: string
  ) => {
    if (existingId) {
      setLeads((prev) =>
        prev.map((item) => (item.id === existingId ? { ...item, ...leadData } : item))
      );
      pushToast('Client Record Updated', `${leadData.fullName} updated in pipeline.`);
    } else {
      const newLead: Lead = {
        ...leadData,
        id: `lead-${Date.now()}`,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setLeads((prev) => [newLead, ...prev]);
      pushToast(
        'Private Inquiry Confirmed',
        `Added ${leadData.fullName} for ${leadData.propertyName}.`
      );
    }
  };

  const handleUpdateLeadStage = (id: string, stage: LeadStage) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, stage } : l)));
    pushToast('Pipeline Stage Updated', `Moved lead to "${stage}".`, 'info');
  };

  const handleDeleteLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
    pushToast('Lead Removed', 'Record deleted from CRM pipeline.', 'info');
  };

  const handleResetDemoData = () => {
    const seed = getInitialLeads();
    setLeads(seed);
    pushToast('Demo Data Restored', 'Loaded default institutional & private client leads.');
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Full Name',
      'Email',
      'Phone',
      'Property',
      'Estimated Value (USD)',
      'Inquiry Type',
      'Stage',
      'Preferred Date',
      'Notes',
    ];
    const escapeCsv = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = leads.map((l) =>
      [
        l.id,
        l.fullName,
        l.email,
        l.phone,
        l.propertyName,
        l.estimatedValue,
        l.inquiryType,
        l.stage,
        l.preferredDate,
        l.notes,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `aether-estate-leads-${new Date().toISOString().split('T')[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    pushToast('CSV Export Complete', `Exported ${leads.length} leads to CSV.`);
  };

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />

      <Navbar
        compareCount={compareIds.length}
        onOpenCompare={() => setIsCompareModalOpen(true)}
        onOpenBooking={() => openLeadFormForProperty()}
      />

      <main>
        <HeroSection onOpenConsultation={() => openLeadFormForProperty()} />

        <PropertyGrid
          properties={PROPERTIES}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onInspect3D={(prop) => setInspectedProperty(prop)}
          onInquire={(prop) => openLeadFormForProperty(prop)}
        />

        <RoiCalculator
          onSendCalculation={(summaryText, estimatedDealValue) => {
            const matchedProp =
              PROPERTIES.reduce((prev, curr) =>
                Math.abs(curr.price - estimatedDealValue) <
                Math.abs(prev.price - estimatedDealValue)
                  ? curr
                  : prev
              ) || PROPERTIES[0];
            openLeadFormForProperty(matchedProp, summaryText);
          }}
        />

        <CrmPipelineSection
          leads={leads}
          onOpenNewLead={() => openLeadFormForProperty()}
          onEditLead={(lead) => {
            setEditingLead(lead);
            setIsLeadModalOpen(true);
          }}
          onUpdateLeadStage={handleUpdateLeadStage}
          onDeleteLead={handleDeleteLead}
          onResetDemoData={handleResetDemoData}
          onExportCsv={handleExportCsv}
        />
      </main>

      <footer className="border-t border-white/10 bg-[#050811] py-10 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-300">
          AetherEstate 3D — Spatial Real Estate & Institutional Investor Platform
        </p>
        <p className="mt-1">
          All 3D architectural massing models are procedurally generated in WebGL at 60 FPS.
        </p>
      </footer>

      <InspectorModal
        property={inspectedProperty}
        onClose={() => setInspectedProperty(null)}
        onRequestTour={(prop) => {
          setInspectedProperty(null);
          openLeadFormForProperty(prop);
        }}
      />

      <ComparisonDrawer
        selectedProperties={comparedProperties}
        isModalOpen={isCompareModalOpen}
        onOpenModal={() => setIsCompareModalOpen(true)}
        onCloseModal={() => setIsCompareModalOpen(false)}
        onRemoveProperty={(id) =>
          setCompareIds((prev) => prev.filter((item) => item !== id))
        }
        onClearAll={() => {
          setCompareIds([]);
          setIsCompareModalOpen(false);
        }}
        onSelectForTour={(prop) => openLeadFormForProperty(prop)}
      />

      <LeadFormModal
        isOpen={isLeadModalOpen}
        properties={PROPERTIES}
        initialPropertyId={prefillPropertyId}
        initialNotes={prefillNotes}
        editingLead={editingLead}
        onClose={() => {
          setIsLeadModalOpen(false);
          setEditingLead(null);
        }}
        onSaveLead={handleSaveLead}
      />
    </div>
  );
}
