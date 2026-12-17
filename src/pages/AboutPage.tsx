import { Building2, Compass, Globe, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LegalPageLayout } from '@/components/legal/LegalPageLayout'
import { COMPANY_INFO } from '@/config/company'

export function AboutPage() {
  return (
    <LegalPageLayout
      title={`About ${COMPANY_INFO.platformName}`}
      subtitle={COMPANY_INFO.platformTagline}
      showDraftNotice={false}
    >
      <section className="card">
        <div className="flex items-center gap-2 mb-2">
          <Compass size={16} className="text-[--primary]" aria-hidden="true" />
          <h2 className="text-sm font-bold text-[--primary]">Our Mission</h2>
        </div>
        <p>
          {COMPANY_INFO.platformName} is designed to help youth, students, and job seekers in
          Eswatini and across Africa discover career pathways, build ATS-ready CVs, prepare for
          interviews, explore job opportunities, and connect with external learning institutions
          across 20 career departments.
        </p>
      </section>

      <section id="company" className="card">
        <div className="flex items-center gap-2 mb-2">
          <Building2 size={16} className="text-[--secondary]" aria-hidden="true" />
          <h2 className="text-sm font-bold text-[--primary]">
            Developed by {COMPANY_INFO.companyName}
          </h2>
        </div>
        <p className="mb-3">{COMPANY_INFO.companyRole}</p>

        <dl className="space-y-2 bg-[--surf-low] rounded-xl p-3 border border-[--outline-v]">
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-wider text-[--on-surf-v]">
              Company Name
            </dt>
            <dd className="font-semibold text-[--primary]">{COMPANY_INFO.companyName}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-wider text-[--on-surf-v]">
              Country
            </dt>
            <dd className="font-semibold text-[--primary]">{COMPANY_INFO.country}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-wider text-[--on-surf-v]">
              Official Business Website
            </dt>
            <dd className="font-medium text-[--on-bg]">{COMPANY_INFO.website}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-wider text-[--on-surf-v]">
              Official Business Email
            </dt>
            <dd className="font-medium text-[--on-bg]">{COMPANY_INFO.email}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-wider text-[--on-surf-v]">
              Business Address
            </dt>
            <dd className="font-medium text-[--on-bg]">{COMPANY_INFO.address}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-wider text-[--on-surf-v]">
              Registration Number
            </dt>
            <dd className="font-medium text-[--on-bg]">{COMPANY_INFO.registrationNumber}</dd>
          </div>
        </dl>
      </section>

      <section className="card">
        <div className="flex items-center gap-2 mb-2">
          <Globe size={16} className="text-[--primary]" aria-hidden="true" />
          <h2 className="text-sm font-bold text-[--primary]">External Learning Transparency</h2>
        </div>
        <p>
          We act strictly as an independent discovery gateway. Listing an institution or course
          provider in our Learning Directory does not imply an official partnership, endorsement, or
          accreditation.
        </p>
      </section>

      <section className="card">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck size={16} className="text-[--secondary]" aria-hidden="true" />
          <h2 className="text-sm font-bold text-[--primary]">Governance &amp; Policies</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/privacy-policy" className="btn btn-outline btn-sm no-underline">
            Privacy Policy
          </Link>
          <Link to="/terms-and-conditions" className="btn btn-outline btn-sm no-underline">
            Terms &amp; Conditions
          </Link>
          <Link to="/cookie-policy" className="btn btn-outline btn-sm no-underline">
            Cookie Policy
          </Link>
          <Link to="/contact" className="btn btn-primary btn-sm no-underline">
            Contact Us
          </Link>
        </div>
      </section>
    </LegalPageLayout>
  )
}
