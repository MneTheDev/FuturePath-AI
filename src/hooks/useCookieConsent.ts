import { create } from 'zustand'

export interface CookiePreferences {
  essential: true
  analytics: boolean
  functional: boolean
  marketing: boolean
}

interface StoredConsent {
  preferences: CookiePreferences
  updatedAt: string
}

const STORAGE_KEY = 'futurepath_cookie_consent_v1'

function loadStoredConsent(): StoredConsent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredConsent
    if (parsed && parsed.preferences && typeof parsed.preferences.analytics === 'boolean') {
      return {
        preferences: {
          essential: true,
          analytics: Boolean(parsed.preferences.analytics),
          functional: Boolean(parsed.preferences.functional),
          marketing: Boolean(parsed.preferences.marketing),
        },
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      }
    }
    return null
  } catch {
    return null
  }
}

function persistConsent(preferences: CookiePreferences): StoredConsent {
  const payload: StoredConsent = {
    preferences,
    updatedAt: new Date().toISOString(),
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage quota / privacy mode errors
  }
  return payload
}

interface CookieConsentState {
  hasConsented: boolean
  preferences: CookiePreferences
  updatedAt: string | null
  modalOpen: boolean
  bannerDismissedWithoutConsent: boolean
  acceptAll: () => void
  rejectNonEssential: () => void
  savePreferences: (partial: Omit<CookiePreferences, 'essential'>) => void
  withdrawConsent: () => void
  openModal: () => void
  closeModal: () => void
  dismissBannerWithoutConsent: () => void
}

const initialStored = loadStoredConsent()

export const useCookieConsent = create<CookieConsentState>(set => ({
  hasConsented: Boolean(initialStored),
  preferences: initialStored?.preferences ?? {
    essential: true,
    analytics: false,
    functional: false,
    marketing: false,
  },
  updatedAt: initialStored?.updatedAt ?? null,
  modalOpen: false,
  bannerDismissedWithoutConsent: false,

  acceptAll: () => {
    const next: CookiePreferences = {
      essential: true,
      analytics: true,
      functional: true,
      marketing: false, // Platform does not currently run marketing cookies
    }
    const saved = persistConsent(next)
    set({
      hasConsented: true,
      preferences: saved.preferences,
      updatedAt: saved.updatedAt,
      modalOpen: false,
      bannerDismissedWithoutConsent: false,
    })
  },

  rejectNonEssential: () => {
    const next: CookiePreferences = {
      essential: true,
      analytics: false,
      functional: false,
      marketing: false,
    }
    const saved = persistConsent(next)
    set({
      hasConsented: true,
      preferences: saved.preferences,
      updatedAt: saved.updatedAt,
      modalOpen: false,
      bannerDismissedWithoutConsent: false,
    })
  },

  savePreferences: partial => {
    const next: CookiePreferences = {
      essential: true,
      analytics: Boolean(partial.analytics),
      functional: Boolean(partial.functional),
      marketing: Boolean(partial.marketing),
    }
    const saved = persistConsent(next)
    set({
      hasConsented: true,
      preferences: saved.preferences,
      updatedAt: saved.updatedAt,
      modalOpen: false,
      bannerDismissedWithoutConsent: false,
    })
  },

  withdrawConsent: () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
    set({
      hasConsented: false,
      preferences: {
        essential: true,
        analytics: false,
        functional: false,
        marketing: false,
      },
      updatedAt: null,
      modalOpen: false,
      bannerDismissedWithoutConsent: false,
    })
  },

  openModal: () => set({ modalOpen: true }),
  closeModal: () => set({ modalOpen: false }),
  // Closing the banner without making a choice does NOT grant consent
  dismissBannerWithoutConsent: () => set({ bannerDismissedWithoutConsent: true }),
}))
