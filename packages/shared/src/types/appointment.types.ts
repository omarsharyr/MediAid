// Appointment status
export enum AppointmentStatus {
  PENDING_PAYMENT = 'pending_payment',
  CONFIRMED = 'confirmed',
  IN_CALL = 'in_call',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  NO_SHOW = 'no_show',
  FOLLOW_UP = 'follow_up',
}

// Appointment priority
export enum AppointmentPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}

// Appointment interface
export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  status: AppointmentStatus;
  priority: AppointmentPriority;
  start: Date;
  end: Date;
  durationMin: number;
  paymentId?: string;
  symptoms?: string;
  notes?: string;
  consultation?: {
    roomId: string;
    joinedAt?: Date;
    endedAt?: Date;
    recording?: string;
    transcript?: string;
    summary?: string;
  };
  followUp?: {
    required: boolean;
    scheduledFor?: Date;
    notes?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Call session
export interface CallSession {
  id: string;
  appointmentId: string;
  roomId: string;
  participants: {
    userId: string;
    joinedAt: Date;
    leftAt?: Date;
  }[];
  recording?: {
    url: string;
    duration: number;
  };
  transcript?: string;
  status: 'active' | 'ended';
  createdAt: Date;
}
