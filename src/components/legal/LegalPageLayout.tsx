import { ArrowLeft, Info } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { COMPANY_INFO } from '@/config/company'

interface LegalPageLayoutProps {
  title: string
  subtitle?: string
  showDraftNotice?: boolean
  children: React.ReactNode
}

export function LegalPageLayout({
  title,
  subtitle,
  showDraftNotice = true,
  children,
}: LegalPageLayoutProps) {
  const navigate = useNavigate()

  return (
    <div className="p-4 animate-fade-in">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[--primary] mb-3 border-none bg-transparent cursor-pointer font-sans"
      >
        <ArrowLeft size={16} aria-hidden="true" /> Back
      </button>

      <header className="mb-4">
        <h1 className="text-xl font-bold text-[--primary] mb-1">{title}</h1>
        {subtitle && <p className="text-xs text-[--on-surf-v] leading-relaxed">{subtitle}</p>}
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[--on-surf-v]">
          <span>
            <strong>Effective Date:</strong> {COMPANY_INFO.effectiveDate}
          </span>
          <span>
            <strong>Last Updated:</strong> {COMPANY_INFO.lastUpdated}
          </span>
        </div>
      </header>

      {showDraftNotice && (
        <aside
          aria-label="Legal review notice"
          className="card card-amber mb-4 flex items-start gap-2.5"
        >
          <Info size={16} className="text-amber-800 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs text-amber-900 leading-relaxed">
            {COMPANY_INFO.legalReviewNotice}
          </p>
        </aside>
      )}

      <div className="space-y-4 text-xs text-[--on-surf-v] leading-relaxed">{children}</div>
    </div>
  )
}
