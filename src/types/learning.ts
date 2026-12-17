export type LearningMode = 'Online' | 'Self-paced' | 'Blended' | 'Unverified'

export type PriceCategory = 'Free' | 'Freemium' | 'Paid' | 'Mixed' | 'Unverified'

export type CertificateAvailability = 'Yes' | 'Optional / Paid' | 'No' | 'Unverified'

export interface LearningDepartment {
  id: string
  number: number
  slug: string
  name: string
  shortName: string
  description: string
  iconName: string
  accentBg: string
  accentText: string
  learningAreas: string[]
}

export interface LearningProvider {
  id: string
  name: string
  departmentId: string
  department: string
  description: string
  officialWebsite: string
  learningUrl: string
  logo: string | null
  subjects: string[]
  learningMode: LearningMode
  priceCategory: PriceCategory
  certificateAvailability: CertificateAvailability
  beginnerFriendly: boolean | 'Unverified'
  verified: boolean
  externalProvider: true
  needsUrlVerification?: boolean
  featured?: boolean
}
