import type { CVData, User } from '@/types'

export interface ProfileWithCV extends User {
  cvData?: Partial<CVData>
}

export const EMPTY_CV: CVData = {
  personal: {
    full_name: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    linkedin: '',
    website: '',
  },
  education: [{ institution: '', degree: '', field: '', start_year: '', end_year: '' }],
  experience: [],
  skills: [],
  certifications: [],
  references: [],
  projects: [],
}

/**
 * Returns `primary` if it is a non-empty string after trimming; otherwise returns `fallback`.
 * Prevents blank/empty CV fields from erasing valid profile information.
 */
function pickNonEmpty(primary?: string | null, fallback?: string | null): string {
  if (typeof primary === 'string' && primary.trim().length > 0) {
    return primary
  }
  if (typeof fallback === 'string' && fallback.trim().length > 0) {
    return fallback
  }
  return ''
}

/**
 * Merges main learner profile data with saved CV data.
 * - Main profile provides defaults for personal fields.
 * - Non-empty CV-specific personal fields take precedence.
 * - Empty/whitespace CV fields never erase valid profile fields.
 * - Preserves all existing CV-only sections and customizations.
 */
export function mapProfileToCV(profile: ProfileWithCV | null): CVData {
  if (!profile) {
    return {
      ...EMPTY_CV,
      personal: { ...EMPTY_CV.personal },
      education: [...EMPTY_CV.education],
      experience: [],
      skills: [],
      certifications: [],
      references: [],
      projects: [],
    }
  }

  const cvPersonal = profile.cvData?.personal

  return {
    personal: {
      full_name: pickNonEmpty(cvPersonal?.full_name, profile.full_name),
      email: pickNonEmpty(cvPersonal?.email, profile.email),
      phone: pickNonEmpty(cvPersonal?.phone, profile.phone),
      location: pickNonEmpty(cvPersonal?.location, ''),
      summary: pickNonEmpty(cvPersonal?.summary, ''),
      linkedin: pickNonEmpty(cvPersonal?.linkedin, ''),
      website: pickNonEmpty(cvPersonal?.website, ''),
    },
    education:
      Array.isArray(profile.cvData?.education) && profile.cvData.education.length > 0
        ? profile.cvData.education
        : [{ institution: '', degree: '', field: '', start_year: '', end_year: '' }],
    experience: Array.isArray(profile.cvData?.experience) ? profile.cvData.experience : [],
    skills: Array.isArray(profile.cvData?.skills) ? profile.cvData.skills : [],
    certifications: Array.isArray(profile.cvData?.certifications) ? profile.cvData.certifications : [],
    references: Array.isArray(profile.cvData?.references) ? profile.cvData.references : [],
    projects: Array.isArray(profile.cvData?.projects) ? profile.cvData.projects : [],
  }
}

/**
 * Explicit profile-to-CV refresh:
 * Updates core profile-backed personal fields from the latest main profile (when non-empty),
 * while preserving all CV-only fields (location, summary, linkedin, website) and all
 * CV-only sections (education, experience, skills, certifications, projects, references).
 */
export function mergeProfileRefreshIntoCV(
  currentCV: CVData,
  latestProfile: ProfileWithCV
): CVData {
  return {
    ...currentCV,
    personal: {
      ...currentCV.personal,
      full_name: pickNonEmpty(latestProfile.full_name, currentCV.personal.full_name),
      email: pickNonEmpty(latestProfile.email, currentCV.personal.email),
      phone: pickNonEmpty(latestProfile.phone, currentCV.personal.phone),
    },
  }
}
