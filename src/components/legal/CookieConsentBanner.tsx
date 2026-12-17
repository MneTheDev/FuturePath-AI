import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Cookie, Settings2, ShieldCheck, X } from 'lucide-react'
import { useCookieConsent } from '@/hooks/useCookieConsent'

export function CookieConsentBanner() {
  const {
    hasConsented,
    preferences,
    modalOpen,
    bannerDismissedWithoutConsent,
    acceptAll,
    rejectNonEssential,
    savePreferences,
    withdrawConsent,
    openModal,
    closeModal,
    dismissBannerWithoutConsent,
  } = useCookieConsent()

  const [draftAnalytics, setDraftAnalytics] = useState(preferences.analytics)
  const [draftFunctional, setDraftFunctional] = useState(preferences.functional)
  const [draftMarketing, setDraftMarketing] = useState(preferences.marketing)

  useEffect(() => {
    if (modalOpen) {
      setDraftAnalytics(preferences.analytics)
      setDraftFunctional(preferences.functional)
      setDraftMarketing(preferences.marketing)
    }
  }, [modalOpen, preferences])

  useEffect(() => {
    if (!modalOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [modalOpen, closeModal])

  const showBanner = !hasConsented && !bannerDismissedWithoutConsent && !modalOpen

  return (
    <>
      {showBanner && (
        <section
          role="dialog"
          aria-label="Cookie and storage preferences"
          aria-live="polite"
          className="fixed bottom-16 sm:bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[456px] bg-white border border-[--outline-v] rounded-2xl shadow-xl p-4 z-[60] animate-fade-in"
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[--surf-cont] text-[--primary] flex items-center justify-center flex-shrink-0">
                <Cookie size={16} aria-hidden="true" />
              </div>
              <h2 className="text-sm font-bold text-[--primary]">Your Privacy &amp; Cookie Choices</h2>
            </div>
            <button
              type="button"
              onClick={dismissBannerWithoutConsent}
              aria-label="Dismiss banner without consenting"
              title="Close without consenting (non-essential options remain off)"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[--on-surf-v] hover:bg-[--surf-low] border-none bg-transparent cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>

          <p className="text-xs text-[--on-surf-v] leading-relaxed mb-3">
            FuturePath AI uses strictly necessary browser storage for authentication and security.
            Optional analytics or functional preferences are disabled unless you choose to enable them.
            Read our{' '}
            <Link to="/cookie-policy" className="text-[--primary] font-semibold underline">
              Cookie Policy
            </Link>{' '}
            and{' '}
            <Link to="/privacy-policy" className="text-[--primary] font-semibold underline">
              Privacy Policy
            </Link>
            .
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
            <button
              type="button"
              onClick={acceptAll}
              className="btn btn-primary btn-sm w-full"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={rejectNonEssential}
              className="btn btn-outline btn-sm w-full"
            >
              Reject Non-Essential
            </button>
          </div>

          <button
            type="button"
            onClick={openModal}
            className="w-full py-1.5 text-xs font-semibold text-[--primary] bg-[--surf-low] hover:bg-[--surf-cont] rounded-lg border-none cursor-pointer font-sans inline-flex items-center justify-center gap-1.5"
          >
            <Settings2 size={13} aria-hidden="true" /> Manage Preferences
          </button>
        </section>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[70] flex items-end sm:items-center justify-center p-3"
          role="presentation"
          onClick={e => {
            if (e.target === e.currentTarget) closeModal()
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
            className="bg-white rounded-2xl border border-[--outline-v] w-full max-w-[456px] max-h-[85vh] overflow-y-auto p-5 shadow-2xl animate-fade-in"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[--secondary]" aria-hidden="true" />
                <h2 id="cookie-modal-title" className="text-base font-bold text-[--primary]">
                  Cookie &amp; Storage Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close preference settings"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[--on-surf-v] hover:bg-[--surf-low] border-none bg-transparent cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-[--on-surf-v] leading-relaxed mb-4">
              Choose which optional storage or cookie categories you allow. Strictly necessary storage
              cannot be disabled because it is required for sign-in sessions and security.
            </p>

            <div className="space-y-3 mb-5">
              {/* Essential */}
              <div className="p-3 rounded-xl bg-[--surf-low] border border-[--outline-v]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-bold text-[--primary]">Strictly Necessary</span>
                  <span className="tag tag-green text-[10px]">Always Active</span>
                </div>
                <p className="text-xs text-[--on-surf-v] leading-relaxed">
                  Required for Supabase authentication sessions, security, and remembering your cookie
                  consent choices.
                </p>
              </div>

              {/* Functional */}
              <label className="block p-3 rounded-xl bg-white border border-[--outline-v] cursor-pointer">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-bold text-[--primary]">Functional Preferences</span>
                  <input
                    type="checkbox"
                    checked={draftFunctional}
                    onChange={e => setDraftFunctional(e.target.checked)}
                    className="w-4 h-4 accent-[--primary] cursor-pointer"
                  />
                </div>
                <p className="text-xs text-[--on-surf-v] leading-relaxed">
                  Remembers optional interface preferences such as recently viewed departments or display
                  settings.
                </p>
              </label>

              {/* Analytics */}
              <label className="block p-3 rounded-xl bg-white border border-[--outline-v] cursor-pointer">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-bold text-[--primary]">Analytics</span>
                  <input
                    type="checkbox"
                    checked={draftAnalytics}
                    onChange={e => setDraftAnalytics(e.target.checked)}
                    className="w-4 h-4 accent-[--primary] cursor-pointer"
                  />
                </div>
                <p className="text-xs text-[--on-surf-v] leading-relaxed">
                  FuturePath AI does not currently run third-party analytics scripts. If privacy-friendly
                  analytics are introduced later, they will only activate with your consent here.
                </p>
              </label>

              {/* Marketing */}
              <label className="block p-3 rounded-xl bg-white border border-[--outline-v] cursor-pointer">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-bold text-[--primary]">Marketing</span>
                  <input
                    type="checkbox"
                    checked={draftMarketing}
                    onChange={e => setDraftMarketing(e.target.checked)}
                    className="w-4 h-4 accent-[--primary] cursor-pointer"
                  />
                </div>
                <p className="text-xs text-[--on-surf-v] leading-relaxed">
                  FuturePath AI does not use advertising or marketing tracking cookies. Kept off by default.
                </p>
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() =>
                  savePreferences({
                    analytics: draftAnalytics,
                    functional: draftFunctional,
                    marketing: draftMarketing,
                  })
                }
                className="btn btn-primary btn-full btn-sm"
              >
                Save Preferences
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="btn btn-outline btn-sm w-full"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={rejectNonEssential}
                  className="btn btn-outline btn-sm w-full"
                >
                  Reject Non-Essential
                </button>
              </div>
              {hasConsented && (
                <button
                  type="button"
                  onClick={withdrawConsent}
                  className="text-xs font-semibold text-red-700 hover:underline bg-transparent border-none py-1.5 cursor-pointer font-sans"
                >
                  Withdraw Consent &amp; Clear Preference
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
