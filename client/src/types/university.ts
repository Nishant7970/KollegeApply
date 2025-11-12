export type UniversitySlug = 'sunrise' | 'amity'

export interface StatsHighlight {
  label: string
  value: string
  sublabel?: string
}

export interface OverviewPoint {
  title: string
  description: string
}

export interface CourseSummary {
  name: string
  duration: string
  eligibility: string
  description: string
  format?: string
}

export interface FacilityHighlight {
  title: string
  description: string
  icon: string
}

export interface PlacementInfo {
  headline: string
  averagePackage: string
  highestPackage: string
  topRecruiters: string[]
  highlights: string[]
}

export interface HeroContent {
  badge: string
  headline: string
  subheadline: string
  gradient: string
  imageUrl: string
  imageAlt: string
  stats: StatsHighlight[]
  highlights: string[]
}

export interface ResourcesInfo {
  brochureUrl: string
  virtualTourUrl?: string
  contactNumber: string
  email?: string
}

export interface FormConfig {
  courseOptions: string[]
  intakeYears: string[]
}

export interface UniversityContent {
  id: UniversitySlug
  name: string
  tagline: string
  hero: HeroContent
  overview: {
    summary: string
    points: OverviewPoint[]
    approvals: string[]
    location: string
    established: number
  }
  courses: CourseSummary[]
  facilities: FacilityHighlight[]
  placements: PlacementInfo
  resources: ResourcesInfo
  form: FormConfig
  meta: {
    title: string
    description: string
  }
}

export interface CourseFee {
  name: string
  fees: {
    min: number
    max: number
  }
  duration?: string
}

