import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from './useAuthStore'
import { mockAuth } from '@/lib/mockAuth'
import type { User } from '@/types'

export interface LearnerProfile extends User {
  cvData?: Record<string, any>
}

export interface UseLearnerProfileReturn {
  profile: LearnerProfile | null
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
  updateProfile: (updates: Partial<LearnerProfile>) => Promise<boolean>
  updateCVData: (cvData: Record<string, any>) => Promise<boolean>
}

export function useLearnerProfile(): UseLearnerProfileReturn {
  const { user, setUser, useMockAuth } = useAuthStore()
  const [profile, setProfile] = useState<LearnerProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProfile = useCallback(async () => {
    if (!user) {
      setProfile(null)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      let profileData: User | null = user
      let cvData: Record<string, any> | undefined

      if (!useMockAuth) {
        // Fetch fresh profile from Supabase
        const { data: profileResult, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()

        if (profileError) throw profileError
        if (profileResult) profileData = profileResult as User

        // Fetch CV data
        const { data: cvResult, error: cvError } = await supabase
          .from('cv_data')
          .select('data')
          .eq('user_id', user.id)
          .single()

        if (cvError && cvError.code !== 'PGRST116') throw cvError
        if (cvResult?.data) cvData = cvResult.data as Record<string, any>
      } else {
        // Mock mode: get user from mock auth
        const session = mockAuth.getSession()
        if (session?.user) {
          profileData = session.user as User
        }
        // CV data in mock mode would be in localStorage
        const mockCV = localStorage.getItem(`mock_cv_${user.id}`)
        if (mockCV) {
          try {
            cvData = JSON.parse(mockCV)
          } catch {
            cvData = undefined
          }
        }
      }

      if (profileData) {
        setProfile({ ...profileData, cvData })
      }
    } catch (err: any) {
      console.error('Failed to fetch learner profile:', err)
      setError(err.message || 'Failed to load profile')
      setProfile({ ...user, cvData: undefined })
    } finally {
      setLoading(false)
    }
  }, [user, useMockAuth])

  useEffect(() => {
    fetchProfile()
  }, [fetchProfile])

  const refetch = useCallback(async () => {
    await fetchProfile()
  }, [fetchProfile])

  const updateProfile = useCallback(async (updates: Partial<LearnerProfile>): Promise<boolean> => {
    if (!user) return false

    try {
      if (!useMockAuth) {
        const { error } = await supabase
          .from('profiles')
          .update(updates)
          .eq('id', user.id)

        if (error) throw error
      } else {
        // Update mock user
        const session = mockAuth.getSession()
        if (session) {
          const updatedUser = { ...session.user, ...updates }
          session.user = updatedUser as any
          mockAuth.setSession(session)
        }
        const users = mockAuth.getUsers()
        const idx = users.findIndex(u => u.id === user.id)
        if (idx !== -1) {
          users[idx] = { ...users[idx], ...updates } as any
          mockAuth.saveUsers(users)
        }
      }

      // Update local state
      setProfile((prev: LearnerProfile | null) => prev ? { ...prev, ...updates } : null)
      const { cvData: _, ...userUpdates } = updates
      const updatedUser: User | null = user ? { ...user, ...userUpdates } : null
      setUser(updatedUser)
      return true
    } catch (err: any) {
      console.error('Failed to update profile:', err)
      setError(err.message || 'Failed to update profile')
      return false
    }
  }, [user, useMockAuth, setUser])

  const updateCVData = useCallback(async (cvData: Record<string, any>): Promise<boolean> => {
    if (!user) return false

    try {
      if (!useMockAuth) {
        const { error } = await supabase
          .from('cv_data')
          .upsert({
            user_id: user.id,
            data: cvData,
            updated_at: new Date().toISOString(),
          })
          .eq('user_id', user.id)

        if (error) throw error
      } else {
        localStorage.setItem(`mock_cv_${user.id}`, JSON.stringify(cvData))
      }

      setProfile(prev => prev ? { ...prev, cvData } : null)
      return true
    } catch (err: any) {
      console.error('Failed to update CV data:', err)
      setError(err.message || 'Failed to update CV')
      return false
    }
  }, [user, useMockAuth])

  return {
    profile,
    loading,
    error,
    refetch,
    updateProfile,
    updateCVData,
  }
}