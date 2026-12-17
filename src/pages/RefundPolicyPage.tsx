import { Link } from 'react-router-dom'
import { LegalPageLayout } from '@/components/legal/LegalPageLayout'
import { COMPANY_INFO } from '@/config/company'

export function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Refund and Cancellation Policy"
      subtitle="Clear rules distinguishing external learning provider payments from FuturePath AI services."
    >
      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">
          1. External Learning Providers
        </h2>
        <p className="mb-2">
          {COMPANY_INFO.platformName} operates as a centralized discovery and career-development
          gateway. It does <strong>not</strong> host, sell, or process payments for external
          courses listed in the Learning Directory.
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            Where an external provider charges for a course, exam, or certificate, payment is made
            directly to that external provider on their official website.
          </li>
          <li>
            Refunds, cancellations, cooling-off periods, and billing disputes for external courses
            are governed strictly by that external provider&apos;s own terms and refund policies.
          </li>
          <li>
            {COMPANY_INFO.platformName} and {COMPANY_INFO.companyName} do not process or issue
            refunds for payments made to third-party institutions.
          </li>
        </ul>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">
          2. FuturePath AI Platform Services
        </h2>
        <p className="mb-2">
          {COMPANY_INFO.platformName} is currently provided free of charge to learners. There are{' '}
          <strong>no</strong> paid subscriptions, in-app purchases, or checkout flows active on the
          platform at this time.
        </p>
        <p>
          If paid services, premium features, or subscriptions are introduced in the future, this
          policy will be updated with clear pricing, cancellation, and refund terms prior to launch
          in accordance with applicable consumer protection laws.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">3. Questions</h2>
        <p>
          For questions about this policy, contact <strong>{COMPANY_INFO.companyName}</strong> at{' '}
          <strong>{COMPANY_INFO.email}</strong> or visit our{' '}
          <Link to="/contact" className="text-[--primary] font-semibold underline">
            Contact page
          </Link>
          .
        </p>
      </section>
    </LegalPageLayout>
  )
}
