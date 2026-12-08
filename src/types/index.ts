export type PropertyCategory = 'Penthouse' | 'Villa' | 'Commercial' | 'Master-Planned';

export type PropertyStatus = 'Available' | 'Pre-Launch' | 'Reserved';

export type ArchetypeStyle = 'tower' | 'villa' | 'campus';

export interface ProceduralBlueprintConfig {
  archetype: ArchetypeStyle;
  tiers: number;
  baseWidth: number;
  baseDepth: number;
  tierHeight: number;
  cantileverOffset: number;
  accentColor: string;
  glassTint: string;
  interiorGlow: string;
  secondaryTowers?: number;
}

export interface Property {
  id: string;
  name: string;
  location: string;
  category: PropertyCategory;
  price: number;
  capRate: number;
  sqft: number;
  bedroomsOrUnits: string;
  status: PropertyStatus;
  deliveryTimeline: string;
  monthlyHoaOrOpEx: number;
  estimatedMonthlyRent: number;
  highlights: string[];
  amenities: string[];
  description: string;
  blueprint: ProceduralBlueprintConfig;
}

export type ScenePresetId = 'skyline' | 'villa' | 'campus';

export interface ScenePreset {
  id: ScenePresetId;
  label: string;
  subtitle: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  ambientIntensity: number;
  keyLightColor: string;
  keyLightPosition: [number, number, number];
  rimLightColor: string;
  rimLightPosition: [number, number, number];
  fogColor: string;
  gridColor: string;
  blueprint: ProceduralBlueprintConfig;
}

export type LeadStage = 'New' | 'Contacted' | 'Tour Scheduled' | 'Proposal' | 'Won';

export type InquiryType =
  | 'Private 3D/In-Person Tour'
  | 'Investor Deck'
  | 'Financing Consultation';

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  propertyId: string;
  propertyName: string;
  estimatedValue: number;
  inquiryType: InquiryType;
  stage: LeadStage;
  preferredDate: string;
  notes: string;
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'warning';
}
