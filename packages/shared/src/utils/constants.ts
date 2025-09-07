// Application constants
export const APP_CONFIG = {
  NAME: 'MediAid',
  VERSION: '1.0.0',
  DESCRIPTION: 'AI-Powered Telehealth Platform',
  CONTACT: {
    EMAIL: 'support@mediaid.com',
    PHONE: '+880-XXX-XXX-XXX',
  },
};

// Bangladesh specific constants
export const BD_CONFIG = {
  TIMEZONE: 'Asia/Dhaka',
  CURRENCY: 'BDT',
  COUNTRY_CODE: 'BD',
  PHONE_PATTERN: /^(\+8801|01)[3-9]\d{8}$/,
  DISTRICTS: [
    'Bagerhat', 'Bandarban', 'Barguna', 'Barisal', 'Bhola', 'Bogra', 'Brahmanbaria',
    'Chandpur', 'Chittagong', 'Chuadanga', 'Comilla', 'Cox\'s Bazar', 'Dhaka',
    'Dinajpur', 'Faridpur', 'Feni', 'Gaibandha', 'Gazipur', 'Gopalganj', 'Habiganj',
    'Jamalpur', 'Jessore', 'Jhalokati', 'Jhenaidah', 'Joypurhat', 'Khagrachhari',
    'Khulna', 'Kishoreganj', 'Kurigram', 'Kushtia', 'Lakshmipur', 'Lalmonirhat',
    'Madaripur', 'Magura', 'Manikganj', 'Meherpur', 'Moulvibazar', 'Munshiganj',
    'Mymensingh', 'Naogaon', 'Narail', 'Narayanganj', 'Narsingdi', 'Natore',
    'Netrokona', 'Nilphamari', 'Noakhali', 'Pabna', 'Panchagarh', 'Patuakhali',
    'Pirojpur', 'Rajbari', 'Rajshahi', 'Rangamati', 'Rangpur', 'Satkhira',
    'Shariatpur', 'Sherpur', 'Sirajganj', 'Sunamganj', 'Sylhet', 'Tangail',
    'Thakurgaon'
  ],
};

// Medical specialties
export const MEDICAL_SPECIALTIES = [
  'General Medicine',
  'Cardiology',
  'Dermatology',
  'Endocrinology',
  'Gastroenterology',
  'General Surgery',
  'Gynecology',
  'Neurology',
  'Ophthalmology',
  'Orthopedics',
  'Otolaryngology',
  'Pediatrics',
  'Psychiatry',
  'Pulmonology',
  'Radiology',
  'Urology',
];

// Common allergies
export const COMMON_ALLERGIES = [
  'Penicillin',
  'Sulfa drugs',
  'Aspirin',
  'Codeine',
  'Morphine',
  'Latex',
  'Shellfish',
  'Peanuts',
  'Tree nuts',
  'Milk',
  'Eggs',
  'Wheat',
  'Soy',
];

// Common chronic conditions
export const CHRONIC_CONDITIONS = [
  'Hypertension',
  'Diabetes Type 1',
  'Diabetes Type 2',
  'Asthma',
  'COPD',
  'Heart Disease',
  'Arthritis',
  'Depression',
  'Anxiety',
  'Hyperthyroidism',
  'Hypothyroidism',
  'Chronic Kidney Disease',
];

// API response codes
export const API_CODES = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  VALIDATION_ERROR: 422,
  INTERNAL_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

// Time constants
export const TIME_CONSTANTS = {
  OTP_EXPIRY_MINUTES: 5,
  JWT_EXPIRY_HOURS: 24,
  REFRESH_TOKEN_EXPIRY_DAYS: 30,
  APPOINTMENT_REMINDER_HOURS: 2,
  PRESCRIPTION_EXPIRY_DAYS: 30,
  FILE_UPLOAD_TIMEOUT_MINUTES: 5,
};

// File upload limits
export const UPLOAD_LIMITS = {
  PROFILE_IMAGE: 5 * 1024 * 1024, // 5MB
  KYC_DOCUMENT: 10 * 1024 * 1024, // 10MB
  PRESCRIPTION_IMAGE: 5 * 1024 * 1024, // 5MB
  CONSULTATION_RECORDING: 100 * 1024 * 1024, // 100MB
};

// Emergency contact numbers (Bangladesh)
export const EMERGENCY_CONTACTS = {
  GENERAL_EMERGENCY: '999',
  AMBULANCE: '199',
  FIRE_SERVICE: '199',
  POLICE: '999',
  NATIONAL_HELPLINE: '16263',
};
