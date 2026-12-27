import fs from 'fs'
import path from 'path'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import {
  FALLBACK_LOGO,
  PROVIDER_LOGOS,
  getLogoCoverageStats,
  getProviderLogoOrFallback,
} from '@/data/providerLogos'
import { ProviderCard } from '@/components/learn/ProviderCard'
import type { LearningProvider } from '@/types/learning'

describe('Provider logo integrity and fallback', () => {
  it('all PROVIDER_LOGOS entries resolve to real local SVG files in public/logos', () => {
    const entries = Object.values(PROVIDER_LOGOS)
    expect(entries.length).toBeGreaterThan(0)

    for (const entry of entries) {
      expect(entry.isLocalAsset).toBe(true)
      expect(entry.logoUrl.startsWith('/logos/')).toBe(true)
      const diskPath = path.resolve(process.cwd(), 'public', entry.logoUrl.replace(/^\//, ''))
      expect(fs.existsSync(diskPath)).toBe(true)
      const content = fs.readFileSync(diskPath, 'utf8')
      expect(content).toContain('<svg')
    }
  })

  it('FALLBACK_LOGO is a valid local SVG asset in public/logos', () => {
    expect(FALLBACK_LOGO).toBe('/logos/fallback-provider.svg')
    const diskPath = path.resolve(process.cwd(), 'public', FALLBACK_LOGO.replace(/^\//, ''))
    expect(fs.existsSync(diskPath)).toBe(true)
    expect(fs.readFileSync(diskPath, 'utf8')).toContain('<svg')
  })

  it('reports accurate coverage stats across all 183 unique institutions', () => {
    const stats = getLogoCoverageStats()
    expect(stats.totalUniqueInstitutions).toBe(183)
    expect(stats.verifiedLocalLogosCount + stats.fallbackOnlyCount).toBe(183)
  })

  it('10. renders fallback cleanly on missing logo or image error without looping', () => {
    const providerWithoutLogo: LearningProvider = {
      id: 'test-unmapped',
      name: 'Wageningen University',
      departmentId: 'dept-4',
      department: 'Agriculture & Agribusiness',
      description: 'Agricultural research university.',
      officialWebsite: 'https://www.wur.nl/',
      learningUrl: 'https://www.wur.nl/',
      logo: null,
      subjects: ['Agronomy'],
      learningMode: 'Unverified',
      priceCategory: 'Unverified',
      certificateAvailability: 'Unverified',
      beginnerFriendly: 'Unverified',
      verified: false,
      externalProvider: true,
    }

    const { unmount } = render(<ProviderCard provider={providerWithoutLogo} />)
    expect(screen.getByText('WU')).toBeInTheDocument()
    unmount()

    const providerWithLogo: LearningProvider = {
      ...providerWithoutLogo,
      id: 'test-mapped',
      name: 'freeCodeCamp',
      logo: '/logos/freecodecamp.svg',
    }
    render(<ProviderCard provider={providerWithLogo} />)
    const img = screen.getByAltText('freeCodeCamp logo') as HTMLImageElement
    expect(img).toBeInTheDocument()

    // Simulate broken image load -> swaps once to FALLBACK_LOGO with no loop
    fireEvent.error(img)
    const fallbackImg = screen.getByAltText('freeCodeCamp fallback icon') as HTMLImageElement
    expect(fallbackImg.getAttribute('src')).toBe(FALLBACK_LOGO)
    expect(getProviderLogoOrFallback('Wageningen University').logoUrl).toBe(FALLBACK_LOGO)
  })
})
