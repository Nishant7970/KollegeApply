import type {
  FeeResponse,
  UniversitySlug,
  UniversitySummary,
  CourseFee,
} from '../types.js'

const currentAcademicYear = new Date().getFullYear()

const createFeeResponse = (
  university: string,
  courses: CourseFee[],
): FeeResponse => ({
  university,
  courses,
  currency: 'INR',
  academicYear: `${currentAcademicYear}-${currentAcademicYear + 1}`,
  updatedAt: new Date().toISOString(),
})

export const UNIVERSITY_SUMMARY: Record<UniversitySlug, UniversitySummary> = {
  sunrise: {
    id: 'sunrise',
    name: 'Sunrise University',
    location: 'Alwar, Rajasthan',
    tagline: 'Emerging technologies with industry immersion.',
    established: 2011,
    approvals: ['UGC', 'AICTE', 'PCI', 'BCI', 'NAAC Candidate'],
    website: 'https://sunriseuniversity.in/',
    highlights: [
      'Dedicated Centre of Excellence for AI & Robotics',
      '96% placements with 200+ recruiters in 2024',
      'Credit transfer and global immersion programmes',
    ],
  },
  amity: {
    id: 'amity',
    name: 'Amity University',
    location: 'Noida, Uttar Pradesh',
    tagline: 'Global leadership with India’s premier private university.',
    established: 2005,
    approvals: ['UGC', 'AIU', 'NAAC A+', 'WASC (USA)', 'QAA (UK)'],
    website: 'https://www.amity.edu/',
    highlights: [
      'QS ranked among top 3% universities globally',
      '₹75 crore scholarship fund and global exchange programmes',
      '500+ Fortune companies for campus hiring',
    ],
  },
}

export const FEES_DATA: Record<UniversitySlug, FeeResponse> = {
  sunrise: createFeeResponse('Sunrise University', [
    {
      name: 'B.Tech Computer Science & Engineering',
      duration: '4 Years',
      fees: { min: 80000, max: 120000 },
    },
    {
      name: 'B.Tech Artificial Intelligence & Machine Learning',
      duration: '4 Years',
      fees: { min: 85000, max: 130000 },
    },
    {
      name: 'MBA Marketing & Analytics',
      duration: '2 Years',
      fees: { min: 100000, max: 180000 },
    },
    {
      name: 'B.Sc Agriculture',
      duration: '4 Years',
      fees: { min: 75000, max: 115000 },
    },
    {
      name: 'B.Pharm',
      duration: '4 Years',
      fees: { min: 90000, max: 140000 },
    },
  ]),
  amity: createFeeResponse('Amity University', [
    {
      name: 'B.Tech Computer Science (AI & Data Science)',
      duration: '4 Years',
      fees: { min: 275000, max: 340000 },
    },
    {
      name: 'Integrated BBA + MBA',
      duration: '5 Years',
      fees: { min: 260000, max: 315000 },
    },
    {
      name: 'MBA Finance & Analytics',
      duration: '2 Years',
      fees: { min: 300000, max: 360000 },
    },
    {
      name: 'BA (Hons) Journalism & Mass Communication',
      duration: '3 Years',
      fees: { min: 145000, max: 210000 },
    },
    {
      name: 'M.Sc Biotechnology',
      duration: '2 Years',
      fees: { min: 185000, max: 240000 },
    },
  ]),
}

