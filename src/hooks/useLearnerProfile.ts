import { useState, useEffect, useCallback, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from './useAuthStore'
import { mockAuth } from '@/lib/mockAuth'
import type { CVData, User } from '@/types'

export interface LearnerProfile extends User {
  cvData?: Partial<CVData>
}

export interface UseLearnerProfileReturn {
  profile: LearnerProfile | null
  loading: boolean
  saving: boolean
  error: string | null
  clearError: () => void
  refetch: () => Promise<LearnerProfile | null>
  updateProfile: (updates: Partial<LearnerProfile>) => Promise<boolean>
  updateCVData: (cvData: Partial<CVData>) => Promise<boolean>
}

export function useLearnerProfile(): UseLearnerProfileReturn {
  const { user, setUser, useMockAuth } = useAuthStore()
  const [profile, setProfile] = useState<LearnerProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const requestCounterRef = useRef(0)
  const inFlightPromiseRef = useRef<Promise<LearnerProfile | null> | null>(null)

  const fetchProfile = useCallback(async (): Promise<LearnerProfile | null> => {
    if (!user) {
      setProfile(null)
      setLoading(false)
      setError(null)
      return null
    }

    if (inFlightPromiseRef.current) {
      return inFlightPromiseRef.current
    }

    const requestId = ++requestCounterRef.current
    setLoading(true)
    setError(null)

    const task = (async (): Promise<LearnerProfile | null> => {
      try {
        let profileData: User = user
        let cvData: Partial<CVData> | undefined

        if (!useMockAuth) {
          const { data: profileResult, error: profileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single()

          if (profileError) {
            throw new Error('Unable to load your profile right now. Please check your connection and try again.')
          }
          if (profileResult) {
            profileData = profileResult as User
          }

          const { data: cvResult, error: cvError } = await supabase
            .from('cv_data')
            .select('data')
            .eq('user_id', user.id)
            .single()

          if (cvError && cvError.code !== 'PGRST116') {
            throw new Error('Unable to load your saved CV right now. Please try again.')
          }
          if (cvResult?.data) {
            cvData = cvResult.data as Partial<CVData>
          }
        } else {
          const session = mockAuth.getSession()
          if (session?.user) {
            profileData = session.user as User
          }
          const mockCV = localStorage.getItem(`mock_cv_${user.id}`)
          if (mockCV) {
            try {
              cvData = JSON.parse(mockCV) as Partial<CVData>
            } catch {
              cvData = undefined
            }
          }
        }

        const merged: LearnerProfile = { ...profileData, cvData }
        if (requestId === requestCounterRef.current) {
          setProfile(merged)
        }
        return merged
      } catch (err: any) {
        if (requestId === requestCounterRef.current) {
          const friendlyMessage =
            err instanceof Error && err.message.startsWith('Unable to load')
              ? err.message
              : 'Unable to load your profile right now. Please check your connection and try again.'
          setError(friendlyMessage)
          setProfile(prev => prev ?? { ...user, cvData: undefined })
        }
        return null
      } finally {
        if (requestId === requestCounterRef.current) {
          setLoading(false)
        }
        inFlightPromiseRef.current = null
      }
    })()

    inFlightPromiseRef.current = task
    return task
  }, [user?.id, useMockAuth])

  useEffect(() => {
    fetchProfile()
  }, [fetchProfile])

  const clearError = useCallback(() => setError(null), [])

  const refetch = useCallback(async (): Promise<LearnerProfile | null> => {
    return fetchProfile()
  }, [fetchProfile])

  const updateProfile = useCallback(
    async (updates: Partial<LearnerProfile>): Promise<boolean> => {
      if (!user) return false

      setSaving(true)
      setError(null)
      const { cvData: _, ...profileUpdates } = updates

      try {
        if (!useMockAuth) {
          const { error: updateError } = await supabase
            .from('profiles')
            .update(profileUpdates)
            .eq('id', user.id)

          if (updateError) {
            throw new Error('Could not save your profile changes. Please try again.')
          }
        } else {
          const session = mockAuth.getSession()
          if (session) {
            session.user = { ...session.user, ...profileUpdates } as any
            mockAuth.setSession(session)
          }
          const users = mockAuth.getUsers()
          const idx = users.findIndex(u => u.id === user.id)
          if (idx !== -1) {
            users[idx] = { ...users[idx], ...profileUpdates } as any
            mockAuth.saveUsers(users)
          }
        }

        setProfile(prev => (prev ? { ...prev, ...profileUpdates } : null))
        setUser({ ...user, ...profileUpdates })
        return true
      } catch {
        setError('Could not save your profile changes. Please check your connection and try again.')
        return false
      } finally {
        setSaving(false)
      }
    },
    [user, useMockAuth, setUser]
  )

  const updateCVData = useCallback(
    async (cvData: Partial<CVData>): Promise<boolean> => {
      if (!user) return false

      setSaving(true)
      setError(null)

      try {
        if (!useMockAuth) {
          const { error: upsertError } = await supabase
            .from('cv_data')
            .upsert(
              {
                user_id: user.id,
                data: cvData,
                updated_at: new Date().toISOString(),
              },
              { onConflict: 'user_id' }
            )

          if (upsertError) {
            throw new Error('Could not save your CV. Please try again.')
          }
        } else {
          localStorage.setItem(`mock_cv_${user.id}`, JSON.stringify(cvData))
        }

        setProfile(prev => (prev ? { ...prev, cvData } : null))
        return true
      } catch {
        setError('Could not save your CV. Please check your connection and try again.')
        return false
      } finally {
        setSaving(false)
      }
    },
    [user, useMockAuth]
  )

  return {
    profile,
    loading,
    saving,
    error,
    clearError,
    refetch,
    updateProfile,
    updateCVData,
  }
}
