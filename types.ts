export type MedType = 'tablet' | 'capsule' | 'liquid' | 'injection';
export type MedColor = 'white' | 'yellow' | 'red' | 'blue' | 'green';

export interface Medication {
  id: string;
  name: string;
  type: MedType;
  color: MedColor;
  dosage: string; // e.g., "50"
  dosageUnit: string; // e.g., "mg", "ml"
  time: string; // "08:00"
  instructions?: string;
  frequency: string; // "1 vez por dia", etc.
}

export type ViewState = 'home' | 'add' | 'schedule' | 'list';

export interface AccessibilityContextType {
  isSeniorMode: boolean;
  toggleSeniorMode: () => void;
}