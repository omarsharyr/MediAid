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

// OCR result for prescriptions
export interface OCRResult {
  id: string;
  imageUrl: string;
  extractedText: string;
  parsedData: {
    doctorName?: string;
    doctorLicense?: string;
    patientName?: string;
    date?: Date;
    medicines: {
      name?: string;
      dose?: string;
      frequency?: string;
      duration?: string;
    }[];
    valid: boolean;
    issues: string[];
  };
  confidence: number;
  createdAt: Date;
}

// Translation request/response
export interface Translation {
  id: string;
  sourceLanguage: 'bn' | 'en';
  targetLanguage: 'bn' | 'en';
  sourceText: string;
  translatedText: string;
  confidence: number;
  createdAt: Date;
}

// AI scribe result
export interface ScribeResult {
  id: string;
  appointmentId: string;
  transcript: string;
  summary: {
    subjective: string; // patient's complaints
    objective: string; // doctor's observations
    assessment: string; // diagnosis
    plan: string; // treatment plan
  };
  extractedData: {
    symptoms: string[];
    vitals?: Record<string, any>;
    diagnosis?: string[];
    medications?: string[];
    followUp?: string;
  };
  approved: boolean;
  doctorEdits?: string;
  createdAt: Date;
}
