import { Link } from 'react-router-dom'
import { LegalPageLayout } from '@/components/legal/LegalPageLayout'
import { COMPANY_INFO } from '@/config/company'

export function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms and Conditions"
      subtitle={`Terms governing use of ${COMPANY_INFO.platformName}, developed by ${COMPANY_INFO.companyName}.`}
    >
      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">1. Acceptance of Terms</h2>
        <p>
          By accessing or using {COMPANY_INFO.platformName} ({COMPANY_INFO.platformUrl}), you agree
          to be bound by these Terms and Conditions. If you do not agree, please discontinue use of
          the platform.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">2. Eligibility &amp; Account Responsibilities</h2>
        <p>
          You are responsible for providing accurate registration details, keeping your login
          credentials confidential, and all activity occurring under your account.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">3. Appropriate Use of FuturePath AI</h2>
        <p>
          You agree to use the platform lawfully and respectfully for personal career development,
          education discovery, and job preparation. You must not attempt to disrupt service
          availability, scrape data unlawfully, or impersonate another person or institution.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">4. User Responsibilities</h2>
        <p>
          You are solely responsible for the accuracy of information included in your CV, job
          applications, and profile. Always verify requirements directly with prospective
          employers or educational institutions before applying.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">5. Intellectual Property &amp; Ownership</h2>
        <p>
          The {COMPANY_INFO.platformName} interface, branding, software code, and original platform
          content are owned by or licensed to <strong>{COMPANY_INFO.companyName}</strong>. Third-party
          institution names, trademarks, and external resources remain the property of their
          respective owners.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">6. Platform Content &amp; Availability</h2>
        <p>
          FuturePath AI is an opportunity discovery and career guidance platform. We aim to keep
          information accurate and up to date, but we do not guarantee uninterrupted availability or
          that every external listing remains current.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">
          7. External Learning Providers &amp; Third-Party Websites
        </h2>
        <p>
          FuturePath AI does <strong>not</strong> own, host, or operate the external learning
          institutions listed in the Learning Directory. Listing an institution does not imply
          endorsement, accreditation, or an official partnership. External providers maintain their
          own websites, terms, pricing, courses, certificates, and privacy policies.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">
          8. Jobs, Scholarships, Internships &amp; Opportunities
        </h2>
        <p>
          FuturePath AI does not guarantee admission, employment, scholarships, internships, or
          certification. Hiring, admission, and award decisions are made solely by the relevant
          employers, institutions, or programme organisers.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">
          9. AI-Generated Recommendations &amp; Limitations
        </h2>
        <p>
          Outputs from the AI Career Copilot are automated informational suggestions and do not
          constitute professional, legal, financial, or academic advice. Use your own judgement and
          consult qualified advisors before making major career or education decisions.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">10. Account Suspension or Termination</h2>
        <p>
          We may suspend or terminate access if an account is used in breach of these Terms, for
          abusive activity, or to protect platform security.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">11. Service Changes &amp; Discontinuation</h2>
        <p>
          {COMPANY_INFO.companyName} may modify, update, or discontinue parts of the platform at any
          time without prior notice.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">12. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by applicable law, {COMPANY_INFO.companyName} and{' '}
          {COMPANY_INFO.platformName} are not liable for indirect or consequential losses arising
          from your use of the platform or third-party websites linked from it.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">13. Governing Law &amp; Dispute Resolution</h2>
        <p>
          These Terms are governed by the laws of the <strong>Kingdom of Eswatini</strong>, subject
          to mandatory consumer or data protection rights applicable in your jurisdiction.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">14. Contact Information</h2>
        <p>
          Developer: <strong>{COMPANY_INFO.companyName}</strong> ({COMPANY_INFO.country})
          <br />
          Email: <strong>{COMPANY_INFO.email}</strong>
          <br />
          Or reach us via the{' '}
          <Link to="/contact" className="text-[--primary] font-semibold underline">
            Contact page
          </Link>
          .
        </p>
      </section>
    </LegalPageLayout>
  )
}
