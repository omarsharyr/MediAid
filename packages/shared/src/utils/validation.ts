import Joi from 'joi';
import { UserRole } from '../types';

// User validation schemas
export const userSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  phone: Joi.string().pattern(/^(\+8801|01)[3-9]\d{8}$/).required(),
  email: Joi.string().email().optional(),
  role: Joi.string().valid(...Object.values(UserRole)).required(),
  lang: Joi.string().valid('bn', 'en').default('bn'),
});

export const patientProfileSchema = Joi.object({
  dob: Joi.date().max('now').required(),
  sex: Joi.string().valid('M', 'F', 'O').required(),
  height_cm: Joi.number().min(50).max(250).optional(),
  weight_kg: Joi.number().min(5).max(500).optional(),
  allergies: Joi.array().items(Joi.string()).default([]),
  conditions: Joi.array().items(Joi.string()).default([]),
  meds: Joi.array().items(Joi.string()).default([]),
  location: Joi.object({
    country: Joi.string().required(),
    district: Joi.string().optional(),
    upazila: Joi.string().optional(),
    coordinates: Joi.object({
      lat: Joi.number().min(-90).max(90),
      lng: Joi.number().min(-180).max(180),
    }).optional(),
  }).required(),
  emergencyContact: Joi.object({
    name: Joi.string().required(),
    phone: Joi.string().pattern(/^(\+8801|01)[3-9]\d{8}$/).required(),
    relation: Joi.string().required(),
  }).required(),
});

export const doctorProfileSchema = Joi.object({
  specialties: Joi.array().items(Joi.string()).min(1).required(),
  languages: Joi.array().items(Joi.string().valid('bn', 'en')).min(1).required(),
  regNumber: Joi.string().required(),
  fee: Joi.number().min(100).max(10000).required(),
  experience_years: Joi.number().min(0).max(50).required(),
  education: Joi.array().items(Joi.object({
    degree: Joi.string().required(),
    institution: Joi.string().required(),
    year: Joi.number().min(1950).max(new Date().getFullYear()).required(),
  })).min(1).required(),
});

// Appointment validation
export const appointmentSchema = Joi.object({
  doctorId: Joi.string().required(),
  start: Joi.date().min('now').required(),
  symptoms: Joi.string().max(1000).optional(),
  notes: Joi.string().max(500).optional(),
});

// Prescription validation
export const medicineItemSchema = Joi.object({
  generic: Joi.string().required(),
  brand: Joi.string().required(),
  dose: Joi.string().required(),
  frequency: Joi.string().required(),
  duration: Joi.string().required(),
  quantity: Joi.number().min(1).optional(),
  notes: Joi.string().max(200).optional(),
});

export const prescriptionSchema = Joi.object({
  appointmentId: Joi.string().required(),
  items: Joi.array().items(medicineItemSchema).min(1).required(),
  diagnosis: Joi.string().max(500).optional(),
  notes: Joi.string().max(1000).optional(),
});

// Validation helper functions
export const validateUser = (data: any) => userSchema.validate(data);
export const validatePatientProfile = (data: any) => patientProfileSchema.validate(data);
export const validateDoctorProfile = (data: any) => doctorProfileSchema.validate(data);
export const validateAppointment = (data: any) => appointmentSchema.validate(data);
export const validatePrescription = (data: any) => prescriptionSchema.validate(data);
