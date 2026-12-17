import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { clsx } from 'clsx'
import { DEPARTMENT_BY_SLUG, LEARNING_DEPARTMENTS } from '@/data/learningDepartments'
import { getProvidersByDepartment } from '@/data/learningDirectory'
import { DepartmentIcon } from '@/components/learn/DepartmentIcon'
import { ProviderCard } from '@/components/learn/ProviderCard'
import { LearningFilters, type LearningFilterState } from '@/components/learn/LearningFilters'
import { ExternalLearningNotice } from '@/components/learn/ExternalLearningNotice'
import {
  INITIAL_LEARNING_FILTERS,
  filterProviders,
  hasActiveLearningFilters,
} from '@/lib/learningFilters'

export function DepartmentPage() {
  const { departmentSlug } = useParams<{ departmentSlug: string }>()
  const navigate = useNavigate()
  const [filters, setFilters] = useState<LearningFilterState>(INITIAL_LEARNING_FILTERS)

  const department = departmentSlug ? DEPARTMENT_BY_SLUG.get(departmentSlug) : undefined

  useEffect(() => {
    setFilters(INITIAL_LEARNING_FILTERS)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [departmentSlug])

  const allDepartmentProviders = useMemo(
    () => (department ? getProvidersByDepartment(department.id) : []),
    [department]
  )

  const filteredProviders = useMemo(
    () => filterProviders(allDepartmentProviders, filters),
    [allDepartmentProviders, filters]
  )

  if (!department) {
    return (
      <div className="p-4 animate-fade-in">
        <button
          type="button"
          onClick={() => navigate('/learn')}
          className="flex items-center gap-1.5 text-sm font-semibold text-[--primary] mb-4 border-none bg-transparent cursor-pointer font-sans"
        >
          <ArrowLeft size={16} /> Back to Learning Directory
        </button>
        <div className="card text-center py-10">
          <div className="text-3xl mb-2">🧭</div>
          <h1 className="text-base font-bold text-[--primary] mb-1">Department not found</h1>
          <p className="text-xs text-[--on-surf-v] mb-4">
            Choose one of our 20 career learning departments from the directory.
          </p>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate('/learn')}>
            Browse All Departments
          </button>
        </div>
      </div>
    )
  }

  const resetFilters = () => setFilters(INITIAL_LEARNING_FILTERS)

  return (
    <div className="p-4 animate-fade-in">
      {/* Back navigation */}
      <button
        type="button"
        onClick={() => navigate('/learn')}
        className="flex items-center gap-1.5 text-sm font-semibold text-[--primary] mb-3 border-none bg-transparent cursor-pointer font-sans"
      >
        <ArrowLeft size={16} /> Back to Learning Directory
      </button>

      {/* Department Header Card */}
      <section className="card mb-4">
        <div className="flex items-start gap-3 mb-2.5">
          <div
            className={clsx(
              'w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0',
              department.accentBg,
              department.accentText
            )}
          >
            <DepartmentIcon name={department.iconName} size={24} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-semibold text-[--on-surf-v] mb-0.5">
              Department {department.number} of {LEARNING_DEPARTMENTS.length}
            </div>
            <h1 className="text-lg font-bold text-[--primary] leading-snug">
              {department.name}
            </h1>
          </div>
        </div>

        <p className="text-xs text-[--on-surf-v] leading-relaxed mb-3">
          {department.description}
        </p>

        {/* Relevant Learning Areas */}
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-[--on-surf-v] mb-1.5">
            Relevant Learning Areas (tap to filter)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {department.learningAreas.map(area => {
              const active = filters.query.toLowerCase() === area.toLowerCase()
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() =>
                    setFilters(prev => ({
                      ...prev,
                      query: active ? '' : area,
                    }))
                  }
                  className={clsx('chip text-[11px] py-1 px-2.5', active && 'active')}
                >
                  {area}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <ExternalLearningNotice />

      {/* Search & Filters */}
      <LearningFilters
        filters={filters}
        onChange={setFilters}
        onReset={resetFilters}
        placeholder={`Search ${department.shortName} providers or subjects…`}
      />

      {/* Provider Count & Reset */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-[--primary]">
          Providers ({filteredProviders.length}
          {hasActiveLearningFilters(filters) ? ` of ${allDepartmentProviders.length}` : ''})
        </h2>
        {hasActiveLearningFilters(filters) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[--secondary] bg-transparent border-none cursor-pointer font-sans inline-flex items-center gap-1"
          >
            <RotateCcw size={12} /> Reset filters
          </button>
        )}
      </div>

      {/* Provider List */}
      {filteredProviders.length === 0 ? (
        <div className="card text-center py-10 mb-6">
          <div className="text-3xl mb-2" aria-hidden="true">📚</div>
          <p className="text-sm font-bold text-[--primary] mb-1">
            No providers match your filters
          </p>
          <p className="text-xs text-[--on-surf-v] mb-4">
            Clear your search or verified attribute filters to view all {allDepartmentProviders.length}{' '}
            providers in {department.name}.
          </p>
          <button type="button" className="btn btn-outline btn-sm" onClick={resetFilters}>
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-3 mb-6">
          {filteredProviders.map(provider => (
            <ProviderCard
              key={provider.id}
              provider={provider}
              ctaLabel="Visit Learning Platform"
            />
          ))}
        </div>
      )}

      {/* Quick Switch to Other Departments */}
      <section className="border-t border-[--outline-v] pt-4" aria-label="Switch department">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[--on-surf-v] mb-2.5">
          Explore Other Departments
        </h3>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {LEARNING_DEPARTMENTS.filter(d => d.id !== department.id).map(other => (
            <button
              key={other.id}
              type="button"
              onClick={() => navigate(`/learn/department/${other.slug}`)}
              className="chip whitespace-nowrap"
            >
              {other.shortName}
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
