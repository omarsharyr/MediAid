// Payment methods
export enum PaymentMethod {
  BKASH = 'bkash',
  NAGAD = 'nagad',
  ROCKET = 'rocket',
  BANK_CARD = 'bank_card',
  STRIPE = 'stripe',
  PAYPAL = 'paypal',
}

// Payment status
export enum PaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  SUCCESS = 'success',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

// Payment intent
export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string; // 'BDT', 'USD', etc.
  method: PaymentMethod;
  status: PaymentStatus;
  reference: string; // external payment gateway reference
  metadata: {
    appointmentId?: string;
    pharmacyOrderId?: string;
    patientId: string;
    description: string;
  };
  redirectUrl?: string;
  webhookData?: any;
  createdAt: Date;
  updatedAt: Date;
}

// Wallet/financial info
export interface Wallet {
  userId: string;
  balance: number;
  currency: string;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  currency: string;
  description: string;
  paymentIntentId?: string;
  createdAt: Date;
}
