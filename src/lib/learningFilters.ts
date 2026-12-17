import type { LearningDepartment, LearningProvider } from '@/types/learning'
import type { LearningFilterState } from '@/components/learn/LearningFilters'

export const INITIAL_LEARNING_FILTERS: LearningFilterState = {
  query: '',
  departmentId: 'all',
  onlyVerifiedFree: false,
  onlyVerifiedCert: false,
  onlyVerifiedBeginner: false,
}

export function hasActiveLearningFilters(filters: LearningFilterState): boolean {
  return (
    filters.query.trim() !== '' ||
    filters.departmentId !== 'all' ||
    filters.onlyVerifiedFree ||
    filters.onlyVerifiedCert ||
    filters.onlyVerifiedBeginner
  )
}

export function filterProviders(
  providers: LearningProvider[],
  filters: LearningFilterState
): LearningProvider[] {
  const q = filters.query.trim().toLowerCase()

  return providers.filter(provider => {
    if (filters.departmentId !== 'all' && provider.departmentId !== filters.departmentId) {
      return false
    }

    if (filters.onlyVerifiedFree && !(provider.verified && provider.priceCategory === 'Free')) {
      return false
    }

    if (
      filters.onlyVerifiedCert &&
      !(
        provider.verified &&
        (provider.certificateAvailability === 'Yes' ||
          provider.certificateAvailability === 'Optional / Paid')
      )
    ) {
      return false
    }

    if (filters.onlyVerifiedBeginner && !(provider.verified && provider.beginnerFriendly === true)) {
      return false
    }

    if (!q) return true

    return (
      provider.name.toLowerCase().includes(q) ||
      provider.department.toLowerCase().includes(q) ||
      provider.description.toLowerCase().includes(q) ||
      provider.subjects.some(s => s.toLowerCase().includes(q))
    )
  })
}

export function filterDepartments(
  departments: LearningDepartment[],
  query: string
): LearningDepartment[] {
  const q = query.trim().toLowerCase()
  if (!q) return departments

  return departments.filter(
    dept =>
      dept.name.toLowerCase().includes(q) ||
      dept.description.toLowerCase().includes(q) ||
      dept.learningAreas.some(area => area.toLowerCase().includes(q))
  )
}
