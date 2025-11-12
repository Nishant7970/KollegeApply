import mongoose from 'mongoose'
import type { StoredLead } from '../types.js'

const leadSchema = new mongoose.Schema<StoredLead>(
  {
    id: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    course: { type: String, required: true, trim: true },
    intakeYear: { type: String, required: true, trim: true },
    consent: { type: Boolean, required: true },
    universityName: { type: String, required: true, trim: true },
    universityId: { type: String, required: true },
    submittedAt: { type: Date, required: true },
    source: { type: String },
    receivedAt: { type: Date, required: true, default: () => new Date() },
    userAgent: { type: String },
    ip: { type: String },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
    versionKey: false,
  },
)

export const LeadModel =
  mongoose.models.Lead || mongoose.model<StoredLead>('Lead', leadSchema, 'leads')

