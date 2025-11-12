export type UniversitySlug = 'sunrise' | 'amity'

export interface CourseFee {
  name: string
  duration?: string
  fees: {
    min: number
    max: number
  }
}

export interface FeeResponse {
  university: string
  courses: CourseFee[]
  currency: 'INR'
  academicYear: string
  updatedAt: string
}

export interface UniversitySummary {
  id: UniversitySlug
  name: string
  location: string
  tagline: string
  established: number
  approvals: string[]
  website: string
  highlights: string[]
}

export interface LeadPayload {
  fullName: string
  email: string
  phone: string
  state: string
  course: string
  intakeYear: string
  consent: boolean
  universityName: string
  universityId: UniversitySlug
  submittedAt?: string | Date
  source?: string
}

export interface StoredLead extends LeadPayload {
  id: string
  submittedAt: string | Date
  receivedAt: string | Date
  userAgent?: string
  ip?: string
}

