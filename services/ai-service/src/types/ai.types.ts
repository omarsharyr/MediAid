// AI triage urgency levels
export enum TriageUrgency {
  SELF_CARE = 'self_care',
  TELECONSULT_SOON = 'teleconsult_soon',
  SEEK_CARE_TODAY = 'seek_care_today',
  EMERGENCY_NOW = 'emergency_now',
}

// AI triage result
export interface TriageResult {
  id: string;
  patientId: string;
  input: {
    text: string;
    audio?: string;
    images?: string[];
    vitals?: {
      temperature?: number;
      bloodPressure?: string;
      heartRate?: number;
      weight?: number;
    };
  };
  conditions: {
    name: string;
    confidence: number;
    description: string;
  }[];
  urgency: TriageUrgency;
  advice: {
    do: string[];
    dont: string[];
    redFlags: string[];
  };
  recommendations: {
    specialty?: string;
    immediateAction?: string;
    followUpIn?: string;
  };
  createdAt: Date;
}
