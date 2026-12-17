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

function getInitials(name: string): string {
  const words = name.replace(/[^a-zA-Z0-9\s]/g, '').trim().split(/\s+/)
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

function getLogoData(provider: LearningProvider) {
  const logoInfo = getProviderLogo(provider.name.toLowerCase().trim())
  if (logoInfo) {
    return {
      src: logoInfo.logoUrl,
      alt: logoInfo.altText,
      fallbackSrc: FALLBACK_LOGO,
    }
  }
  if (provider.logo) {
    return {
      src: provider.logo,
      alt: `${provider.name} logo`,
      fallbackSrc: FALLBACK_LOGO,
    }
  }
  return null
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

  const [logoState, setLogoState] = useState<'loading' | 'success' | 'error'>('loading')
  const logoData = getLogoData(provider)

  return (
    <article className="bg-white border border-[--outline-v] rounded-2xl p-4 hover:border-[--primary] transition-colors">
      {/* Header row */}
      <div className="flex items-start gap-3 mb-2.5">
        <div
          className="w-11 h-11 rounded-xl bg-[--surf-cont] text-[--primary] font-bold text-sm flex items-center justify-center flex-shrink-0 border border-[--outline-v]/40 relative overflow-hidden"
          aria-hidden="true"
        >
          {logoData ? (
            <>
              <img
                src={logoData.src}
                alt={logoData.alt}
                className={clsx(
                  'w-full h-full object-contain rounded-xl transition-opacity',
                  logoState === 'success' ? 'opacity-100' : 'opacity-0'
                )}
                onLoad={() => setLogoState('success')}
                onError={() => setLogoState('error')}
              />
              {logoState !== 'success' && (
                <img
                  src={logoData.fallbackSrc}
                  alt={logoData.alt}
                  className="w-full h-full object-contain rounded-xl"
                  onLoad={() => setLogoState('success')}
                  onError={() => setLogoState('error')}
                />
              )}
              {logoState === 'error' && (
                <span className="text-xs font-bold">{getInitials(provider.name)}</span>
              )}
            </>
          ) : (
            getInitials(provider.name)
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
              <Globe size={10} /> External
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
                <CheckCircle2 size={10} /> Free Learning
              </span>
            )}
            {hasVerifiedFreemium && (
              <span className="inline-flex items-center gap-1 tag tag-blue text-[10px]">
                <CheckCircle2 size={10} /> Free Audit / Freemium
              </span>
            )}
            {provider.priceCategory === 'Paid' && (
              <span className="inline-flex items-center gap-1 tag tag-amber text-[10px]">
                Paid Platform
              </span>
            )}
            {hasVerifiedCert && (
              <span className="inline-flex items-center gap-1 tag tag-purple text-[10px]">
                <Award size={10} />
                {provider.certificateAvailability === 'Yes' ? 'Certificates' : 'Optional Paid Cert'}
              </span>
            )}
            {isVerifiedBeginner && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <Sparkles size={10} /> Beginner-Friendly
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
            <AlertCircle size={10} />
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
