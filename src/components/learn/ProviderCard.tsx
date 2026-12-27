import { Award, CheckCircle2, ExternalLink, Globe, Sparkles, AlertCircle } from 'lucide-react'
import { clsx } from 'clsx'
import { useState } from 'react'
import type { LearningProvider } from '@/types/learning'
import { getProviderLogo, FALLBACK_LOGO } from '@/data/providerLogos'

interface ProviderCardProps {
  provider: LearningProvider
  showDepartmentBadge?: boolean
  onSelectDepartment?: (departmentId: string) => void
  ctaLabel?: 'Explore Courses' | 'Visit Learning Platform'
}

export function getProviderInitials(name: string): string {
  const words = name.replace(/[^a-zA-Z0-9\s]/g, '').trim().split(/\s+/)
  if (!words[0]) return 'FP'
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

export function ProviderCard({
  provider,
  showDepartmentBadge = false,
  onSelectDepartment,
  ctaLabel = 'Explore Courses',
}: ProviderCardProps) {
  const hasVerifiedFree = provider.verified && provider.priceCategory === 'Free'
  const hasVerifiedFreemium = provider.verified && provider.priceCategory === 'Freemium'
  const hasVerifiedCert =
    provider.verified &&
    (provider.certificateAvailability === 'Yes' || provider.certificateAvailability === 'Optional / Paid')
  const isVerifiedBeginner = provider.verified && provider.beginnerFriendly === true

  const logoInfo = getProviderLogo(provider.name)
  const logoSrc = logoInfo?.logoUrl ?? provider.logo ?? null
  const logoAlt = logoInfo?.altText ?? `${provider.name} logo`

  // Single-step error flag prevents any endless fallback error loop
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <article className="bg-white border border-[--outline-v] rounded-2xl p-4 hover:border-[--primary] transition-colors">
      {/* Header row */}
      <div className="flex items-start gap-3 mb-2.5">
        <div className="w-11 h-11 rounded-xl bg-[--surf-low] text-[--primary] font-bold text-sm flex items-center justify-center flex-shrink-0 border border-[--outline-v]/40 overflow-hidden p-1.5">
          {logoSrc && !imgFailed ? (
            <img
              src={logoSrc}
              alt={logoAlt}
              loading="lazy"
              className="w-full h-full object-contain"
              onError={() => setImgFailed(true)}
            />
          ) : imgFailed ? (
            <img
              src={FALLBACK_LOGO}
              alt={`${provider.name} fallback icon`}
              className="w-full h-full object-contain"
            />
          ) : (
            <span aria-hidden="true">{getProviderInitials(provider.name)}</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-sm text-[--primary] leading-snug">
              {provider.name}
            </h3>
            <span
              className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[--surf-low] text-[--on-surf-v] flex-shrink-0"
              title="External educational provider"
            >
              <Globe size={10} aria-hidden="true" /> External
            </span>
          </div>

          {showDepartmentBadge && (
            <button
              type="button"
              onClick={() => onSelectDepartment?.(provider.departmentId)}
              className="mt-1 text-[11px] font-semibold text-[--secondary] hover:underline bg-transparent border-none p-0 cursor-pointer font-sans text-left"
            >
              {provider.department}
            </button>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-[--on-surf-v] leading-relaxed mb-3">
        {provider.description}
      </p>

      {/* Subjects */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {provider.subjects.slice(0, 4).map(subject => (
          <span
            key={subject}
            className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[--surf-low] text-[--primary]"
          >
            {subject}
          </span>
        ))}
      </div>

      {/* Verified learning attributes */}
      <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
        {provider.verified ? (
          <>
            {hasVerifiedFree && (
              <span className="inline-flex items-center gap-1 tag tag-green text-[10px]">
                <CheckCircle2 size={10} aria-hidden="true" /> Free Learning
              </span>
            )}
            {hasVerifiedFreemium && (
              <span className="inline-flex items-center gap-1 tag tag-blue text-[10px]">
                <CheckCircle2 size={10} aria-hidden="true" /> Free Audit / Freemium
              </span>
            )}
            {provider.priceCategory === 'Paid' && (
              <span className="inline-flex items-center gap-1 tag tag-amber text-[10px]">
                Paid Platform
              </span>
            )}
            {hasVerifiedCert && (
              <span className="inline-flex items-center gap-1 tag tag-purple text-[10px]">
                <Award size={10} aria-hidden="true" />
                {provider.certificateAvailability === 'Yes' ? 'Certificates' : 'Optional Paid Cert'}
              </span>
            )}
            {isVerifiedBeginner && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <Sparkles size={10} aria-hidden="true" /> Beginner-Friendly
              </span>
            )}
            {provider.learningMode !== 'Unverified' && (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {provider.learningMode}
              </span>
            )}
          </>
        ) : (
          <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            <AlertCircle size={10} aria-hidden="true" />
            {provider.needsUrlVerification
              ? 'External portal · Details & learning page unverified'
              : 'External provider · Attributes unverified'}
          </span>
        )}
      </div>

      {/* Primary External Link Action */}
      <a
        href={provider.learningUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={clsx(
          'btn btn-primary btn-full btn-sm no-underline gap-1.5',
          'hover:opacity-95'
        )}
      >
        <span>{ctaLabel}</span>
        <ExternalLink size={13} aria-hidden="true" />
      </a>
    </article>
  )
}
