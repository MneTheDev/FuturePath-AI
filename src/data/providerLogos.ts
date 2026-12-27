import { LEARNING_INSTITUTIONS } from './learningInstitutions'

export interface ProviderLogo {
  logoUrl: string
  altText: string
  source: string
  isLocalAsset: boolean
}

// Verified local brand SVG assets in public/logos/ mapped by normalized institution key.
// Only institutions with an exact matching verified local SVG in public/logos/ are listed here.
// Providers without a verified local asset use neutral initials or FALLBACK_LOGO.
const LOCAL_LOGO_BY_KEY: Record<string, { path: string; label: string }> = {
  'cisco networking academy': { path: '/logos/cisco.svg', label: 'Cisco Networking Academy' },
  'google cloud skills boost': { path: '/logos/googlecloud.svg', label: 'Google Cloud Skills Boost' },
  'freecodecamp': { path: '/logos/freecodecamp.svg', label: 'freeCodeCamp' },
  'the odin project': { path: '/logos/theodinproject.svg', label: 'The Odin Project' },
  'coursera': { path: '/logos/coursera.svg', label: 'Coursera' },
  'coursera business': { path: '/logos/coursera.svg', label: 'Coursera Business' },
  'coursera arts & humanities': { path: '/logos/coursera.svg', label: 'Coursera Arts & Humanities' },
  'coursera health': { path: '/logos/coursera.svg', label: 'Coursera Health' },
  'coursera education': { path: '/logos/coursera.svg', label: 'Coursera Education' },
  'coursera environment': { path: '/logos/coursera.svg', label: 'Coursera Environment' },
  'coursera engineering': { path: '/logos/coursera.svg', label: 'Coursera Engineering' },
  'coursera finance': { path: '/logos/coursera.svg', label: 'Coursera Finance' },
  'coursera law': { path: '/logos/coursera.svg', label: 'Coursera Law' },
  'coursera science': { path: '/logos/coursera.svg', label: 'Coursera Science' },
  'coursera languages': { path: '/logos/coursera.svg', label: 'Coursera Languages' },
  'coursera psychology': { path: '/logos/coursera.svg', label: 'Coursera Psychology' },
  'edx': { path: '/logos/edx.svg', label: 'edX' },
  'edx business': { path: '/logos/edx.svg', label: 'edX Business' },
  'edx health': { path: '/logos/edx.svg', label: 'edX Health' },
  'edx education': { path: '/logos/edx.svg', label: 'edX Education' },
  'edx environment': { path: '/logos/edx.svg', label: 'edX Environment' },
  'edx engineering': { path: '/logos/edx.svg', label: 'edX Engineering' },
  'edx finance': { path: '/logos/edx.svg', label: 'edX Finance' },
  'edx law': { path: '/logos/edx.svg', label: 'edX Law' },
  'edx science': { path: '/logos/edx.svg', label: 'edX Science' },
  'edx psychology': { path: '/logos/edx.svg', label: 'edX Psychology' },
  'nvidia deep learning institute': { path: '/logos/nvidia.svg', label: 'NVIDIA Deep Learning Institute' },
  'anthropic claude academy': { path: '/logos/anthropic.svg', label: 'Anthropic Claude Academy' },
  'hubspot academy': { path: '/logos/hubspot.svg', label: 'HubSpot Academy' },
  'google skillshop': { path: '/logos/google.svg', label: 'Google Skillshop' },
  'google news initiative training': { path: '/logos/google.svg', label: 'Google News Initiative Training' },
  'hp life': { path: '/logos/hp.svg', label: 'HP LIFE' },
  'futurelearn': { path: '/logos/futurelearn.svg', label: 'FutureLearn' },
  'futurelearn creative arts': { path: '/logos/futurelearn.svg', label: 'FutureLearn Creative Arts' },
  'futurelearn agriculture': { path: '/logos/futurelearn.svg', label: 'FutureLearn Agriculture' },
  'futurelearn teaching': { path: '/logos/futurelearn.svg', label: 'FutureLearn Teaching' },
  'futurelearn environment': { path: '/logos/futurelearn.svg', label: 'FutureLearn Environment' },
  'futurelearn engineering': { path: '/logos/futurelearn.svg', label: 'FutureLearn Engineering' },
  'futurelearn law': { path: '/logos/futurelearn.svg', label: 'FutureLearn Law' },
  'futurelearn science': { path: '/logos/futurelearn.svg', label: 'FutureLearn Science' },
  'futurelearn languages': { path: '/logos/futurelearn.svg', label: 'FutureLearn Languages' },
  'futurelearn psychology': { path: '/logos/futurelearn.svg', label: 'FutureLearn Psychology' },
  'futurelearn health': { path: '/logos/futurelearn.svg', label: 'FutureLearn Health' },
  'skillshare': { path: '/logos/skillshare.svg', label: 'Skillshare' },
  'blender': { path: '/logos/blender.svg', label: 'Blender' },
  'pixar in a box / khan academy': { path: '/logos/khanacademy.svg', label: 'Pixar in a Box / Khan Academy' },
  'khan academy health & medicine': { path: '/logos/khanacademy.svg', label: 'Khan Academy Health & Medicine' },
  'khan academy': { path: '/logos/khanacademy.svg', label: 'Khan Academy' },
  'khan academy science': { path: '/logos/khanacademy.svg', label: 'Khan Academy Science' },
  'khan academy economics & finance': { path: '/logos/khanacademy.svg', label: 'Khan Academy Economics & Finance' },
  'adobe learn': { path: '/logos/adobe.svg', label: 'Adobe Learn' },
  'aws skill builder': { path: '/logos/amazon-web-services-aws.svg', label: 'AWS Skill Builder' },
  'autodesk learning': { path: '/logos/autodesk.svg', label: 'Autodesk Learning' },
  'autodesk construction learning': { path: '/logos/autodesk.svg', label: 'Autodesk Construction Learning' },
  'siemens learning': { path: '/logos/siemens.svg', label: 'Siemens Learning' },
  'dassault systèmes': { path: '/logos/dassaultsystemes.svg', label: 'Dassault Systèmes' },
  'nasa learning resources': { path: '/logos/nasa.svg', label: 'NASA Learning Resources' },
  'duolingo': { path: '/logos/duolingo.svg', label: 'Duolingo' },
  'ibm skillsbuild': { path: '/logos/ibm.svg', label: 'IBM SkillsBuild' },
  'microsoft learn': { path: '/logos/microsoft.svg', label: 'Microsoft Learn' },
  'oracle university': { path: '/logos/oracle.svg', label: 'Oracle University' },
}

export const PROVIDER_LOGOS: Record<string, ProviderLogo> = Object.fromEntries(
  Object.entries(LOCAL_LOGO_BY_KEY).map(([key, info]) => [
    key,
    {
      logoUrl: info.path,
      altText: `${info.label} logo`,
      source: 'Local SVG asset in public/logos',
      isLocalAsset: true,
    },
  ])
)

// Confirmed local SVG fallback asset for providers without a verified logo
export const FALLBACK_LOGO = '/logos/fallback-provider.svg'

export function getProviderLogo(institutionKey: string): ProviderLogo | undefined {
  const normalizedKey = institutionKey.toLowerCase().trim()
  return PROVIDER_LOGOS[normalizedKey]
}

export function getProviderLogoOrFallback(institutionKey: string): ProviderLogo {
  const logo = getProviderLogo(institutionKey)
  if (logo) return logo

  return {
    logoUrl: FALLBACK_LOGO,
    altText: `${institutionKey} placeholder icon`,
    source: 'Neutral local fallback icon',
    isLocalAsset: true,
  }
}

export function getLogoCoverageStats() {
  const totalInstitutions = LEARNING_INSTITUTIONS.length
  const withLocalLogo = LEARNING_INSTITUTIONS.filter(
    inst => Boolean(getProviderLogo(inst.name))
  )
  const withoutLocalLogo = LEARNING_INSTITUTIONS.filter(
    inst => !getProviderLogo(inst.name)
  )
  return {
    totalMappings: Object.keys(PROVIDER_LOGOS).length,
    totalUniqueInstitutions: totalInstitutions,
    verifiedLocalLogosCount: withLocalLogo.length,
    fallbackOnlyCount: withoutLocalLogo.length,
    unresolvedProviders: withoutLocalLogo.map(i => i.name),
  }
}
