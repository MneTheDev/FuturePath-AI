import { Settings2 } from 'lucide-react'
import { LegalPageLayout } from '@/components/legal/LegalPageLayout'
import { useCookieConsent } from '@/hooks/useCookieConsent'

export function CookiePolicyPage() {
  const { openModal, preferences, hasConsented, updatedAt } = useCookieConsent()

  return (
    <LegalPageLayout
      title="Cookie Policy"
      subtitle="Transparent details about cookies, browser storage, and third-party connections used by FuturePath AI."
    >
      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">1. What Are Cookies &amp; Browser Storage?</h2>
        <p>
          Cookies are small text files stored on your device by a website. Modern web applications
          also use browser storage (such as <code>localStorage</code>) to keep you signed in and
          remember your settings.
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">2. What FuturePath AI Actually Uses</h2>
        <p className="mb-2">
          Based on an inspection of our current codebase, FuturePath AI uses only the following
          essential browser storage and external resource connections:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Essential Authentication Storage (Strictly Necessary):</strong> Supabase Auth
            stores your sign-in session token in <code>localStorage</code> so you remain logged in
            across page reloads. Remains active until you sign out or clear browser storage.
          </li>
          <li>
            <strong>Consent Preference Storage (Strictly Necessary):</strong>{' '}
            <code>futurepath_cookie_consent_v1</code> in <code>localStorage</code> remembers your
            cookie consent choices.
          </li>
          <li>
            <strong>Third-Party Font Connection:</strong> The application loads web fonts from
            Google Fonts (<code>fonts.googleapis.com</code> / <code>fonts.gstatic.com</code>).
          </li>
        </ul>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">
          3. Analytics, Functional &amp; Marketing Cookies
        </h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Analytics Cookies:</strong> None are currently active in FuturePath AI (we do
            not use Google Analytics, GTM, Hotjar, Clarity, or PostHog).
          </li>
          <li>
            <strong>Functional Preferences:</strong> Optional UI preferences are only enabled if
            you opt in via Cookie Settings.
          </li>
          <li>
            <strong>Marketing Cookies:</strong> FuturePath AI does not use advertising or marketing
            cookies.
          </li>
          <li>
            <strong>Third-Party Websites:</strong> External learning providers and employers linked
            from our directory may set their own cookies when you visit their websites.
          </li>
        </ul>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-2">4. Manage or Withdraw Consent</h2>
        <p className="mb-3">
          You can review, change, or withdraw your consent preferences at any time using the button
          below or the persistent <strong>Cookie Settings</strong> link in the footer.
        </p>
        <div className="p-3 rounded-xl bg-[--surf-low] border border-[--outline-v] mb-3 text-[11px]">
          <div>
            <strong>Consent status:</strong> {hasConsented ? 'Saved' : 'Not yet selected'}
            {updatedAt ? ` (${new Date(updatedAt).toLocaleDateString()})` : ''}
          </div>
          <div>
            <strong>Strictly Necessary:</strong> Active · <strong>Functional:</strong>{' '}
            {preferences.functional ? 'Allowed' : 'Off'} · <strong>Analytics:</strong>{' '}
            {preferences.analytics ? 'Allowed' : 'Off'} · <strong>Marketing:</strong>{' '}
            {preferences.marketing ? 'Allowed' : 'Off'}
          </div>
        </div>
        <button type="button" onClick={openModal} className="btn btn-primary btn-sm gap-1.5">
          <Settings2 size={14} aria-hidden="true" /> Open Cookie Settings
        </button>
      </section>
    </LegalPageLayout>
  )
}
