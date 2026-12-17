import { Link } from 'react-router-dom'
import { LegalPageLayout } from '@/components/legal/LegalPageLayout'
import { COMPANY_INFO } from '@/config/company'

export function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle={`How ${COMPANY_INFO.platformName} (developed by ${COMPANY_INFO.companyName}) handles personal information.`}
    >
      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">1. Who We Are</h2>
        <p>
          <strong>{COMPANY_INFO.platformName}</strong> is a youth-focused career development and
          opportunity discovery platform developed and maintained by{' '}
          <strong>{COMPANY_INFO.companyName}</strong> in {COMPANY_INFO.country}.
        </p>
        <p className="mt-2">
          Privacy enquiries may be sent to: <strong>{COMPANY_INFO.privacyEmail}</strong>
          <br />
          Business address: <strong>{COMPANY_INFO.address}</strong>
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">2. Information We Collect &amp; Why</h2>
        <p className="mb-2">
          We follow a data-minimisation approach and only collect information needed to provide the
          features you choose to use:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Account &amp; Profile Information:</strong> Full name, email address, password
            (handled via Supabase Authentication), optional phone number, and optional profile
            picture. Used to create and secure your account and display your profile.
          </li>
          <li>
            <strong>CV Builder Data:</strong> Personal details, education, work experience, skills,
            certifications, projects, and references that you enter in the CV Builder. Used to
            generate your CV preview/PDF and save your CV draft to your account.
          </li>
          <li>
            <strong>Job &amp; Opportunity Activity:</strong> Saved job listings and job applications
            you submit through the platform.
          </li>
          <li>
            <strong>AI Career Copilot Inputs:</strong> Education level, industry preference,
            qualifications, career goal, skills, interests, and optional name/age or career
            questions you enter when requesting AI career guidance.
          </li>
          <li>
            <strong>Contact Form Submissions:</strong> Name, email address, subject, and message when
            you contact us.
          </li>
        </ul>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">3. How Information Is Stored &amp; Protected</h2>
        <p>
          Account authentication, profile records, saved jobs, applications, CV data, and avatar
          uploads are stored using <strong>Supabase</strong> infrastructure configured for this
          application. In local development or fallback mock mode, authentication session data is
          stored in your browser&apos;s <code>localStorage</code>.
        </p>
        <p className="mt-2">
          We apply standard access controls configured in our application and backend, but no online
          system can guarantee absolute security. Please avoid entering sensitive personal
          identification numbers (such as national ID or banking details) into free-text fields.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">4. External Services &amp; Data Sharing</h2>
        <p className="mb-2">
          We do not sell your personal information. Depending on the features you use, data may be
          processed by:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Supabase:</strong> Provides user authentication, database storage, and file
            storage for profile avatars.
          </li>
          <li>
            <strong>Azure OpenAI (via our backend API):</strong> When configured, career profile
            inputs submitted in the AI Career Copilot are sent to our backend endpoint{' '}
            <code>/api/ai-career-agent</code> and forwarded to Azure OpenAI to generate career
            recommendations.
          </li>
          <li>
            <strong>Google Fonts:</strong> The website loads typography from{' '}
            <code>fonts.googleapis.com</code> and <code>fonts.gstatic.com</code>, which receives
            standard HTTP request metadata (such as IP address and browser user agent).
          </li>
          <li>
            <strong>External Learning Providers &amp; Employers:</strong> Clicking links in the
            Learning Directory or Jobs section takes you to independent third-party websites
            governed by their own privacy policies.
          </li>
        </ul>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">5. Analytics, Tracking &amp; Cookies</h2>
        <p>
          FuturePath AI does <strong>not</strong> currently run third-party advertising pixels or
          behavioural analytics scripts (such as Google Analytics, Meta Pixel, Hotjar, or Clarity).
          Browser storage is used for essential authentication sessions and to remember your cookie
          preferences. See our{' '}
          <Link to="/cookie-policy" className="text-[--primary] font-semibold underline">
            Cookie Policy
          </Link>{' '}
          for full details.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">6. Data Retention</h2>
        <p>
          Account, profile, and CV records remain stored in the database until you remove them or
          request account deletion. Browser session tokens remain in <code>localStorage</code> until
          you sign out or clear browser storage.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">7. Your Rights</h2>
        <p className="mb-2">
          Subject to applicable data protection laws (including Eswatini&apos;s Data Protection Act,
          2022 and other applicable regional laws), you may request to:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Access a copy of the personal information we hold about you.</li>
          <li>Correct inaccurate or incomplete personal information.</li>
          <li>Request deletion of your account and associated records.</li>
          <li>Withdraw optional consent where processing is based on consent.</li>
        </ul>
        <p className="mt-2">
          To exercise any of these rights, contact us at{' '}
          <strong>{COMPANY_INFO.privacyEmail}</strong> or via our{' '}
          <Link to="/contact" className="text-[--primary] font-semibold underline">
            Contact page
          </Link>
          .
        </p>
      </section>
    </LegalPageLayout>
  )
}
