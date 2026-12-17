import { Award, CheckCircle2, RotateCcw, Search, Sparkles, X } from 'lucide-react'
import { clsx } from 'clsx'
import type { LearningDepartment } from '@/types/learning'

export interface LearningFilterState {
  query: string
  departmentId: string
  onlyVerifiedFree: boolean
  onlyVerifiedCert: boolean
  onlyVerifiedBeginner: boolean
}

interface LearningFiltersProps {
  filters: LearningFilterState
  onChange: (next: LearningFilterState) => void
  onReset: () => void
  departments?: LearningDepartment[]
  showDepartmentSelect?: boolean
  placeholder?: string
}

export function LearningFilters({
  filters,
  onChange,
  onReset,
  departments = [],
  showDepartmentSelect = false,
  placeholder = 'Search departments, providers, or subjects…',
}: LearningFiltersProps) {
  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.departmentId !== 'all' ||
    filters.onlyVerifiedFree ||
    filters.onlyVerifiedCert ||
    filters.onlyVerifiedBeginner

  return (
    <div className="space-y-3 mb-4">
      {/* Search input */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[--outline]"
          aria-hidden="true"
        />
        <input
          type="search"
          aria-label={placeholder}
          className="input pl-10 pr-9"
          placeholder={placeholder}
          value={filters.query}
          onChange={e => onChange({ ...filters, query: e.target.value })}
        />
        {filters.query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onChange({ ...filters, query: '' })}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[--outline] hover:bg-[--surf-low] border-none bg-transparent cursor-pointer"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Department select (on global landing) */}
      {showDepartmentSelect && departments.length > 0 && (
        <div>
          <select
            aria-label="Filter by department"
            className="input py-2.5 text-xs font-semibold"
            value={filters.departmentId}
            onChange={e => onChange({ ...filters, departmentId: e.target.value })}
          >
            <option value="all">All 20 Learning Departments</option>
            {departments.map(dept => (
              <option key={dept.id} value={dept.id}>
                {dept.number}. {dept.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Verified attribute filter chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          className={clsx('chip inline-flex items-center gap-1', filters.onlyVerifiedFree && 'active')}
          onClick={() => onChange({ ...filters, onlyVerifiedFree: !filters.onlyVerifiedFree })}
        >
          <CheckCircle2 size={12} /> Free (Verified)
        </button>
        <button
          type="button"
          className={clsx('chip inline-flex items-center gap-1', filters.onlyVerifiedCert && 'active')}
          onClick={() => onChange({ ...filters, onlyVerifiedCert: !filters.onlyVerifiedCert })}
        >
          <Award size={12} /> Certificates (Verified)
        </button>
        <button
          type="button"
          className={clsx('chip inline-flex items-center gap-1', filters.onlyVerifiedBeginner && 'active')}
          onClick={() => onChange({ ...filters, onlyVerifiedBeginner: !filters.onlyVerifiedBeginner })}
        >
          <Sparkles size={12} /> Beginner-Friendly (Verified)
        </button>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="flex-shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[--primary] bg-[--surf-cont] border-none cursor-pointer font-sans"
          >
            <RotateCcw size={12} /> Reset
          </button>
        )}
      </div>
    </div>
  )
}
