import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Compass, RotateCcw, Sparkles } from 'lucide-react'
import { LEARNING_DEPARTMENTS, DEPARTMENT_BY_ID } from '@/data/learningDepartments'
import {
  LEARNING_PROVIDERS,
  getDirectoryStats,
  getFeaturedProviders,
  getProvidersByDepartment,
} from '@/data/learningDirectory'
import { DepartmentCard } from '@/components/learn/DepartmentCard'
import { ProviderCard } from '@/components/learn/ProviderCard'
import { LearningFilters, type LearningFilterState } from '@/components/learn/LearningFilters'
import { ExternalLearningNotice } from '@/components/learn/ExternalLearningNotice'
import {
  INITIAL_LEARNING_FILTERS,
  filterDepartments,
  filterProviders,
  hasActiveLearningFilters,
} from '@/lib/learningFilters'

const SUGGESTED_CATEGORIES = [
  'AI & Machine Learning',
  'Digital Marketing',
  'Sustainable Agriculture',
  'Public Health',
  'Graphic Design',
  'Accounting',
  'Construction Safety',
  'English',
]

export function LearnPage() {
  const navigate = useNavigate()
  const [filters, setFilters] = useState<LearningFilterState>(INITIAL_LEARNING_FILTERS)

  const stats = useMemo(() => getDirectoryStats(), [])
  const featuredProviders = useMemo(() => getFeaturedProviders().slice(0, 6), [])

  const isFiltering = hasActiveLearningFilters(filters)

  const filteredProviders = useMemo(
    () => (isFiltering ? filterProviders(LEARNING_PROVIDERS, filters) : []),
    [isFiltering, filters]
  )

  const filteredDepartments = useMemo(
    () => filterDepartments(LEARNING_DEPARTMENTS, filters.query),
    [filters.query]
  )

  const handleOpenDepartment = (slug: string) => {
    navigate(`/learn/department/${slug}`)
  }

  const handleOpenDepartmentById = (departmentId: string) => {
    const dept = DEPARTMENT_BY_ID.get(departmentId)
    if (dept) navigate(`/learn/department/${dept.slug}`)
  }

  const resetFilters = () => setFilters(INITIAL_LEARNING_FILTERS)

  return (
    <div className="p-4 animate-fade-in">
      {/* Hero Header */}
      <section className="bg-[--primary] text-white rounded-2xl p-5 mb-4">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-full mb-3">
          <Compass size={12} aria-hidden="true" />
          Learning Discovery Directory
        </div>
        <h1 className="text-xl font-bold leading-snug mb-2">
          Discover Where Your Next Skill Begins
        </h1>
        <p className="text-xs text-white/85 leading-relaxed mb-4">
          FuturePath connects African learners with trusted educational institutions and global
          learning platforms. Explore {stats.totalDepartments} career departments and{' '}
          {stats.uniqueInstitutions} external providers, then continue learning directly on their
          official websites.
        </p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-white/10 rounded-xl py-2 px-1">
            <div className="text-base font-extrabold">{stats.totalDepartments}</div>
            <div className="text-[10px] text-white/80">Departments</div>
          </div>
          <div className="bg-white/10 rounded-xl py-2 px-1">
            <div className="text-base font-extrabold">{stats.uniqueInstitutions}</div>
            <div className="text-[10px] text-white/80">Institutions</div>
          </div>
          <div className="bg-white/10 rounded-xl py-2 px-1">
            <div className="text-base font-extrabold">{stats.totalProviderRecords}</div>
            <div className="text-[10px] text-white/80">Directory Links</div>
          </div>
        </div>
      </section>

      {/* External Learning Notice */}
      <ExternalLearningNotice />

      {/* Global Search & Filters */}
      <LearningFilters
        filters={filters}
        onChange={setFilters}
        onReset={resetFilters}
        departments={LEARNING_DEPARTMENTS}
        showDepartmentSelect
      />

      {/* Suggested Learning Categories */}
      <section className="mb-5" aria-label="Suggested learning categories">
        <div className="flex items-center gap-1.5 mb-2">
          <Sparkles size={14} className="text-[--secondary]" aria-hidden="true" />
          <h2 className="text-xs font-bold uppercase tracking-wide text-[--on-surf-v]">
            Suggested Learning Areas
          </h2>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {SUGGESTED_CATEGORIES.map(category => (
            <button
              key={category}
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, query: category }))}
              className={`chip ${filters.query.toLowerCase() === category.toLowerCase() ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Active Search / Filter Results */}
      {isFiltering ? (
        <section aria-label="Search results">
          {filteredDepartments.length > 0 && filters.departmentId === 'all' && (
            <div className="mb-5">
              <h2 className="text-sm font-bold text-[--primary] mb-2.5">
                Matching Departments ({filteredDepartments.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredDepartments.map(dept => (
                  <DepartmentCard
                    key={dept.id}
                    department={dept}
                    providerCount={getProvidersByDepartment(dept.id).length}
                    onSelect={handleOpenDepartment}
                    compact
                  />
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[--primary]">
              Matching Providers ({filteredProviders.length})
            </h2>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[--secondary] bg-transparent border-none cursor-pointer font-sans inline-flex items-center gap-1"
            >
              <RotateCcw size={12} /> Reset filters
            </button>
          </div>

          {filteredProviders.length === 0 ? (
            <div className="card text-center py-10">
              <div className="text-3xl mb-2" aria-hidden="true">🔍</div>
              <p className="text-sm font-bold text-[--primary] mb-1">
                No providers match your current filters
              </p>
              <p className="text-xs text-[--on-surf-v] mb-4">
                Try another subject keyword or clear your verified attribute filters.
              </p>
              <button type="button" className="btn btn-outline btn-sm" onClick={resetFilters}>
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProviders.map(provider => (
                <ProviderCard
                  key={provider.id}
                  provider={provider}
                  showDepartmentBadge
                  onSelectDepartment={handleOpenDepartmentById}
                  ctaLabel="Visit Learning Platform"
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Featured Learning Providers */}
          <section className="mb-6" aria-label="Featured learning providers">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-[--primary]">Featured Learning Providers</h2>
              <span className="text-[11px] font-semibold text-[--on-surf-v]">
                External platforms
              </span>
            </div>
            <div className="space-y-3">
              {featuredProviders.map(provider => (
                <ProviderCard
                  key={provider.id}
                  provider={provider}
                  showDepartmentBadge
                  onSelectDepartment={handleOpenDepartmentById}
                  ctaLabel="Explore Courses"
                />
              ))}
            </div>
          </section>

          {/* Browse by Department (All 20) */}
          <section aria-label="Browse by department">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-[--primary]">
                Browse by Department ({LEARNING_DEPARTMENTS.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LEARNING_DEPARTMENTS.map(dept => (
                <DepartmentCard
                  key={dept.id}
                  department={dept}
                  providerCount={getProvidersByDepartment(dept.id).length}
                  onSelect={handleOpenDepartment}
                />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
