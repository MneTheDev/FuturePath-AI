import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Mail, Send } from 'lucide-react'
import toast from 'react-hot-toast'
import { LegalPageLayout } from '@/components/legal/LegalPageLayout'
import { COMPANY_INFO } from '@/config/company'
import { useAuthStore } from '@/hooks/useAuthStore'

export function ContactPage() {
  const { user } = useAuthStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    if (!user) return
    setName(prev => (prev ? prev : user.full_name || ''))
    setEmail(prev => (prev ? prev : user.email || ''))
  }, [user])
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = 'Please enter your full name.'
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      next.email = 'Please enter a valid email address.'
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.'
    }
    if (!consent) {
      next.consent = 'Please confirm you have read the Privacy Policy so we can respond.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    toast.success('Message prepared. Please note email delivery requires a configured mail endpoint.')
  }

  return (
    <LegalPageLayout
      title="Contact Us"
      subtitle={`Get in touch with ${COMPANY_INFO.platformName} and ${COMPANY_INFO.companyName}.`}
      showDraftNotice={false}
    >
      <section className="card">
        <div className="flex items-center gap-2 mb-2">
          <Mail size={16} className="text-[--primary]" aria-hidden="true" />
          <h2 className="text-sm font-bold text-[--primary]">Direct Contact Details</h2>
        </div>
        <p className="mb-1">
          <strong>Company:</strong> {COMPANY_INFO.companyName} ({COMPANY_INFO.country})
        </p>
        <p className="mb-1">
          <strong>General Email:</strong> {COMPANY_INFO.email}
        </p>
        <p className="mb-1">
          <strong>Privacy Enquiries:</strong> {COMPANY_INFO.privacyEmail}
        </p>
        <p>
          <strong>Address:</strong> {COMPANY_INFO.address}
        </p>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-[--primary] mb-1">Send a Message</h2>
        <p className="text-xs text-[--on-surf-v] mb-4">
          We only ask for your name, email, and message so we can respond to your enquiry. Fields
          marked with * are required.
        </p>

        {submitted ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
            <div className="flex items-center gap-2 font-bold text-sm mb-1">
              <CheckCircle2 size={16} aria-hidden="true" /> Enquiry Recorded
            </div>
            <p className="text-xs leading-relaxed mb-3">
              Thank you, {name}. You can also email us directly at{' '}
              <strong>{COMPANY_INFO.email}</strong> once the official business email is configured.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false)
                setName('')
                setEmail('')
                setSubject('')
                setMessage('')
                setConsent(false)
              }}
              className="btn btn-outline btn-sm"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-[--primary] mb-1">
                Full Name *
              </label>
              <input
                id="contact-name"
                type="text"
                className="input"
                value={name}
                onChange={e => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {errors.name && (
                <p id="contact-name-error" role="alert" className="text-red-700 text-xs mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[--primary] mb-1">
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                className="input"
                value={email}
                onChange={e => setEmail(e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
              />
              {errors.email && (
                <p id="contact-email-error" role="alert" className="text-red-700 text-xs mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold text-[--primary] mb-1">
                Subject (Optional)
              </label>
              <input
                id="contact-subject"
                type="text"
                className="input"
                value={subject}
                onChange={e => setSubject(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[--primary] mb-1">
                Message *
              </label>
              <textarea
                id="contact-message"
                className="input min-h-[100px]"
                value={message}
                onChange={e => setMessage(e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="text-red-700 text-xs mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={e => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[--primary] cursor-pointer flex-shrink-0"
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                />
                <span className="text-xs text-[--on-surf-v] leading-relaxed">
                  I agree to {COMPANY_INFO.platformName} processing my message to respond to this
                  enquiry, as described in the{' '}
                  <Link to="/privacy-policy" className="text-[--primary] font-semibold underline">
                    Privacy Policy
                  </Link>
                  . *
                </span>
              </label>
              {errors.consent && (
                <p id="contact-consent-error" role="alert" className="text-red-700 text-xs mt-1">
                  {errors.consent}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-full gap-1.5">
              <Send size={14} aria-hidden="true" /> Send Message
            </button>
          </form>
        )}
      </section>
    </LegalPageLayout>
  )
}
