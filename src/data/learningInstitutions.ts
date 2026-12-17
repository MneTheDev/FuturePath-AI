import type { CertificateAvailability, LearningMode, PriceCategory } from '@/types/learning'

export interface LearningInstitution {
  id: string
  name: string
  officialWebsite: string
  logo: string | null
  description: string
  departments: string[]
  learningMode: LearningMode
  priceCategory: PriceCategory
  certificateAvailability: CertificateAvailability
  beginnerFriendly: boolean | 'Unverified'
  verified: boolean
  needsUrlVerification: boolean
  featured: boolean
}

export const LEARNING_INSTITUTIONS: LearningInstitution[] = [
  {
    "id": "inst-microsoft-learn",
    "name": "Microsoft Learn",
    "officialWebsite": "https://learn.microsoft.com/",
    "logo": null,
    "description": "Official Microsoft technical training paths, documentation, and hands-on cloud and developer modules.",
    "departments": [
      "dept-1"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-cisco-networking-academy",
    "name": "Cisco Networking Academy",
    "officialWebsite": "https://www.netacad.com/",
    "logo": null,
    "description": "Global IT, networking, and cybersecurity skills-to-jobs program from Cisco.",
    "departments": [
      "dept-1"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-ibm-skillsbuild",
    "name": "IBM SkillsBuild",
    "officialWebsite": "https://skillsbuild.org/",
    "logo": null,
    "description": "Free digital learning platform covering AI, cloud, cybersecurity, and workplace readiness.",
    "departments": [
      "dept-1",
      "dept-2",
      "dept-12"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-aws-skill-builder",
    "name": "AWS Skill Builder",
    "officialWebsite": "https://skillbuilder.aws/",
    "logo": null,
    "description": "Amazon Web Services digital learning center for cloud computing roles and exam preparation.",
    "departments": [
      "dept-1"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-google-cloud-skills-boost",
    "name": "Google Cloud Skills Boost",
    "officialWebsite": "https://www.cloudskillsboost.google/",
    "logo": null,
    "description": "Google Cloud hands-on labs, skill badges, and role-based cloud engineering learning paths.",
    "departments": [
      "dept-1"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-freecodecamp",
    "name": "freeCodeCamp",
    "officialWebsite": "https://www.freecodecamp.org/",
    "logo": null,
    "description": "Interactive coding curriculum with browser-based projects in web development, Python, and data.",
    "departments": [
      "dept-1"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-the-odin-project",
    "name": "The Odin Project",
    "officialWebsite": "https://www.theodinproject.com/",
    "logo": null,
    "description": "Open-source full-stack web development curriculum built around real-world coding projects.",
    "departments": [
      "dept-1"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-coursera",
    "name": "Coursera",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "University and industry technology courses, specializations, and professional certificates.",
    "departments": [
      "dept-1",
      "dept-5",
      "dept-11",
      "dept-12",
      "dept-15",
      "dept-17",
      "dept-19",
      "dept-20"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-edx",
    "name": "edX",
    "officialWebsite": "https://www.edx.org/",
    "logo": null,
    "description": "Online computer science, programming, and IT courses from global universities and tech leaders.",
    "departments": [
      "dept-1",
      "dept-5",
      "dept-11",
      "dept-12",
      "dept-15",
      "dept-17",
      "dept-20"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison",
    "name": "Alison",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Self-paced online IT, software, and digital literacy courses across multiple skill levels.",
    "departments": [
      "dept-1",
      "dept-13",
      "dept-19",
      "dept-20"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-oracle-university",
    "name": "Oracle University",
    "officialWebsite": "https://education.oracle.com/",
    "logo": null,
    "description": "Official Oracle training and certification pathways for cloud infrastructure, Java, and databases.",
    "departments": [
      "dept-1"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-nvidia-deep-learning-institute",
    "name": "NVIDIA Deep Learning Institute",
    "officialWebsite": "https://www.nvidia.com/",
    "logo": null,
    "description": "Hands-on training in AI, accelerated computing, and deep learning workflows.",
    "departments": [
      "dept-1"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-anthropic-claude-academy",
    "name": "Anthropic Claude Academy",
    "officialWebsite": "https://academy.claude.com/",
    "logo": null,
    "description": "Official Anthropic learning portal for working with Claude, prompt engineering, and AI workflows.",
    "departments": [
      "dept-1"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-openlearn-money-business",
    "name": "OpenLearn Money & Business",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free business, leadership, and personal finance courses from The Open University.",
    "departments": [
      "dept-2"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-saylor-academy",
    "name": "Saylor Academy",
    "officialWebsite": "https://www.saylor.org/",
    "logo": null,
    "description": "Open, self-paced college-level courses in business administration, management, and economics.",
    "departments": [
      "dept-2"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-business-courses",
    "name": "Alison Business Courses",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Online business, project management, and entrepreneurship courses.",
    "departments": [
      "dept-2"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-coursera-business",
    "name": "Coursera Business",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "Business, leadership, and entrepreneurship programs from universities and industry partners.",
    "departments": [
      "dept-2"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-edx-business",
    "name": "edX Business",
    "officialWebsite": "https://www.edx.org/",
    "logo": null,
    "description": "University-backed courses in business administration, management, and organizational strategy.",
    "departments": [
      "dept-2"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-harvard-online",
    "name": "Harvard Online",
    "officialWebsite": "https://pll.harvard.edu/",
    "logo": null,
    "description": "Harvard University online courses spanning business, leadership, and public policy.",
    "departments": [
      "dept-2",
      "dept-13",
      "dept-18"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-hubspot-academy",
    "name": "HubSpot Academy",
    "officialWebsite": "https://academy.hubspot.com/",
    "logo": null,
    "description": "Free digital marketing, inbound sales, customer service, and CRM training.",
    "departments": [
      "dept-2",
      "dept-15"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-google-skillshop",
    "name": "Google Skillshop",
    "officialWebsite": "https://skillshop.withgoogle.com/",
    "logo": null,
    "description": "Official Google training for digital marketing, Google Ads, and Google Analytics.",
    "departments": [
      "dept-2"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-hp-life",
    "name": "HP LIFE",
    "officialWebsite": "https://www.life-global.org/",
    "logo": null,
    "description": "Free business and IT skills training for entrepreneurs and small business owners.",
    "departments": [
      "dept-2"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-mit-opencourseware",
    "name": "MIT OpenCourseWare",
    "officialWebsite": "https://ocw.mit.edu/",
    "logo": null,
    "description": "Open MIT Sloan management, entrepreneurship, and economics course materials.",
    "departments": [
      "dept-2",
      "dept-9",
      "dept-14",
      "dept-20"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-futurelearn",
    "name": "FutureLearn",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Online business, leadership, and career development courses from global universities.",
    "departments": [
      "dept-2",
      "dept-5",
      "dept-10",
      "dept-11",
      "dept-12",
      "dept-15",
      "dept-17",
      "dept-19",
      "dept-20"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-canva-design-school",
    "name": "Canva Design School",
    "officialWebsite": "https://www.canva.com/",
    "logo": null,
    "description": "Free tutorials and courses on graphic design, branding, social media visuals, and presentations.",
    "departments": [
      "dept-3",
      "dept-19"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-adobe-learn",
    "name": "Adobe Learn",
    "officialWebsite": "https://www.adobe.com/",
    "logo": null,
    "description": "Official Adobe tutorials for Photoshop, Illustrator, Premiere Pro, and creative workflows.",
    "departments": [
      "dept-3"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-domestika",
    "name": "Domestika",
    "officialWebsite": "https://www.domestika.org/",
    "logo": null,
    "description": "Creative community and online courses led by illustrators, designers, and makers.",
    "departments": [
      "dept-3",
      "dept-19"
    ],
    "learningMode": "Online",
    "priceCategory": "Paid",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-skillshare",
    "name": "Skillshare",
    "officialWebsite": "https://www.skillshare.com/",
    "logo": null,
    "description": "Project-based online classes in design, illustration, photography, and creative media.",
    "departments": [
      "dept-3",
      "dept-19"
    ],
    "learningMode": "Online",
    "priceCategory": "Paid",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-blender",
    "name": "Blender",
    "officialWebsite": "https://www.blender.org/",
    "logo": null,
    "description": "Open-source 3D creation suite with official documentation, tutorials, and community learning.",
    "departments": [
      "dept-3"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-pixar-in-a-box-khan-academy",
    "name": "Pixar in a Box / Khan Academy",
    "officialWebsite": "https://www.khanacademy.org/",
    "logo": null,
    "description": "Behind-the-scenes lessons from Pixar animators hosted on Khan Academy.",
    "departments": [
      "dept-3"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-autodesk-learning",
    "name": "Autodesk Learning",
    "officialWebsite": "https://www.autodesk.com/",
    "logo": null,
    "description": "Official Autodesk learning resources for 3D design, Maya, 3ds Max, and digital media.",
    "departments": [
      "dept-3",
      "dept-9"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Unverified",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-moma-learning",
    "name": "MoMA Learning",
    "officialWebsite": "https://www.moma.org/",
    "logo": null,
    "description": "Educational resources on modern and contemporary art from The Museum of Modern Art.",
    "departments": [
      "dept-3"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-tate-learning",
    "name": "Tate Learning",
    "officialWebsite": "https://www.tate.org.uk/",
    "logo": null,
    "description": "Art learning guides, creative activities, and art history resources from Tate.",
    "departments": [
      "dept-3"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-berklee-online",
    "name": "Berklee Online",
    "officialWebsite": "https://online.berklee.edu/",
    "logo": null,
    "description": "Online music production, songwriting, and music business education from Berklee College of Music.",
    "departments": [
      "dept-3"
    ],
    "learningMode": "Online",
    "priceCategory": "Paid",
    "certificateAvailability": "Yes",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-coursera-arts-humanities",
    "name": "Coursera Arts & Humanities",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "University courses in design, music, film, and creative arts.",
    "departments": [
      "dept-3"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-futurelearn-creative-arts",
    "name": "FutureLearn Creative Arts",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Creative arts, media, and design courses from international universities and cultural institutions.",
    "departments": [
      "dept-3"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-fao-elearning-academy",
    "name": "FAO eLearning Academy",
    "officialWebsite": "https://www.fao.org/",
    "logo": null,
    "description": "Free multilingual e-learning courses from the UN Food and Agriculture Organization.",
    "departments": [
      "dept-4",
      "dept-8"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-access-agriculture",
    "name": "Access Agriculture",
    "officialWebsite": "https://www.accessagriculture.org/",
    "logo": null,
    "description": "Farmer-to-farmer training videos and agroecology resources in local and international languages.",
    "departments": [
      "dept-4"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-agriculture-skills",
    "name": "Agriculture Skills",
    "officialWebsite": "https://agricultureskills.net/",
    "logo": null,
    "description": "Agricultural skills and farming knowledge portal.",
    "departments": [
      "dept-4"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-wageningen-university",
    "name": "Wageningen University",
    "officialWebsite": "https://www.wur.nl/",
    "logo": null,
    "description": "Agricultural, food, and environmental sciences university offering research and online programs.",
    "departments": [
      "dept-4",
      "dept-8"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-cgiar",
    "name": "CGIAR",
    "officialWebsite": "https://www.cgiar.org/",
    "logo": null,
    "description": "Global agricultural research partnership focused on food systems and climate resilience.",
    "departments": [
      "dept-4"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-ifad",
    "name": "IFAD",
    "officialWebsite": "https://www.ifad.org/",
    "logo": null,
    "description": "International Fund for Agricultural Development resources on rural finance and smallholder farming.",
    "departments": [
      "dept-4"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-world-bank-open-learning-campus",
    "name": "World Bank Open Learning Campus",
    "officialWebsite": "https://olc.worldbank.org/",
    "logo": null,
    "description": "Development learning platform covering agriculture, rural development, and food systems.",
    "departments": [
      "dept-4",
      "dept-10",
      "dept-20"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-penn-state-extension",
    "name": "Penn State Extension",
    "officialWebsite": "https://extension.psu.edu/",
    "logo": null,
    "description": "Research-based agricultural extension guides, workshops, and online courses.",
    "departments": [
      "dept-4"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-uc-agriculture-and-natural-resources",
    "name": "UC Agriculture and Natural Resources",
    "officialWebsite": "https://ucanr.edu/",
    "logo": null,
    "description": "University of California agricultural extension publications, pest management, and farming guides.",
    "departments": [
      "dept-4"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-cornell-small-farms-program",
    "name": "Cornell Small Farms Program",
    "officialWebsite": "https://smallfarms.cornell.edu/",
    "logo": null,
    "description": "Online courses and practical guides for small-scale farmers and agricultural entrepreneurs.",
    "departments": [
      "dept-4"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-futurelearn-agriculture",
    "name": "FutureLearn Agriculture",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Online courses on sustainable food production, agriculture, and rural innovation.",
    "departments": [
      "dept-4"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-agriculture",
    "name": "Alison Agriculture",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Online courses in farming, agribusiness, and agricultural science.",
    "departments": [
      "dept-4"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-openlearn-sport-fitness",
    "name": "OpenLearn Sport & Fitness",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free courses on sport, exercise, health, and coaching from The Open University.",
    "departments": [
      "dept-5"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-fifa-training-centre",
    "name": "FIFA Training Centre",
    "officialWebsite": "https://www.fifatrainingcentre.com/",
    "logo": null,
    "description": "Official FIFA technical, coaching, and tactical football education resources.",
    "departments": [
      "dept-5"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-world-athletics",
    "name": "World Athletics",
    "officialWebsite": "https://worldathletics.org/",
    "logo": null,
    "description": "Global governing body for track and field athletics, coaching, and officiating resources.",
    "departments": [
      "dept-5"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-international-olympic-committee",
    "name": "International Olympic Committee",
    "officialWebsite": "https://olympics.com/ioc",
    "logo": null,
    "description": "Olympic movement portal with athlete education, sports governance, and coaching initiatives.",
    "departments": [
      "dept-5"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-uk-coaching",
    "name": "UK Coaching",
    "officialWebsite": "https://www.ukcoaching.org/",
    "logo": null,
    "description": "Coaching workshops, safeguarding, and practical sport leadership learning resources.",
    "departments": [
      "dept-5"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-england-football-learning",
    "name": "England Football Learning",
    "officialWebsite": "https://learn.englandfootball.com/",
    "logo": null,
    "description": "Official FA football coaching, refereeing, and grassroots club development courses.",
    "departments": [
      "dept-5"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-uefa-academy",
    "name": "UEFA Academy",
    "officialWebsite": "https://uefaacademy.com/",
    "logo": null,
    "description": "UEFA education programs for football management, leadership, and coaching.",
    "departments": [
      "dept-5"
    ],
    "learningMode": "Blended",
    "priceCategory": "Paid",
    "certificateAvailability": "Yes",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-openlearn-sport-coaching-psychology",
    "name": "OpenLearn Sport Coaching & Psychology",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free Open University modules on coaching principles and sports psychology.",
    "departments": [
      "dept-5"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-openlearning",
    "name": "OpenLearning",
    "officialWebsite": "https://www.openlearning.com/",
    "logo": null,
    "description": "Social online learning platform hosting community and institutional courses.",
    "departments": [
      "dept-5"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-who-academy",
    "name": "WHO Academy",
    "officialWebsite": "https://www.whoacademy.org/",
    "logo": null,
    "description": "World Health Organization lifelong learning center for health workers and global health professionals.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Online",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-openwho",
    "name": "OpenWHO",
    "officialWebsite": "https://openwho.org/",
    "logo": null,
    "description": "WHO interactive web-based platform offering free public health and outbreak response courses.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-openlearn-health",
    "name": "OpenLearn Health",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free courses in health, social care, and medical sciences from The Open University.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-coursera-health",
    "name": "Coursera Health",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "University courses in public health, healthcare management, nutrition, and medical sciences.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-edx-health",
    "name": "edX Health",
    "officialWebsite": "https://www.edx.org/",
    "logo": null,
    "description": "Online health, medicine, and bioethics courses from leading medical schools.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-futurelearn-health",
    "name": "FutureLearn Health",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Healthcare, nursing, and medicine courses from UK and international universities.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-health",
    "name": "Alison Health",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Self-paced courses in caregiving, nursing assistance, nutrition, and health literacy.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-medlineplus",
    "name": "MedlinePlus",
    "officialWebsite": "https://medlineplus.gov/",
    "logo": null,
    "description": "Trusted health information and medical encyclopedia from the U.S. National Library of Medicine.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-khan-academy-health-medicine",
    "name": "Khan Academy Health & Medicine",
    "officialWebsite": "https://www.khanacademy.org/",
    "logo": null,
    "description": "Free video lessons on human anatomy, physiology, and diseases.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-harvard-medical-school",
    "name": "Harvard Medical School",
    "officialWebsite": "https://hms.harvard.edu/",
    "logo": null,
    "description": "Harvard Medical School HMX online medical science courses for learners and professionals.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Online",
    "priceCategory": "Paid",
    "certificateAvailability": "Yes",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-johns-hopkins-university",
    "name": "Johns Hopkins University",
    "officialWebsite": "https://www.jhu.edu/",
    "logo": null,
    "description": "Johns Hopkins public health, epidemiology, and medical data science courses on Coursera.",
    "departments": [
      "dept-6"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-unicef-agora",
    "name": "UNICEF Agora",
    "officialWebsite": "https://agora.unicef.org/",
    "logo": null,
    "description": "UNICEF global learning portal covering child health, nutrition, WASH, and humanitarian response.",
    "departments": [
      "dept-6",
      "dept-7",
      "dept-17"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-openlearn-education",
    "name": "OpenLearn Education",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free teacher development, inclusive education, and pedagogy courses from The Open University.",
    "departments": [
      "dept-7"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-unesco-education",
    "name": "UNESCO Education",
    "officialWebsite": "https://www.unesco.org/",
    "logo": null,
    "description": "Global education policy, teacher capacity, and open educational resources from UNESCO.",
    "departments": [
      "dept-7"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-british-council-teachingenglish",
    "name": "British Council TeachingEnglish",
    "officialWebsite": "https://www.teachingenglish.org.uk/",
    "logo": null,
    "description": "Free professional development courses, lesson plans, and resources for English teachers.",
    "departments": [
      "dept-7"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-coursera-education",
    "name": "Coursera Education",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "Online courses in instructional design, TESOL, and higher education teaching.",
    "departments": [
      "dept-7"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-edx-education",
    "name": "edX Education",
    "officialWebsite": "https://www.edx.org/",
    "logo": null,
    "description": "University-led courses in learning science, curriculum design, and educational leadership.",
    "departments": [
      "dept-7"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-futurelearn-teaching",
    "name": "FutureLearn Teaching",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Continuing professional development courses for teachers and educators.",
    "departments": [
      "dept-7"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-teaching",
    "name": "Alison Teaching",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Self-paced courses in teaching methods, educational psychology, and academic skills.",
    "departments": [
      "dept-7"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-khan-academy",
    "name": "Khan Academy",
    "officialWebsite": "https://www.khanacademy.org/",
    "logo": null,
    "description": "Free foundational learning platform and teacher classroom tools across K-12 subjects.",
    "departments": [
      "dept-7",
      "dept-9",
      "dept-18"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-commonwealth-of-learning",
    "name": "Commonwealth of Learning",
    "officialWebsite": "https://www.col.org/",
    "logo": null,
    "description": "Open and distance learning initiatives supporting educators across Commonwealth nations.",
    "departments": [
      "dept-7"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-european-school-education-platform",
    "name": "European School Education Platform",
    "officialWebsite": "https://school-education.ec.europa.eu/",
    "logo": null,
    "description": "Professional development courses, communities, and teaching materials for school educators.",
    "departments": [
      "dept-7"
    ],
    "learningMode": "Online",
    "priceCategory": "Free",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-openlearn-create",
    "name": "OpenLearn Create",
    "officialWebsite": "https://www.open.edu/openlearncreate/",
    "logo": null,
    "description": "Open educational platform for creating and taking free community and educator courses.",
    "departments": [
      "dept-7"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-un-cc-e-learn",
    "name": "UN CC:e-Learn",
    "officialWebsite": "https://unccelearn.org/",
    "logo": null,
    "description": "One UN Climate Change Learning Partnership offering free certified climate literacy courses.",
    "departments": [
      "dept-8"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-unep",
    "name": "UNEP",
    "officialWebsite": "https://www.unep.org/",
    "logo": null,
    "description": "UN Environment Programme resources on biodiversity, pollution, and environmental governance.",
    "departments": [
      "dept-8"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-sdg-academy",
    "name": "SDG Academy",
    "officialWebsite": "https://sdgacademy.org/",
    "logo": null,
    "description": "Educational platform of the UN Sustainable Development Solutions Network.",
    "departments": [
      "dept-8"
    ],
    "learningMode": "Online",
    "priceCategory": "Free",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-openlearn-environment",
    "name": "OpenLearn Environment",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free environmental science, ecology, and sustainability courses from The Open University.",
    "departments": [
      "dept-8"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-coursera-environment",
    "name": "Coursera Environment",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "University courses on sustainability, renewable energy, and environmental management.",
    "departments": [
      "dept-8"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-edx-environment",
    "name": "edX Environment",
    "officialWebsite": "https://www.edx.org/",
    "logo": null,
    "description": "Online courses on environmental policy, clean energy, and sustainable development.",
    "departments": [
      "dept-8"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-futurelearn-environment",
    "name": "FutureLearn Environment",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Courses exploring nature, conservation, climate change, and sustainable living.",
    "departments": [
      "dept-8"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-environment",
    "name": "Alison Environment",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Self-paced courses in environmental management, renewable energy, and conservation.",
    "departments": [
      "dept-8"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-wwf",
    "name": "WWF",
    "officialWebsite": "https://www.worldwildlife.org/",
    "logo": null,
    "description": "World Wildlife Fund conservation resources and environmental education initiatives.",
    "departments": [
      "dept-8"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-national-geographic-education",
    "name": "National Geographic Education",
    "officialWebsite": "https://education.nationalgeographic.org/",
    "logo": null,
    "description": "Free geography, conservation, and earth science educational resources.",
    "departments": [
      "dept-8"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-siemens-learning",
    "name": "Siemens Learning",
    "officialWebsite": "https://www.siemens.com/",
    "logo": null,
    "description": "Siemens Xcelerator Academy training for industrial software, automation, and engineering.",
    "departments": [
      "dept-9"
    ],
    "learningMode": "Online",
    "priceCategory": "Paid",
    "certificateAvailability": "Yes",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-coursera-engineering",
    "name": "Coursera Engineering",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "University engineering courses in robotics, CAD, renewable energy, and systems engineering.",
    "departments": [
      "dept-9"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-edx-engineering",
    "name": "edX Engineering",
    "officialWebsite": "https://www.edx.org/",
    "logo": null,
    "description": "Online engineering programs from leading technical universities worldwide.",
    "departments": [
      "dept-9"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-engineering",
    "name": "Alison Engineering",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Self-paced courses in mechanical, electrical, and manufacturing engineering basics.",
    "departments": [
      "dept-9"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-openlearn-engineering",
    "name": "OpenLearn Engineering",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free introductory engineering and design courses from The Open University.",
    "departments": [
      "dept-9"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-unido",
    "name": "UNIDO",
    "officialWebsite": "https://www.unido.org/",
    "logo": null,
    "description": "UNIDO Knowledge Hub for sustainable industrial development, quality infrastructure, and manufacturing.",
    "departments": [
      "dept-9",
      "dept-12"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-nccer",
    "name": "NCCER",
    "officialWebsite": "https://www.nccer.org/",
    "logo": null,
    "description": "Industry-recognized craft and industrial skills training curricula.",
    "departments": [
      "dept-9",
      "dept-12"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-futurelearn-engineering",
    "name": "FutureLearn Engineering",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Online engineering and technology courses from international universities.",
    "departments": [
      "dept-9"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-dassault-syst-mes",
    "name": "Dassault Systèmes",
    "officialWebsite": "https://www.3ds.com/",
    "logo": null,
    "description": "3DEXPERIENCE Edu learning portal for SOLIDWORKS, CATIA, and simulation engineering.",
    "departments": [
      "dept-9"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-acca-learning",
    "name": "ACCA Learning",
    "officialWebsite": "https://www.accaglobal.com/",
    "logo": null,
    "description": "Global professional accountancy body offering accounting, audit, and financial management qualifications.",
    "departments": [
      "dept-10"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Yes",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-acca",
    "name": "ACCA",
    "officialWebsite": "https://www.accaglobal.com/",
    "logo": null,
    "description": "Association of Chartered Certified Accountants global resources and qualification pathways.",
    "departments": [
      "dept-10"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Yes",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-openlearn-money-management",
    "name": "OpenLearn Money & Management",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free personal finance, accounting, and economics courses from The Open University.",
    "departments": [
      "dept-10"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-khan-academy-economics-finance",
    "name": "Khan Academy Economics & Finance",
    "officialWebsite": "https://www.khanacademy.org/",
    "logo": null,
    "description": "Free lessons in microeconomics, macroeconomics, banking, and capital markets.",
    "departments": [
      "dept-10"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-coursera-finance",
    "name": "Coursera Finance",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "University courses in corporate finance, financial markets, and accounting.",
    "departments": [
      "dept-10"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-edx-finance",
    "name": "edX Finance",
    "officialWebsite": "https://www.edx.org/",
    "logo": null,
    "description": "Online finance, fintech, and economics programs from top business schools.",
    "departments": [
      "dept-10"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-finance",
    "name": "Alison Finance",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Self-paced courses in bookkeeping, financial accounting, and personal finance.",
    "departments": [
      "dept-10"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-corporate-finance-institute",
    "name": "Corporate Finance Institute",
    "officialWebsite": "https://corporatefinanceinstitute.com/",
    "logo": null,
    "description": "Financial modeling, valuation, Excel, and corporate finance career training.",
    "departments": [
      "dept-10"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-cfa-institute",
    "name": "CFA Institute",
    "officialWebsite": "https://www.cfainstitute.org/",
    "logo": null,
    "description": "Global investment management credentials and financial ethics education.",
    "departments": [
      "dept-10"
    ],
    "learningMode": "Online",
    "priceCategory": "Paid",
    "certificateAvailability": "Yes",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-imf-training",
    "name": "IMF Training",
    "officialWebsite": "https://www.imf.org/",
    "logo": null,
    "description": "International Monetary Fund capacity development and macroeconomic policy courses.",
    "departments": [
      "dept-10"
    ],
    "learningMode": "Online",
    "priceCategory": "Free",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-un-tourism",
    "name": "UN Tourism",
    "officialWebsite": "https://www.unwto.org/",
    "logo": null,
    "description": "United Nations World Tourism Organization portal for global tourism insights and initiatives.",
    "departments": [
      "dept-11"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-typsy",
    "name": "Typsy",
    "officialWebsite": "https://www.typsy.com/",
    "logo": null,
    "description": "Bite-sized video training platform for hospitality, hotel, and food service professionals.",
    "departments": [
      "dept-11"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-ehl",
    "name": "EHL",
    "officialWebsite": "https://www.ehl.edu/",
    "logo": null,
    "description": "Swiss hospitality management school offering hospitality and luxury business programs.",
    "departments": [
      "dept-11"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-cothm",
    "name": "COTHM",
    "officialWebsite": "https://www.cothm.edu.pk/",
    "logo": null,
    "description": "College of Tourism & Hotel Management offering hospitality and culinary programs.",
    "departments": [
      "dept-11"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-ahlei",
    "name": "AHLEI",
    "officialWebsite": "https://ahlei.org/",
    "logo": null,
    "description": "American Hotel & Lodging Educational Institute hospitality training and certifications.",
    "departments": [
      "dept-11"
    ],
    "learningMode": "Online",
    "priceCategory": "Paid",
    "certificateAvailability": "Yes",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-worldchefs-academy",
    "name": "Worldchefs Academy",
    "officialWebsite": "https://worldchefsacademy.com/",
    "logo": null,
    "description": "Free foundational culinary training app and online curriculum from Worldchefs.",
    "departments": [
      "dept-11"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-hospitality",
    "name": "Alison Hospitality",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Self-paced courses in hotel management, tourism, and food safety.",
    "departments": [
      "dept-11"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-giz-eacademy",
    "name": "GIZ eAcademy",
    "officialWebsite": "https://www.giz.de/",
    "logo": null,
    "description": "German development agency resources supporting vocational and sustainable tourism skills.",
    "departments": [
      "dept-11"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-un-tourism-online-academy",
    "name": "UN Tourism Online Academy",
    "officialWebsite": "https://www.unwto.org/",
    "logo": null,
    "description": "Official UN Tourism online learning platform for tourism and hospitality professionals.",
    "departments": [
      "dept-11"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-autodesk-construction-learning",
    "name": "Autodesk Construction Learning",
    "officialWebsite": "https://www.autodesk.com/",
    "logo": null,
    "description": "Official Autodesk learning resources for BIM, Revit, and construction management.",
    "departments": [
      "dept-12"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Unverified",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-construction",
    "name": "Alison Construction",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Online courses in construction management, site safety, and building trades.",
    "departments": [
      "dept-12"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-osha-training",
    "name": "OSHA Training",
    "officialWebsite": "https://www.osha.gov/",
    "logo": null,
    "description": "Occupational Safety and Health Administration workplace and construction safety resources.",
    "departments": [
      "dept-12"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-openlearn",
    "name": "OpenLearn",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free Open University courses on design, engineering basics, and workplace skills.",
    "departments": [
      "dept-12",
      "dept-17",
      "dept-19",
      "dept-20"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-build-uk",
    "name": "Build UK",
    "officialWebsite": "https://www.builduk.org/",
    "logo": null,
    "description": "UK construction industry organization providing sector standards and careers information.",
    "departments": [
      "dept-12"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-worldskills",
    "name": "WorldSkills",
    "officialWebsite": "https://worldskills.org/",
    "logo": null,
    "description": "Global organization promoting vocational education, skilled trades, and occupational standards.",
    "departments": [
      "dept-12"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-coursera-law",
    "name": "Coursera Law",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "University courses in constitutional law, international law, and public policy.",
    "departments": [
      "dept-13"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-edx-law",
    "name": "edX Law",
    "officialWebsite": "https://www.edx.org/",
    "logo": null,
    "description": "Online courses in human rights, contract law, and government.",
    "departments": [
      "dept-13"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-openlearn-law",
    "name": "OpenLearn Law",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free courses in law, politics, society, and justice from The Open University.",
    "departments": [
      "dept-13"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-yale-open-courses",
    "name": "Yale Open Courses",
    "officialWebsite": "https://oyc.yale.edu/",
    "logo": null,
    "description": "Free recorded Yale lectures on political philosophy, moral foundations, and law.",
    "departments": [
      "dept-13",
      "dept-14",
      "dept-18"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-un-academic-impact",
    "name": "UN Academic Impact",
    "officialWebsite": "https://www.un.org/en/academic-impact",
    "logo": null,
    "description": "United Nations initiative connecting higher education institutions with global public service goals.",
    "departments": [
      "dept-13"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-un-human-rights-ohchr",
    "name": "UN Human Rights / OHCHR",
    "officialWebsite": "https://www.ohchr.org/",
    "logo": null,
    "description": "Office of the High Commissioner for Human Rights resources and international frameworks.",
    "departments": [
      "dept-13"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-icrc",
    "name": "ICRC",
    "officialWebsite": "https://www.icrc.org/",
    "logo": null,
    "description": "International Committee of the Red Cross resources on international humanitarian law.",
    "departments": [
      "dept-13"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-unitar",
    "name": "UNITAR",
    "officialWebsite": "https://unitar.org/",
    "logo": null,
    "description": "UN Institute for Training and Research offering courses in diplomacy, law, and governance.",
    "departments": [
      "dept-13",
      "dept-17"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Yes",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-unesco-open-learning",
    "name": "UNESCO Open Learning",
    "officialWebsite": "https://www.unesco.org/",
    "logo": null,
    "description": "UNESCO resources on civic education, rule of law, and global citizenship.",
    "departments": [
      "dept-13",
      "dept-14",
      "dept-15",
      "dept-16"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-futurelearn-law",
    "name": "FutureLearn Law",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Online courses in criminal justice, legal systems, and human rights.",
    "departments": [
      "dept-13"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-khan-academy-science",
    "name": "Khan Academy Science",
    "officialWebsite": "https://www.khanacademy.org/",
    "logo": null,
    "description": "Free interactive lessons in physics, chemistry, biology, and cosmology.",
    "departments": [
      "dept-14"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-nasa-learning-resources",
    "name": "NASA Learning Resources",
    "officialWebsite": "https://www.nasa.gov/",
    "logo": null,
    "description": "STEM educational resources, space science activities, and earth observation materials from NASA.",
    "departments": [
      "dept-14"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-cern",
    "name": "CERN",
    "officialWebsite": "https://home.cern/",
    "logo": null,
    "description": "European Organization for Nuclear Research educational resources on particle physics.",
    "departments": [
      "dept-14"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-openlearn-science",
    "name": "OpenLearn Science",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free science, mathematics, and technology courses from The Open University.",
    "departments": [
      "dept-14"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-coursera-science",
    "name": "Coursera Science",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "University science courses in genetics, astronomy, and research methods.",
    "departments": [
      "dept-14"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-edx-science",
    "name": "edX Science",
    "officialWebsite": "https://www.edx.org/",
    "logo": null,
    "description": "Online university courses in life sciences, physics, and data analysis.",
    "departments": [
      "dept-14"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-futurelearn-science",
    "name": "FutureLearn Science",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Online science and research courses from universities and research institutes.",
    "departments": [
      "dept-14"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-science",
    "name": "Alison Science",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Self-paced introductory courses in biology, chemistry, physics, and statistics.",
    "departments": [
      "dept-14"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-nptel",
    "name": "NPTEL",
    "officialWebsite": "https://nptel.ac.in/",
    "logo": null,
    "description": "National Programme on Technology Enhanced Learning offering free IIT/IISc science and engineering courses.",
    "departments": [
      "dept-14"
    ],
    "learningMode": "Online",
    "priceCategory": "Free",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-unesco-communication-information",
    "name": "UNESCO Communication & Information",
    "officialWebsite": "https://www.unesco.org/",
    "logo": null,
    "description": "UNESCO resources on media literacy, press freedom, and journalism education.",
    "departments": [
      "dept-15"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-thomson-foundation-journalism-now",
    "name": "Thomson Foundation Journalism Now",
    "officialWebsite": "https://www.thomsonfoundation.org/",
    "logo": null,
    "description": "Online journalism training for reporters, editors, and digital storytellers.",
    "departments": [
      "dept-15"
    ],
    "learningMode": "Online",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-knight-center-for-journalism",
    "name": "Knight Center for Journalism",
    "officialWebsite": "https://journalismcourses.org/",
    "logo": null,
    "description": "MOOCs and self-directed courses for journalists worldwide.",
    "departments": [
      "dept-15"
    ],
    "learningMode": "Online",
    "priceCategory": "Free",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-bbc-academy",
    "name": "BBC Academy",
    "officialWebsite": "https://www.bbc.co.uk/academy",
    "logo": null,
    "description": "BBC editorial guides, broadcast journalism skills, and production training resources.",
    "departments": [
      "dept-15"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-google-news-initiative-training",
    "name": "Google News Initiative Training",
    "officialWebsite": "https://newsinitiative.withgoogle.com/",
    "logo": null,
    "description": "Free digital journalism tools, verification, and data reporting lessons from Google.",
    "departments": [
      "dept-15"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-poynter",
    "name": "Poynter",
    "officialWebsite": "https://www.poynter.org/",
    "logo": null,
    "description": "Journalism training institute offering courses on reporting, editing, and fact-checking.",
    "departments": [
      "dept-15"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-dw-akademie",
    "name": "DW Akademie",
    "officialWebsite": "https://akademie.dw.com/",
    "logo": null,
    "description": "Deutsche Welle international media development and journalism training center.",
    "departments": [
      "dept-15"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-duolingo",
    "name": "Duolingo",
    "officialWebsite": "https://www.duolingo.com/",
    "logo": null,
    "description": "Interactive language learning platform with bite-sized lessons across 40+ languages.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-bbc-languages",
    "name": "BBC Languages",
    "officialWebsite": "https://www.bbc.co.uk/",
    "logo": null,
    "description": "Archived BBC free language guides and phrasebooks across dozens of languages.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-open-university-language-courses",
    "name": "Open University Language Courses",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free introductory language and intercultural communication courses from OpenLearn.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-goethe-institut",
    "name": "Goethe-Institut",
    "officialWebsite": "https://www.goethe.de/",
    "logo": null,
    "description": "Official German cultural institute offering German language courses and cultural programs.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-instituto-cervantes",
    "name": "Instituto Cervantes",
    "officialWebsite": "https://www.cervantes.es/",
    "logo": null,
    "description": "Official institution dedicated to Spanish language learning and Hispanic culture.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-alliance-fran-aise",
    "name": "Alliance Française",
    "officialWebsite": "https://www.alliancefr.org/",
    "logo": null,
    "description": "International network promoting French language and francophone cultures.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-british-council-learn-english",
    "name": "British Council Learn English",
    "officialWebsite": "https://learnenglish.britishcouncil.org/",
    "logo": null,
    "description": "Free English grammar, vocabulary, listening, and business English resources.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": true
  },
  {
    "id": "inst-openlearn-languages",
    "name": "OpenLearn Languages",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free self-paced language and translation courses on OpenLearn.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-coursera-languages",
    "name": "Coursera Languages",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "University language, business English, and cross-cultural communication courses.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-futurelearn-languages",
    "name": "FutureLearn Languages",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Online language and culture courses from international universities.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-languages",
    "name": "Alison Languages",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Self-paced courses in English, French, Spanish, German, and workplace communication.",
    "departments": [
      "dept-16"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-sweep-academy",
    "name": "SWEEP Academy",
    "officialWebsite": "https://sweep.academy/",
    "logo": null,
    "description": "Learning platform focused on social work, youth empowerment, and community programs.",
    "departments": [
      "dept-17"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-sacap",
    "name": "SACAP",
    "officialWebsite": "https://www.sacap.edu.za/",
    "logo": null,
    "description": "South African College of Applied Psychology offering applied social science and counselling programs.",
    "departments": [
      "dept-17",
      "dept-18"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-zimbabwe-open-university",
    "name": "Zimbabwe Open University",
    "officialWebsite": "https://www.zou.ac.zw/",
    "logo": null,
    "description": "Open and distance learning university in Southern Africa offering social sciences and development studies.",
    "departments": [
      "dept-17",
      "dept-20"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-uwezo-college",
    "name": "UWEZO College",
    "officialWebsite": "https://uwezocollege.ac.tz/",
    "logo": null,
    "description": "East African vocational and community development training institution.",
    "departments": [
      "dept-17"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-un-women-training-centre",
    "name": "UN Women Training Centre",
    "officialWebsite": "https://trainingcentre.unwomen.org/",
    "logo": null,
    "description": "Global learning hub for gender equality, women’s empowerment, and inclusive development.",
    "departments": [
      "dept-17"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-lutsha-institute",
    "name": "Lutsha Institute",
    "officialWebsite": "https://lutshainstitute.org/",
    "logo": null,
    "description": "Community and vocational skills institute.",
    "departments": [
      "dept-17",
      "dept-19"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-openlearn-psychology",
    "name": "OpenLearn Psychology",
    "officialWebsite": "https://www.open.edu/openlearn/",
    "logo": null,
    "description": "Free psychology, mental health, and human behaviour courses from The Open University.",
    "departments": [
      "dept-18"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-coursera-psychology",
    "name": "Coursera Psychology",
    "officialWebsite": "https://www.coursera.org/",
    "logo": null,
    "description": "University courses in positive psychology, mental health, and behavioral science.",
    "departments": [
      "dept-18"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-edx-psychology",
    "name": "edX Psychology",
    "officialWebsite": "https://www.edx.org/",
    "logo": null,
    "description": "Online courses in behavioral economics, neuroscience, and psychology.",
    "departments": [
      "dept-18"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-futurelearn-psychology",
    "name": "FutureLearn Psychology",
    "officialWebsite": "https://www.futurelearn.com/",
    "logo": null,
    "description": "Online courses in psychology, counselling foundations, and mental health.",
    "departments": [
      "dept-18"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-alison-psychology",
    "name": "Alison Psychology",
    "officialWebsite": "https://alison.com/",
    "logo": null,
    "description": "Self-paced courses in child psychology, counselling skills, and cognitive behaviour.",
    "departments": [
      "dept-18"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-oxford-university",
    "name": "Oxford University",
    "officialWebsite": "https://www.ox.ac.uk/",
    "logo": null,
    "description": "University of Oxford Lifelong Learning portal for continuing education and online courses.",
    "departments": [
      "dept-18"
    ],
    "learningMode": "Online",
    "priceCategory": "Mixed",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-uc-berkeley",
    "name": "UC Berkeley",
    "officialWebsite": "https://www.berkeley.edu/",
    "logo": null,
    "description": "UC Berkeley (BerkeleyX) online courses including The Science of Happiness and psychology.",
    "departments": [
      "dept-18"
    ],
    "learningMode": "Online",
    "priceCategory": "Freemium",
    "certificateAvailability": "Optional / Paid",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-paho",
    "name": "PAHO",
    "officialWebsite": "https://www.paho.org/",
    "logo": null,
    "description": "Pan American Health Organization public health and mental health resources.",
    "departments": [
      "dept-18"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-london-college-of-fashion",
    "name": "London College of Fashion",
    "officialWebsite": "https://www.arts.ac.uk/colleges/london-college-of-fashion",
    "logo": null,
    "description": "University of the Arts London specialist college for fashion design, business, and communication.",
    "departments": [
      "dept-19"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-fashion-institute-of-technology",
    "name": "Fashion Institute of Technology",
    "officialWebsite": "https://www.fitnyc.edu/",
    "logo": null,
    "description": "SUNY specialist institution for fashion design, merchandising, and beauty business.",
    "departments": [
      "dept-19"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-parsons-school-of-design",
    "name": "Parsons School of Design",
    "officialWebsite": "https://www.newschool.edu/parsons/",
    "logo": null,
    "description": "New York design school renowned for fashion design, textiles, and strategic design.",
    "departments": [
      "dept-19"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-central-saint-martins",
    "name": "Central Saint Martins",
    "officialWebsite": "https://www.arts.ac.uk/colleges/central-saint-martins",
    "logo": null,
    "description": "UAL arts and design college known for fashion, textiles, and creative direction.",
    "departments": [
      "dept-19"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-unctad",
    "name": "UNCTAD",
    "officialWebsite": "https://unctad.org/",
    "logo": null,
    "description": "UN Trade and Development resources on maritime transport, trade logistics, and customs.",
    "departments": [
      "dept-20"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-fiata",
    "name": "FIATA",
    "officialWebsite": "https://fiata.org/",
    "logo": null,
    "description": "International Federation of Freight Forwarders Associations training and diploma standards.",
    "departments": [
      "dept-20"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  },
  {
    "id": "inst-cilt-international",
    "name": "CILT International",
    "officialWebsite": "https://ciltinternational.org/",
    "logo": null,
    "description": "Chartered Institute of Logistics and Transport qualifications and short courses.",
    "departments": [
      "dept-20"
    ],
    "learningMode": "Blended",
    "priceCategory": "Paid",
    "certificateAvailability": "Yes",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "inst-world-maritime-university",
    "name": "World Maritime University",
    "officialWebsite": "https://www.wmu.se/",
    "logo": null,
    "description": "Postgraduate maritime and ocean governance university established by the IMO.",
    "departments": [
      "dept-20"
    ],
    "learningMode": "Unverified",
    "priceCategory": "Unverified",
    "certificateAvailability": "Unverified",
    "beginnerFriendly": "Unverified",
    "verified": false,
    "needsUrlVerification": true,
    "featured": false
  }
]

export const INSTITUTION_BY_KEY = new Map(
  LEARNING_INSTITUTIONS.map(inst => [inst.name.trim().toLowerCase(), inst])
)
