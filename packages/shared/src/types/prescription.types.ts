// Prescription status
export enum PrescriptionStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
}

// Medicine item
export interface MedicineItem {
  generic: string;
  brand: string;
  dose: string;
  frequency: string; // e.g., "TID", "BID"
  duration: string; // e.g., "7 days"
  quantity?: number;
  notes?: string;
  price?: number;
}

// Prescription
export interface Prescription {
  id: string;
  appointmentId: string;
  doctorId: string;
  patientId: string;
  status: PrescriptionStatus;
  items: MedicineItem[];
  diagnosis?: string;
  notes?: string;
  pdfUrl?: string;
  qrHash: string; // for authenticity verification
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Pharmacy order status
export enum PharmacyOrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  OUT_FOR_DELIVERY = 'out_for_delivery',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}

// Pharmacy order
export interface PharmacyOrder {
  id: string;
  prescriptionId: string;
  patientId: string;
  pharmacyId: string;
  status: PharmacyOrderStatus;
  items: {
    medicineItem: MedicineItem;
    available: boolean;
    substituted?: MedicineItem;
    price: number;
    batchNumber?: string;
    expiryDate?: Date;
  }[];
  deliveryAddress: {
    street: string;
    district: string;
    upazila: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  deliveryFee: number;
  totalAmount: number;
  estimatedDelivery?: Date;
  actualDelivery?: Date;
  paymentId?: string;
  createdAt: Date;
  updatedAt: Date;
}
