// User roles
export enum UserRole {
  PATIENT = 'patient',
  DOCTOR = 'doctor',
  PHARMACY = 'pharmacy',
  ADMIN = 'admin',
  ANALYST = 'analyst',
}

// User status
export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  PENDING_VERIFICATION = 'pending_verification',
}

// KYC status
export enum KYCStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  REQUIRES_RESUBMISSION = 'requires_resubmission',
}

// User interface
export interface User {
  id: string;
  role: UserRole;
  name: string;
  phone: string;
  email?: string;
  lang: 'bn' | 'en';
  status: UserStatus;
  consents: {
    telemed: boolean;
    data_use: boolean;
    marketing?: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Patient profile
export interface PatientProfile {
  userId: string;
  dob: Date;
  sex: 'M' | 'F' | 'O';
  height_cm?: number;
  weight_kg?: number;
  allergies: string[];
  conditions: string[];
  meds: string[];
  location: {
    country: string;
    district?: string;
    upazila?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
}

// Doctor profile
export interface DoctorProfile {
  userId: string;
  specialties: string[];
  languages: string[];
  regNumber: string;
  kycStatus: KYCStatus;
  fee: number; // in BDT
  experience_years: number;
  education: {
    degree: string;
    institution: string;
    year: number;
  }[];
  scheduleTemplate: {
    dow: number; // day of week (0=Sunday)
    slots: string[]; // time slots like ["10:00", "10:20"]
  }[];
  rating?: number;
  reviewCount?: number;
}

// Pharmacy profile
export interface PharmacyProfile {
  userId: string;
  name: string;
  licenseNumber: string;
  address: {
    street: string;
    district: string;
    upazila: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  kycStatus: KYCStatus;
  serviceRadius: number; // in kilometers
  deliveryFee: number;
  workingHours: {
    dow: number;
    open: string;
    close: string;
  }[];
  rating?: number;
  reviewCount?: number;
}
