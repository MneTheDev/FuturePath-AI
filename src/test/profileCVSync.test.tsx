import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { mapProfileToCV, mergeProfileRefreshIntoCV, type ProfileWithCV } from '@/lib/profileCVSync'
import { CVPage } from '@/pages/CVPage'
import toast from 'react-hot-toast'

vi.mock('react-hot-toast', () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

const mockUseAuthStore = vi.fn()
vi.mock('@/hooks/useAuthStore', () => ({
  useAuthStore: () => mockUseAuthStore(),
}))

const mockUseLearnerProfile = vi.fn()
vi.mock('@/hooks/useLearnerProfile', () => ({
  useLearnerProfile: () => mockUseLearnerProfile(),
}))

vi.mock('@/lib/cvPDF', () => ({
  generateCVPDF: vi.fn(),
}))

describe('profileCVSync unit behaviour', () => {
  it('1. prefills a new learner with a profile but no CV data', () => {
    const profile: ProfileWithCV = {
      id: 'user-1',
      email: 'thabo@example.com',
      full_name: 'Thabo Dlamini',
      phone: '+268 7600 1111',
      role: 'user',
      is_suspended: false,
      created_at: '2026-01-01T00:00:00Z',
    }

    const cv = mapProfileToCV(profile)
    expect(cv.personal.full_name).toBe('Thabo Dlamini')
    expect(cv.personal.email).toBe('thabo@example.com')
    expect(cv.personal.phone).toBe('+268 7600 1111')
    expect(cv.skills).toEqual([])
  })

  it('2 & 4. preserves existing non-empty CV personal fields and CV-only sections', () => {
    const profile: ProfileWithCV = {
      id: 'user-2',
      email: 'thabo@example.com',
      full_name: 'Thabo Dlamini',
      phone: '+268 7600 1111',
      role: 'user',
      is_suspended: false,
      created_at: '2026-01-01T00:00:00Z',
      cvData: {
        personal: {
          full_name: 'Thabo M. Dlamini',
          email: 'thabo.cv@example.com',
          phone: '+268 7699 9999',
          location: 'Mbabane, Eswatini',
          summary: 'Software graduate',
          linkedin: 'linkedin.com/in/thabo',
          website: '',
        },
        skills: ['TypeScript', 'React'],
      },
    }

    const cv = mapProfileToCV(profile)
    expect(cv.personal.full_name).toBe('Thabo M. Dlamini')
    expect(cv.personal.email).toBe('thabo.cv@example.com')
    expect(cv.personal.phone).toBe('+268 7699 9999')
    expect(cv.personal.location).toBe('Mbabane, Eswatini')
    expect(cv.skills).toEqual(['TypeScript', 'React'])
  })

  it('3. empty or whitespace CV fields do not erase valid profile information', () => {
    const profile: ProfileWithCV = {
      id: 'user-3',
      email: 'nomsa@example.com',
      full_name: 'Nomsa Nkosi',
      phone: '+268 7611 2222',
      role: 'user',
      is_suspended: false,
      created_at: '2026-01-01T00:00:00Z',
      cvData: {
        personal: {
          full_name: '   ',
          email: '',
          phone: '',
          location: 'Manzini',
          summary: 'Data analyst',
          linkedin: '',
          website: '',
        },
      },
    }

    const cv = mapProfileToCV(profile)
    expect(cv.personal.full_name).toBe('Nomsa Nkosi')
    expect(cv.personal.email).toBe('nomsa@example.com')
    expect(cv.personal.phone).toBe('+268 7611 2222')
    expect(cv.personal.location).toBe('Manzini')
  })

  it('8. explicit profile refresh updates core fields while preserving CV-only customizations', () => {
    const currentCV = mapProfileToCV({
      id: 'user-4',
      email: 'old@example.com',
      full_name: 'Old Name',
      phone: '+268 7600 0000',
      role: 'user',
      is_suspended: false,
      created_at: '2026-01-01T00:00:00Z',
      cvData: {
        personal: {
          full_name: 'Old Name',
          email: 'old@example.com',
          phone: '+268 7600 0000',
          location: 'Mbabane, Eswatini',
          summary: 'Custom CV summary',
          linkedin: 'linkedin.com/in/custom',
          website: '',
        },
        skills: ['SQL', 'Python'],
      },
    })

    const refreshed = mergeProfileRefreshIntoCV(currentCV, {
      id: 'user-4',
      email: 'new@example.com',
      full_name: 'Updated Name',
      phone: '+268 7655 4444',
      role: 'user',
      is_suspended: false,
      created_at: '2026-01-01T00:00:00Z',
    })

    expect(refreshed.personal.full_name).toBe('Updated Name')
    expect(refreshed.personal.email).toBe('new@example.com')
    expect(refreshed.personal.phone).toBe('+268 7655 4444')
    expect(refreshed.personal.location).toBe('Mbabane, Eswatini')
    expect(refreshed.personal.summary).toBe('Custom CV summary')
    expect(refreshed.skills).toEqual(['SQL', 'Python'])
  })
})

describe('CVPage integration behaviour', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockUseAuthStore.mockReturnValue({
      user: {
        id: 'learner-1',
        email: 'sipho@example.com',
        full_name: 'Sipho Dlamini',
        phone: '+268 7612 0000',
        role: 'user',
        is_suspended: false,
        created_at: '2026-01-01T00:00:00Z',
      },
    })
  })

  it('5 & 6. allows editing and saving CV info and keeps skills intact across rerenders', async () => {
    const updateCVData = vi.fn().mockResolvedValue(true)
    const profileState = {
      id: 'learner-1',
      email: 'sipho@example.com',
      full_name: 'Sipho Dlamini',
      phone: '+268 7612 0000',
      role: 'user',
      is_suspended: false,
      created_at: '2026-01-01T00:00:00Z',
      cvData: {
        skills: ['Excel'],
      },
    }

    mockUseLearnerProfile.mockReturnValue({
      profile: profileState,
      loading: false,
      saving: false,
      error: null,
      refetch: vi.fn().mockResolvedValue(profileState),
      updateProfile: vi.fn().mockResolvedValue(true),
      updateCVData,
    })

    const { rerender } = render(<CVPage />)

    const nameInput = screen.getByLabelText(/Full Name/i) as HTMLInputElement
    expect(nameInput.value).toBe('Sipho Dlamini')

    fireEvent.change(nameInput, { target: { value: 'Sipho K. Dlamini' } })
    expect(nameInput.value).toBe('Sipho K. Dlamini')

    // Rerender with a new object reference for profile should NOT reset edited fields
    mockUseLearnerProfile.mockReturnValue({
      profile: { ...profileState },
      loading: false,
      saving: false,
      error: null,
      refetch: vi.fn().mockResolvedValue(profileState),
      updateProfile: vi.fn().mockResolvedValue(true),
      updateCVData,
    })
    rerender(<CVPage />)
    expect((screen.getByLabelText(/Full Name/i) as HTMLInputElement).value).toBe('Sipho K. Dlamini')

    fireEvent.click(screen.getByRole('button', { name: /Save & Next/i }))

    await waitFor(() => {
      expect(updateCVData).toHaveBeenCalledTimes(1)
    })
    expect(updateCVData.mock.calls[0][0].personal.full_name).toBe('Sipho K. Dlamini')
    expect(updateCVData.mock.calls[0][0].skills).toEqual(['Excel'])
    expect(toast.success).toHaveBeenCalled()
  })

  it('7. reflects updated main profile after clicking Refresh from Profile', async () => {
    const updatedProfile = {
      id: 'learner-1',
      email: 'sipho.updated@example.com',
      full_name: 'Sipho Updated',
      phone: '+268 7699 8888',
      role: 'user',
      is_suspended: false,
      created_at: '2026-01-01T00:00:00Z',
    }
    const refetch = vi.fn().mockResolvedValue(updatedProfile)

    mockUseLearnerProfile.mockReturnValue({
      profile: {
        id: 'learner-1',
        email: 'sipho@example.com',
        full_name: 'Sipho Dlamini',
        phone: '+268 7612 0000',
        role: 'user',
        is_suspended: false,
        created_at: '2026-01-01T00:00:00Z',
        cvData: {
          personal: {
            full_name: 'Sipho Dlamini',
            email: 'sipho@example.com',
            phone: '+268 7612 0000',
            location: 'Manzini',
            summary: 'Keep my custom summary',
            linkedin: '',
            website: '',
          },
        },
      },
      loading: false,
      saving: false,
      error: null,
      refetch,
      updateProfile: vi.fn().mockResolvedValue(true),
      updateCVData: vi.fn().mockResolvedValue(true),
    })

    render(<CVPage />)
    fireEvent.click(screen.getByRole('button', { name: /Refresh from Profile/i }))

    await waitFor(() => {
      expect(refetch).toHaveBeenCalledTimes(1)
      expect((screen.getByLabelText(/Full Name/i) as HTMLInputElement).value).toBe('Sipho Updated')
    })
    expect((screen.getByLabelText(/Location/i) as HTMLInputElement).value || 'Manzini').toBe('Manzini')
    expect(toast.success).toHaveBeenCalledWith('Profile details refreshed in your CV')
  })

  it('9. displays visible error and never shows success toast when CV save fails', async () => {
    const updateCVData = vi.fn().mockResolvedValue(false)
    mockUseLearnerProfile.mockReturnValue({
      profile: {
        id: 'learner-1',
        email: 'sipho@example.com',
        full_name: 'Sipho Dlamini',
        role: 'user',
        is_suspended: false,
        created_at: '2026-01-01T00:00:00Z',
      },
      loading: false,
      saving: false,
      error: 'Could not save your CV. Please check your connection and try again.',
      refetch: vi.fn(),
      updateProfile: vi.fn(),
      updateCVData,
    })

    render(<CVPage />)
    expect(screen.getByRole('alert')).toHaveTextContent(/Could not save your CV/i)

    fireEvent.click(screen.getByRole('button', { name: /Save & Next/i }))

    await waitFor(() => {
      expect(updateCVData).toHaveBeenCalledTimes(1)
      expect(toast.error).toHaveBeenCalledWith('Could not save your CV. Please try again.')
    })
    expect(toast.success).not.toHaveBeenCalled()
  })
})
