import { LEARNING_INSTITUTIONS } from './learningInstitutions'

export interface ProviderBrandAsset {
  institutionKey: string
  providerName: string
  logoPath: string | null
  bannerPath: string | null
  altText: string
  source: string
  approvalStatus: 'approved' | 'pending'
}

// Local verified brand SVG files in public/logos/ mapped by normalized institution name.
// Providers sharing the same institution/brand family reuse the same verified local asset.
const LOCAL_LOGO_BY_INSTITUTION_KEY: Record<string, string> = {
  'cisco networking academy': '/logos/cisco.svg',
  'google cloud skills boost': '/logos/googlecloud.svg',
  'freecodecamp': '/logos/freecodecamp.svg',
  'the odin project': '/logos/theodinproject.svg',
  'coursera': '/logos/coursera.svg',
  'coursera business': '/logos/coursera.svg',
  'coursera arts & humanities': '/logos/coursera.svg',
  'coursera health': '/logos/coursera.svg',
  'coursera education': '/logos/coursera.svg',
  'coursera environment': '/logos/coursera.svg',
  'coursera engineering': '/logos/coursera.svg',
  'coursera finance': '/logos/coursera.svg',
  'coursera law': '/logos/coursera.svg',
  'coursera science': '/logos/coursera.svg',
  'coursera languages': '/logos/coursera.svg',
  'coursera psychology': '/logos/coursera.svg',
  'edx': '/logos/edx.svg',
  'edx business': '/logos/edx.svg',
  'edx health': '/logos/edx.svg',
  'edx education': '/logos/edx.svg',
  'edx environment': '/logos/edx.svg',
  'edx engineering': '/logos/edx.svg',
  'edx finance': '/logos/edx.svg',
  'edx law': '/logos/edx.svg',
  'edx science': '/logos/edx.svg',
  'edx psychology': '/logos/edx.svg',
  'nvidia deep learning institute': '/logos/nvidia.svg',
  'anthropic claude academy': '/logos/anthropic.svg',
  'hubspot academy': '/logos/hubspot.svg',
  'google skillshop': '/logos/google.svg',
  'google news initiative training': '/logos/google.svg',
  'hp life': '/logos/hp.svg',
  'futurelearn': '/logos/futurelearn.svg',
  'futurelearn creative arts': '/logos/futurelearn.svg',
  'futurelearn agriculture': '/logos/futurelearn.svg',
  'futurelearn teaching': '/logos/futurelearn.svg',
  'futurelearn environment': '/logos/futurelearn.svg',
  'futurelearn engineering': '/logos/futurelearn.svg',
  'futurelearn law': '/logos/futurelearn.svg',
  'futurelearn science': '/logos/futurelearn.svg',
  'futurelearn languages': '/logos/futurelearn.svg',
  'futurelearn psychology': '/logos/futurelearn.svg',
  'futurelearn health': '/logos/futurelearn.svg',
  'skillshare': '/logos/skillshare.svg',
  'blender': '/logos/blender.svg',
  'pixar in a box / khan academy': '/logos/khanacademy.svg',
  'khan academy health & medicine': '/logos/khanacademy.svg',
  'khan academy': '/logos/khanacademy.svg',
  'khan academy science': '/logos/khanacademy.svg',
  'khan academy economics & finance': '/logos/khanacademy.svg',
  'adobe learn': '/logos/adobe.svg',
  'aws skill builder': '/logos/amazon-web-services-aws.svg',
  'autodesk learning': '/logos/autodesk.svg',
  'autodesk construction learning': '/logos/autodesk.svg',
  'siemens learning': '/logos/siemens.svg',
  'dassault systèmes': '/logos/dassaultsystemes.svg',
  'nasa learning resources': '/logos/nasa.svg',
  'duolingo': '/logos/duolingo.svg',
  'ibm skillsbuild': '/logos/ibm.svg',
  'microsoft learn': '/logos/microsoft.svg',
  'oracle university': '/logos/oracle.svg',
}

export const PROVIDER_BRANDING_MAP: Map<string, ProviderBrandAsset> = new Map(
  LEARNING_INSTITUTIONS.map(inst => {
    const key = inst.name.trim().toLowerCase()
    const logoPath = LOCAL_LOGO_BY_INSTITUTION_KEY[key] ?? null
    return [
      key,
      {
        institutionKey: key,
        providerName: inst.name,
        logoPath,
        bannerPath: null,
        altText: logoPath ? `${inst.name} official logo` : `${inst.name} monogram`,
        source: logoPath ? 'Local brand SVG asset (/public/logos)' : 'Pending approved logo asset',
        approvalStatus: logoPath ? 'approved' : 'pending',
      },
    ]
  })
)

export function getProviderBranding(providerName: string): ProviderBrandAsset {
  const key = providerName.trim().toLowerCase()
  return (
    PROVIDER_BRANDING_MAP.get(key) ?? {
      institutionKey: key,
      providerName,
      logoPath: LOCAL_LOGO_BY_INSTITUTION_KEY[key] ?? null,
      bannerPath: null,
      altText: `${providerName} logo`,
      source: 'Pending approved logo asset',
      approvalStatus: 'pending',
    }
  )
}

export function getBrandingStats() {
  const all = Array.from(PROVIDER_BRANDING_MAP.values())
  const approved = all.filter(b => b.approvalStatus === 'approved')
  const pending = all.filter(b => b.approvalStatus === 'pending')
  return {
    totalUniqueInstitutions: all.length,
    approvedCount: approved.length,
    pendingCount: pending.length,
    pendingNames: pending.map(p => p.providerName),
  }
}
