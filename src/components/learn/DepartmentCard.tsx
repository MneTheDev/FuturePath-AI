import { ArrowRight } from 'lucide-react'
import { clsx } from 'clsx'
import type { LearningDepartment } from '@/types/learning'
import { DepartmentIcon } from './DepartmentIcon'

interface DepartmentCardProps {
  department: LearningDepartment
  providerCount: number
  onSelect: (slug: string) => void
  compact?: boolean
}

export function DepartmentCard({
  department,
  providerCount,
  onSelect,
  compact = false,
}: DepartmentCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(department.slug)}
      className="w-full text-left bg-white border border-[--outline-v] rounded-2xl p-4 hover:border-[--primary] hover:shadow-sm transition-all cursor-pointer font-sans group"
    >
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <div
          className={clsx(
            'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
            department.accentBg,
            department.accentText
          )}
        >
          <DepartmentIcon name={department.iconName} size={20} />
        </div>
        <span className="tag tag-blue text-[11px] flex-shrink-0">
          {providerCount} {providerCount === 1 ? 'provider' : 'providers'}
        </span>
      </div>

      <h3 className="font-bold text-sm text-[--primary] mb-1 group-hover:underline">
        {department.name}
      </h3>

      {!compact && (
        <p className="text-xs text-[--on-surf-v] leading-relaxed mb-3 line-clamp-2">
          {department.description}
        </p>
      )}

      <div className="flex flex-wrap gap-1.5 mb-3">
        {department.learningAreas.slice(0, compact ? 2 : 3).map(area => (
          <span
            key={area}
            className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[--surf-low] text-[--on-surf-v]"
          >
            {area}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-1 text-xs font-semibold text-[--secondary]">
        <span>Explore department</span>
        <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
      </div>
    </button>
  )
}
