import { Link } from 'react-router-dom'
import { Building2, ExternalLink, Settings2 } from 'lucide-react'
import { COMPANY_INFO } from '@/config/company'
import { useCookieConsent } from '@/hooks/useCookieConsent'

export function Footer() {
  const { openModal } = useCookieConsent()
  const hasRealWebsite = !COMPANY_INFO.website.startsWith('[INSERT')

  return (
    <footer className="bg-white border-t border-[--outline-v] px-4 py-6 mt-6 text-xs text-[--on-surf-v]">
      <div className="mb-5">
        <div className="font-bold text-sm text-[--primary]">{COMPANY_INFO.platformName}</div>
        <p className="text-[11px] text-[--on-surf-v] mt-0.5 leading-relaxed">
          {COMPANY_INFO.platformTagline}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 mb-5">
        {/* Platform */}
        <nav aria-label="Platform links">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[--primary] mb-2">
            Platform
          </h2>
          <ul className="space-y-1.5 list-none p-0 m-0">
            <li>
              <Link to="/about" className="text-[--on-surf-v] hover:text-[--primary] no-underline hover:underline">
                About FuturePath AI
              </Link>
            </li>
            <li>
              <Link to="/learn" className="text-[--on-surf-v] hover:text-[--primary] no-underline hover:underline">
                Learning Directory
              </Link>
            </li>
            <li>
              <Link to="/ai" className="text-[--on-surf-v] hover:text-[--primary] no-underline hover:underline">
                Career Guidance
              </Link>
            </li>
            <li>
              <Link to="/jobs" className="text-[--on-surf-v] hover:text-[--primary] no-underline hover:underline">
                Opportunities
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-[--on-surf-v] hover:text-[--primary] no-underline hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* Legal */}
        <nav aria-label="Legal links">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[--primary] mb-2">
            Legal
          </h2>
          <ul className="space-y-1.5 list-none p-0 m-0">
            <li>
              <Link to="/privacy-policy" className="text-[--on-surf-v] hover:text-[--primary] no-underline hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="text-[--on-surf-v] hover:text-[--primary] no-underline hover:underline">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/cookie-policy" className="text-[--on-surf-v] hover:text-[--primary] no-underline hover:underline">
                Cookie Policy
              </Link>
            </li>
            <li>
              <Link to="/refund-and-cancellation-policy" className="text-[--on-surf-v] hover:text-[--primary] no-underline hover:underline">
                Refund &amp; Cancellation
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-1 text-[--primary] font-semibold bg-transparent border-none p-0 cursor-pointer font-sans text-xs hover:underline"
              >
                <Settings2 size={12} aria-hidden="true" /> Cookie Settings
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Company */}
      <div className="pt-4 border-t border-[--surf-cont] mb-4">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[--primary] mb-1.5">
          <Building2 size={13} aria-hidden="true" /> Company
        </div>
        <p className="text-xs font-semibold text-[--on-bg]">
          Developed by {COMPANY_INFO.companyName}
        </p>
        <p className="text-[11px] text-[--on-surf-v] mt-0.5 leading-relaxed">
          {COMPANY_INFO.companyRole} ({COMPANY_INFO.country})
        </p>
        <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px]">
          <Link to="/about#company" className="text-[--primary] font-semibold hover:underline">
            Company Information
          </Link>
          {hasRealWebsite ? (
            <a
              href={COMPANY_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[--primary] font-semibold hover:underline"
            >
              Official Website <ExternalLink size={10} aria-hidden="true" />
            </a>
          ) : (
            <span className="text-[--outline]">{COMPANY_INFO.website}</span>
          )}
        </div>
      </div>

      {/* Copyright */}
      <div className="pt-3 border-t border-[--surf-cont] text-[11px] text-[--on-surf-v]">
        © {new Date().getFullYear()} {COMPANY_INFO.platformName} · Developed by{' '}
        {COMPANY_INFO.companyName}.
      </div>
    </footer>
  )
}
