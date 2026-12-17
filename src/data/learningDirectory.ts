import type {
  CertificateAvailability,
  LearningMode,
  LearningProvider,
  PriceCategory,
} from '@/types/learning'
import { DEPARTMENT_BY_ID, LEARNING_DEPARTMENTS } from './learningDepartments'
import { INSTITUTION_BY_KEY } from './learningInstitutions'
import { getProviderLogo } from './providerLogos'

interface DirectoryEntry {
  id: string
  institutionKey: string
  departmentId: string
  description: string
  learningUrl: string
  subjects: string[]
  learningMode: LearningMode
  priceCategory: PriceCategory
  certificateAvailability: CertificateAvailability
  beginnerFriendly: boolean | 'Unverified'
  verified: boolean
  needsUrlVerification: boolean
  featured: boolean
}

const DIRECTORY_ENTRIES: DirectoryEntry[] = [
  {
    "id": "dept1-microsoft-learn",
    "institutionKey": "microsoft learn",
    "departmentId": "dept-1",
    "description": "Official Microsoft technical training paths, documentation, and hands-on cloud and developer modules.",
    "learningUrl": "https://learn.microsoft.com/training/",
    "subjects": [
      "Azure",
      "AI & Machine Learning",
      "Software Development",
      "Microsoft 365"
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
    "id": "dept1-cisco-netacad",
    "institutionKey": "cisco networking academy",
    "departmentId": "dept-1",
    "description": "Global IT, networking, and cybersecurity skills-to-jobs program from Cisco.",
    "learningUrl": "https://www.netacad.com/",
    "subjects": [
      "Networking",
      "Cybersecurity",
      "Linux",
      "Python"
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
    "id": "dept1-ibm-skillsbuild",
    "institutionKey": "ibm skillsbuild",
    "departmentId": "dept-1",
    "description": "Free digital learning platform covering AI, cloud, cybersecurity, and workplace readiness.",
    "learningUrl": "https://skillsbuild.org/",
    "subjects": [
      "AI Foundations",
      "Cybersecurity",
      "Data Analytics",
      "Cloud"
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
    "id": "dept1-aws-skill-builder",
    "institutionKey": "aws skill builder",
    "departmentId": "dept-1",
    "description": "Amazon Web Services digital learning center for cloud computing roles and exam preparation.",
    "learningUrl": "https://skillbuilder.aws/",
    "subjects": [
      "AWS Cloud",
      "Cloud Architecture",
      "DevOps",
      "Security"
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
    "id": "dept1-google-cloud-skills-boost",
    "institutionKey": "google cloud skills boost",
    "departmentId": "dept-1",
    "description": "Google Cloud hands-on labs, skill badges, and role-based cloud engineering learning paths.",
    "learningUrl": "https://www.cloudskillsboost.google/",
    "subjects": [
      "Google Cloud",
      "Generative AI",
      "Kubernetes",
      "Data Engineering"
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
    "id": "dept1-freecodecamp",
    "institutionKey": "freecodecamp",
    "departmentId": "dept-1",
    "description": "Interactive coding curriculum with browser-based projects in web development, Python, and data.",
    "learningUrl": "https://www.freecodecamp.org/learn/",
    "subjects": [
      "Web Development",
      "JavaScript",
      "Python",
      "Databases"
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
    "id": "dept1-the-odin-project",
    "institutionKey": "the odin project",
    "departmentId": "dept-1",
    "description": "Open-source full-stack web development curriculum built around real-world coding projects.",
    "learningUrl": "https://www.theodinproject.com/",
    "subjects": [
      "HTML & CSS",
      "JavaScript",
      "Node.js",
      "Ruby on Rails"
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
    "id": "dept1-coursera",
    "institutionKey": "coursera",
    "departmentId": "dept-1",
    "description": "University and industry technology courses, specializations, and professional certificates.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Software Engineering",
      "Data Science",
      "IT Support",
      "AI"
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
    "id": "dept1-edx",
    "institutionKey": "edx",
    "departmentId": "dept-1",
    "description": "Online computer science, programming, and IT courses from global universities and tech leaders.",
    "learningUrl": "https://www.edx.org/learn",
    "subjects": [
      "Computer Science",
      "Programming",
      "Cybersecurity",
      "Cloud"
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
    "id": "dept1-alison",
    "institutionKey": "alison",
    "departmentId": "dept-1",
    "description": "Self-paced online IT, software, and digital literacy courses across multiple skill levels.",
    "learningUrl": "https://alison.com/",
    "subjects": [
      "IT Networking",
      "Web Design",
      "Software Testing",
      "Digital Literacy"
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
    "id": "dept1-oracle-university",
    "institutionKey": "oracle university",
    "departmentId": "dept-1",
    "description": "Official Oracle training and certification pathways for cloud infrastructure, Java, and databases.",
    "learningUrl": "https://education.oracle.com/",
    "subjects": [
      "Oracle Cloud",
      "SQL & Databases",
      "Java",
      "Enterprise IT"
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
    "id": "dept1-nvidia-dli",
    "institutionKey": "nvidia deep learning institute",
    "departmentId": "dept-1",
    "description": "Hands-on training in AI, accelerated computing, and deep learning workflows.",
    "learningUrl": "https://www.nvidia.com/en-us/training/",
    "subjects": [
      "Deep Learning",
      "Generative AI",
      "CUDA",
      "Computer Vision"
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
    "id": "dept1-anthropic-claude-academy",
    "institutionKey": "anthropic claude academy",
    "departmentId": "dept-1",
    "description": "Official Anthropic learning portal for working with Claude, prompt engineering, and AI workflows.",
    "learningUrl": "https://academy.claude.com/",
    "subjects": [
      "AI Fluency",
      "Prompt Engineering",
      "Claude API",
      "AI Workflows"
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
    "id": "dept2-openlearn-money-business",
    "institutionKey": "openlearn money & business",
    "departmentId": "dept-2",
    "description": "Free business, leadership, and personal finance courses from The Open University.",
    "learningUrl": "https://www.open.edu/openlearn/money-business",
    "subjects": [
      "Business Management",
      "Leadership",
      "Entrepreneurship",
      "Marketing"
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
    "id": "dept2-saylor-academy",
    "institutionKey": "saylor academy",
    "departmentId": "dept-2",
    "description": "Open, self-paced college-level courses in business administration, management, and economics.",
    "learningUrl": "https://www.saylor.org/",
    "subjects": [
      "Business Administration",
      "Management",
      "Marketing",
      "Business Law"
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
    "id": "dept2-alison-business",
    "institutionKey": "alison business courses",
    "departmentId": "dept-2",
    "description": "Online business, project management, and entrepreneurship courses.",
    "learningUrl": "https://alison.com/courses/business",
    "subjects": [
      "Project Management",
      "Entrepreneurship",
      "Human Resources",
      "Sales"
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
    "id": "dept2-coursera-business",
    "institutionKey": "coursera business",
    "departmentId": "dept-2",
    "description": "Business, leadership, and entrepreneurship programs from universities and industry partners.",
    "learningUrl": "https://www.coursera.org/browse/business",
    "subjects": [
      "Business Strategy",
      "Leadership",
      "Marketing",
      "Entrepreneurship"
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
    "id": "dept2-edx-business",
    "institutionKey": "edx business",
    "departmentId": "dept-2",
    "description": "University-backed courses in business administration, management, and organizational strategy.",
    "learningUrl": "https://www.edx.org/learn/business",
    "subjects": [
      "Management",
      "Strategy",
      "Innovation",
      "Supply Chain"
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
    "id": "dept2-harvard-online",
    "institutionKey": "harvard online",
    "departmentId": "dept-2",
    "description": "Harvard University online courses spanning business, leadership, and public policy.",
    "learningUrl": "https://pll.harvard.edu/",
    "subjects": [
      "Leadership",
      "Entrepreneurship",
      "Strategy",
      "Negotiation"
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
    "id": "dept2-hubspot-academy",
    "institutionKey": "hubspot academy",
    "departmentId": "dept-2",
    "description": "Free digital marketing, inbound sales, customer service, and CRM training.",
    "learningUrl": "https://academy.hubspot.com/",
    "subjects": [
      "Digital Marketing",
      "Inbound Sales",
      "Content Marketing",
      "CRM"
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
    "id": "dept2-google-skillshop",
    "institutionKey": "google skillshop",
    "departmentId": "dept-2",
    "description": "Official Google training for digital marketing, Google Ads, and Google Analytics.",
    "learningUrl": "https://skillshop.withgoogle.com/",
    "subjects": [
      "Google Ads",
      "Google Analytics",
      "Digital Marketing",
      "E-commerce"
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
    "id": "dept2-hp-life",
    "institutionKey": "hp life",
    "departmentId": "dept-2",
    "description": "Free business and IT skills training for entrepreneurs and small business owners.",
    "learningUrl": "https://www.life-global.org/",
    "subjects": [
      "Starting a Business",
      "Marketing",
      "Finance Basics",
      "Operations"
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
    "id": "dept2-ibm-skillsbuild",
    "institutionKey": "ibm skillsbuild",
    "departmentId": "dept-2",
    "description": "Workplace skills, project management, and digital entrepreneurship learning paths.",
    "learningUrl": "https://skillsbuild.org/",
    "subjects": [
      "Professional Skills",
      "Design Thinking",
      "Project Management",
      "Entrepreneurship"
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
    "id": "dept2-mit-ocw",
    "institutionKey": "mit opencourseware",
    "departmentId": "dept-2",
    "description": "Open MIT Sloan management, entrepreneurship, and economics course materials.",
    "learningUrl": "https://ocw.mit.edu/",
    "subjects": [
      "Entrepreneurship",
      "Management",
      "Economics",
      "Operations"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "dept2-futurelearn",
    "institutionKey": "futurelearn",
    "departmentId": "dept-2",
    "description": "Online business, leadership, and career development courses from global universities.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Business",
      "Management",
      "Digital Skills",
      "Leadership"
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
    "id": "dept3-canva-design-school",
    "institutionKey": "canva design school",
    "departmentId": "dept-3",
    "description": "Free tutorials and courses on graphic design, branding, social media visuals, and presentations.",
    "learningUrl": "https://www.canva.com/designschool/",
    "subjects": [
      "Graphic Design",
      "Branding",
      "Visual Communication",
      "Presentations"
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
    "id": "dept3-adobe-learn",
    "institutionKey": "adobe learn",
    "departmentId": "dept-3",
    "description": "Official Adobe tutorials for Photoshop, Illustrator, Premiere Pro, and creative workflows.",
    "learningUrl": "https://www.adobe.com/learn.html",
    "subjects": [
      "Graphic Design",
      "Video Editing",
      "Illustration",
      "UI/UX"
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
    "id": "dept3-domestika",
    "institutionKey": "domestika",
    "departmentId": "dept-3",
    "description": "Creative community and online courses led by illustrators, designers, and makers.",
    "learningUrl": "https://www.domestika.org/",
    "subjects": [
      "Illustration",
      "Photography",
      "Graphic Design",
      "Craft"
    ],
    "learningMode": "Online",
    "priceCategory": "Paid",
    "certificateAvailability": "Yes",
    "beginnerFriendly": true,
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "dept3-skillshare",
    "institutionKey": "skillshare",
    "departmentId": "dept-3",
    "description": "Project-based online classes in design, illustration, photography, and creative media.",
    "learningUrl": "https://www.skillshare.com/",
    "subjects": [
      "Illustration",
      "UI Design",
      "Animation",
      "Creative Writing"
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
    "id": "dept3-blender",
    "institutionKey": "blender",
    "departmentId": "dept-3",
    "description": "Open-source 3D creation suite with official documentation, tutorials, and community learning.",
    "learningUrl": "https://www.blender.org/",
    "subjects": [
      "3D Modeling",
      "Animation",
      "Visual Effects",
      "Rendering"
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
    "id": "dept3-pixar-in-a-box",
    "institutionKey": "pixar in a box / khan academy",
    "departmentId": "dept-3",
    "description": "Behind-the-scenes lessons from Pixar animators hosted on Khan Academy.",
    "learningUrl": "https://www.khanacademy.org/partner-content/pixar",
    "subjects": [
      "Animation",
      "Storytelling",
      "Color Science",
      "3D Modeling"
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
    "id": "dept3-autodesk-learning",
    "institutionKey": "autodesk learning",
    "departmentId": "dept-3",
    "description": "Official Autodesk learning resources for 3D design, Maya, 3ds Max, and digital media.",
    "learningUrl": "https://www.autodesk.com/learn",
    "subjects": [
      "3D Design",
      "CAD",
      "Digital Media",
      "Visualization"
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
    "id": "dept3-moma-learning",
    "institutionKey": "moma learning",
    "departmentId": "dept-3",
    "description": "Educational resources on modern and contemporary art from The Museum of Modern Art.",
    "learningUrl": "https://www.moma.org/learn/",
    "subjects": [
      "Modern Art",
      "Art History",
      "Visual Culture",
      "Design"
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
    "id": "dept3-tate-learning",
    "institutionKey": "tate learning",
    "departmentId": "dept-3",
    "description": "Art learning guides, creative activities, and art history resources from Tate.",
    "learningUrl": "https://www.tate.org.uk/learn",
    "subjects": [
      "Visual Arts",
      "Art History",
      "Drawing & Painting",
      "Curating"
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
    "id": "dept3-berklee-online",
    "institutionKey": "berklee online",
    "departmentId": "dept-3",
    "description": "Online music production, songwriting, and music business education from Berklee College of Music.",
    "learningUrl": "https://online.berklee.edu/",
    "subjects": [
      "Music Production",
      "Songwriting",
      "Audio Engineering",
      "Music Business"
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
    "id": "dept3-coursera-arts",
    "institutionKey": "coursera arts & humanities",
    "departmentId": "dept-3",
    "description": "University courses in design, music, film, and creative arts.",
    "learningUrl": "https://www.coursera.org/browse/arts-and-humanities",
    "subjects": [
      "Design",
      "Music",
      "Art History",
      "Creative Writing"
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
    "id": "dept3-futurelearn-creative-arts",
    "institutionKey": "futurelearn creative arts",
    "departmentId": "dept-3",
    "description": "Creative arts, media, and design courses from international universities and cultural institutions.",
    "learningUrl": "https://www.futurelearn.com/subjects/creative-arts-and-media-courses",
    "subjects": [
      "Creative Media",
      "Filmmaking",
      "Design",
      "Cultural Heritage"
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
    "id": "dept4-fao-elearning",
    "institutionKey": "fao elearning academy",
    "departmentId": "dept-4",
    "description": "Free multilingual e-learning courses from the UN Food and Agriculture Organization.",
    "learningUrl": "https://elearning.fao.org/",
    "subjects": [
      "Food Security",
      "Sustainable Agriculture",
      "Agribusiness",
      "Nutrition"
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
    "id": "dept4-access-agriculture",
    "institutionKey": "access agriculture",
    "departmentId": "dept-4",
    "description": "Farmer-to-farmer training videos and agroecology resources in local and international languages.",
    "learningUrl": "https://www.accessagriculture.org/",
    "subjects": [
      "Agroecology",
      "Crop Production",
      "Livestock",
      "Soil Health"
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
    "id": "dept4-agriculture-skills",
    "institutionKey": "agriculture skills",
    "departmentId": "dept-4",
    "description": "Agricultural skills and farming knowledge portal.",
    "learningUrl": "https://agricultureskills.net/",
    "subjects": [
      "Farming Practices",
      "Agribusiness",
      "Agricultural Skills"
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
    "id": "dept4-wageningen",
    "institutionKey": "wageningen university",
    "departmentId": "dept-4",
    "description": "Agricultural, food, and environmental sciences university offering research and online programs.",
    "learningUrl": "https://www.wur.nl/",
    "subjects": [
      "Agronomy",
      "Food Systems",
      "Agribusiness",
      "Plant Sciences"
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
    "id": "dept4-cgiar",
    "institutionKey": "cgiar",
    "departmentId": "dept-4",
    "description": "Global agricultural research partnership focused on food systems and climate resilience.",
    "learningUrl": "https://www.cgiar.org/",
    "subjects": [
      "Food Systems",
      "Climate-Smart Agriculture",
      "Crop Research",
      "Rural Development"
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
    "id": "dept4-ifad",
    "institutionKey": "ifad",
    "departmentId": "dept-4",
    "description": "International Fund for Agricultural Development resources on rural finance and smallholder farming.",
    "learningUrl": "https://www.ifad.org/",
    "subjects": [
      "Rural Development",
      "Smallholder Farming",
      "Agri-Finance",
      "Food Security"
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
    "id": "dept4-world-bank-olc",
    "institutionKey": "world bank open learning campus",
    "departmentId": "dept-4",
    "description": "Development learning platform covering agriculture, rural development, and food systems.",
    "learningUrl": "https://olc.worldbank.org/",
    "subjects": [
      "Agribusiness",
      "Rural Infrastructure",
      "Climate Resilience",
      "Development Policy"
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
    "id": "dept4-penn-state-extension",
    "institutionKey": "penn state extension",
    "departmentId": "dept-4",
    "description": "Research-based agricultural extension guides, workshops, and online courses.",
    "learningUrl": "https://extension.psu.edu/",
    "subjects": [
      "Agronomy",
      "Horticulture",
      "Livestock",
      "Farm Management"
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
    "id": "dept4-ucanr",
    "institutionKey": "uc agriculture and natural resources",
    "departmentId": "dept-4",
    "description": "University of California agricultural extension publications, pest management, and farming guides.",
    "learningUrl": "https://ucanr.edu/",
    "subjects": [
      "Sustainable Farming",
      "Pest Management",
      "Irrigation",
      "Natural Resources"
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
    "id": "dept4-cornell-small-farms",
    "institutionKey": "cornell small farms program",
    "departmentId": "dept-4",
    "description": "Online courses and practical guides for small-scale farmers and agricultural entrepreneurs.",
    "learningUrl": "https://smallfarms.cornell.edu/",
    "subjects": [
      "Small Farm Business",
      "Soil Health",
      "Crop Planning",
      "Livestock"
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
    "id": "dept4-futurelearn-agriculture",
    "institutionKey": "futurelearn agriculture",
    "departmentId": "dept-4",
    "description": "Online courses on sustainable food production, agriculture, and rural innovation.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Sustainable Agriculture",
      "Food Systems",
      "Agri-Tech"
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
    "id": "dept4-alison-agriculture",
    "institutionKey": "alison agriculture",
    "departmentId": "dept-4",
    "description": "Online courses in farming, agribusiness, and agricultural science.",
    "learningUrl": "https://alison.com/",
    "subjects": [
      "Farming",
      "Agribusiness",
      "Horticulture"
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
    "id": "dept5-openlearn-sport",
    "institutionKey": "openlearn sport & fitness",
    "departmentId": "dept-5",
    "description": "Free courses on sport, exercise, health, and coaching from The Open University.",
    "learningUrl": "https://www.open.edu/openlearn/health-sports-psychology",
    "subjects": [
      "Sports Coaching",
      "Exercise Science",
      "Fitness",
      "Sports Psychology"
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
    "id": "dept5-fifa-training-centre",
    "institutionKey": "fifa training centre",
    "departmentId": "dept-5",
    "description": "Official FIFA technical, coaching, and tactical football education resources.",
    "learningUrl": "https://www.fifatrainingcentre.com/",
    "subjects": [
      "Football Coaching",
      "Tactics",
      "Youth Development",
      "Goalkeeping"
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
    "id": "dept5-world-athletics",
    "institutionKey": "world athletics",
    "departmentId": "dept-5",
    "description": "Global governing body for track and field athletics, coaching, and officiating resources.",
    "learningUrl": "https://worldathletics.org/",
    "subjects": [
      "Track & Field",
      "Athletics Coaching",
      "Officiating"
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
    "id": "dept5-ioc",
    "institutionKey": "international olympic committee",
    "departmentId": "dept-5",
    "description": "Olympic movement portal with athlete education, sports governance, and coaching initiatives.",
    "learningUrl": "https://olympics.com/ioc",
    "subjects": [
      "Sports Governance",
      "Athlete Career",
      "Olympic Studies"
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
    "id": "dept5-uk-coaching",
    "institutionKey": "uk coaching",
    "departmentId": "dept-5",
    "description": "Coaching workshops, safeguarding, and practical sport leadership learning resources.",
    "learningUrl": "https://www.ukcoaching.org/",
    "subjects": [
      "Coaching Practice",
      "Safeguarding",
      "Athlete Wellbeing",
      "Leadership"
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
    "id": "dept5-england-football-learning",
    "institutionKey": "england football learning",
    "departmentId": "dept-5",
    "description": "Official FA football coaching, refereeing, and grassroots club development courses.",
    "learningUrl": "https://learn.englandfootball.com/",
    "subjects": [
      "Football Coaching",
      "Refereeing",
      "Safeguarding",
      "Medical"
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
    "id": "dept5-uefa-academy",
    "institutionKey": "uefa academy",
    "departmentId": "dept-5",
    "description": "UEFA education programs for football management, leadership, and coaching.",
    "learningUrl": "https://uefaacademy.com/",
    "subjects": [
      "Football Management",
      "Sports Law",
      "Coaching",
      "Leadership"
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
    "id": "dept5-coursera",
    "institutionKey": "coursera",
    "departmentId": "dept-5",
    "description": "Online courses in exercise physiology, sports nutrition, and athletic performance.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Exercise Science",
      "Sports Nutrition",
      "Coaching"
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
    "id": "dept5-edx",
    "institutionKey": "edx",
    "departmentId": "dept-5",
    "description": "University courses on sports science, biomechanics, and fitness.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Sports Science",
      "Biomechanics",
      "Nutrition"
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
    "id": "dept5-futurelearn",
    "institutionKey": "futurelearn",
    "departmentId": "dept-5",
    "description": "Online courses in sport management, coaching, and physical wellbeing.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Sport Management",
      "Physical Activity",
      "Wellbeing"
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
    "id": "dept5-openlearn-coaching",
    "institutionKey": "openlearn sport coaching & psychology",
    "departmentId": "dept-5",
    "description": "Free Open University modules on coaching principles and sports psychology.",
    "learningUrl": "https://www.open.edu/openlearn/",
    "subjects": [
      "Sports Coaching",
      "Sports Psychology",
      "Youth Sport"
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
    "id": "dept5-openlearning",
    "institutionKey": "openlearning",
    "departmentId": "dept-5",
    "description": "Social online learning platform hosting community and institutional courses.",
    "learningUrl": "https://www.openlearning.com/",
    "subjects": [
      "Fitness",
      "Coaching",
      "Community Learning"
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
    "id": "dept6-who-academy",
    "institutionKey": "who academy",
    "departmentId": "dept-6",
    "description": "World Health Organization lifelong learning center for health workers and global health professionals.",
    "learningUrl": "https://www.whoacademy.org/",
    "subjects": [
      "Public Health",
      "Health Emergencies",
      "Clinical Care",
      "Global Health"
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
    "id": "dept6-openwho",
    "institutionKey": "openwho",
    "departmentId": "dept-6",
    "description": "WHO interactive web-based platform offering free public health and outbreak response courses.",
    "learningUrl": "https://openwho.org/",
    "subjects": [
      "Epidemiology",
      "Infection Prevention",
      "Public Health",
      "Emergency Response"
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
    "id": "dept6-openlearn-health",
    "institutionKey": "openlearn health",
    "departmentId": "dept-6",
    "description": "Free courses in health, social care, and medical sciences from The Open University.",
    "learningUrl": "https://www.open.edu/openlearn/health-sports-psychology",
    "subjects": [
      "Health & Social Care",
      "Public Health",
      "Mental Health",
      "Anatomy"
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
    "id": "dept6-coursera-health",
    "institutionKey": "coursera health",
    "departmentId": "dept-6",
    "description": "University courses in public health, healthcare management, nutrition, and medical sciences.",
    "learningUrl": "https://www.coursera.org/browse/health",
    "subjects": [
      "Public Health",
      "Healthcare Management",
      "Nutrition",
      "Epidemiology"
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
    "id": "dept6-edx-health",
    "institutionKey": "edx health",
    "departmentId": "dept-6",
    "description": "Online health, medicine, and bioethics courses from leading medical schools.",
    "learningUrl": "https://www.edx.org/learn/health",
    "subjects": [
      "Global Health",
      "Medicine",
      "Bioethics",
      "Nutrition"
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
    "id": "dept6-futurelearn-health",
    "institutionKey": "futurelearn health",
    "departmentId": "dept-6",
    "description": "Healthcare, nursing, and medicine courses from UK and international universities.",
    "learningUrl": "https://www.futurelearn.com/subjects/healthcare-medicine-courses",
    "subjects": [
      "Nursing",
      "Public Health",
      "Clinical Practice",
      "Mental Health"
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
    "id": "dept6-alison-health",
    "institutionKey": "alison health",
    "departmentId": "dept-6",
    "description": "Self-paced courses in caregiving, nursing assistance, nutrition, and health literacy.",
    "learningUrl": "https://alison.com/courses/health",
    "subjects": [
      "Caregiving",
      "First Aid",
      "Nutrition",
      "Health Literacy"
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
    "id": "dept6-medlineplus",
    "institutionKey": "medlineplus",
    "departmentId": "dept-6",
    "description": "Trusted health information and medical encyclopedia from the U.S. National Library of Medicine.",
    "learningUrl": "https://medlineplus.gov/",
    "subjects": [
      "Medical Reference",
      "Anatomy",
      "Diseases & Conditions",
      "Wellness"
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
    "id": "dept6-khan-health",
    "institutionKey": "khan academy health & medicine",
    "departmentId": "dept-6",
    "description": "Free video lessons on human anatomy, physiology, and diseases.",
    "learningUrl": "https://www.khanacademy.org/science/health-and-medicine",
    "subjects": [
      "Anatomy",
      "Physiology",
      "Pathology",
      "Healthcare Systems"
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
    "id": "dept6-hms",
    "institutionKey": "harvard medical school",
    "departmentId": "dept-6",
    "description": "Harvard Medical School HMX online medical science courses for learners and professionals.",
    "learningUrl": "https://learn.hms.harvard.edu/",
    "subjects": [
      "Genetics",
      "Immunology",
      "Pharmacology",
      "Physiology"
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
    "id": "dept6-jhu",
    "institutionKey": "johns hopkins university",
    "departmentId": "dept-6",
    "description": "Johns Hopkins public health, epidemiology, and medical data science courses on Coursera.",
    "learningUrl": "https://www.coursera.org/johns-hopkins",
    "subjects": [
      "Epidemiology",
      "Public Health",
      "Biostatistics",
      "Health Informatics"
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
    "id": "dept6-unicef-agora",
    "institutionKey": "unicef agora",
    "departmentId": "dept-6",
    "description": "UNICEF global learning portal covering child health, nutrition, WASH, and humanitarian response.",
    "learningUrl": "https://agora.unicef.org/",
    "subjects": [
      "Child Health",
      "Nutrition",
      "WASH",
      "Immunization"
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
    "id": "dept7-openlearn-education",
    "institutionKey": "openlearn education",
    "departmentId": "dept-7",
    "description": "Free teacher development, inclusive education, and pedagogy courses from The Open University.",
    "learningUrl": "https://www.open.edu/openlearn/education-development",
    "subjects": [
      "Pedagogy",
      "Inclusive Education",
      "Child Development",
      "Assessment"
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
    "id": "dept7-unicef-agora",
    "institutionKey": "unicef agora",
    "departmentId": "dept-7",
    "description": "Free UNICEF courses on education in emergencies, early childhood learning, and inclusive schools.",
    "learningUrl": "https://agora.unicef.org/",
    "subjects": [
      "Early Childhood Education",
      "Education in Emergencies",
      "Inclusive Learning"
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
    "id": "dept7-unesco-education",
    "institutionKey": "unesco education",
    "departmentId": "dept-7",
    "description": "Global education policy, teacher capacity, and open educational resources from UNESCO.",
    "learningUrl": "https://www.unesco.org/en/education",
    "subjects": [
      "Education Policy",
      "ESD",
      "Teacher Development",
      "Literacy"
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
    "id": "dept7-british-council-teachingenglish",
    "institutionKey": "british council teachingenglish",
    "departmentId": "dept-7",
    "description": "Free professional development courses, lesson plans, and resources for English teachers.",
    "learningUrl": "https://www.teachingenglish.org.uk/",
    "subjects": [
      "English Teaching",
      "Classroom Management",
      "Lesson Planning",
      "Assessment"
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
    "id": "dept7-coursera-education",
    "institutionKey": "coursera education",
    "departmentId": "dept-7",
    "description": "Online courses in instructional design, TESOL, and higher education teaching.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Instructional Design",
      "TESOL",
      "EdTech",
      "Teaching"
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
    "id": "dept7-edx-education",
    "institutionKey": "edx education",
    "departmentId": "dept-7",
    "description": "University-led courses in learning science, curriculum design, and educational leadership.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Learning Science",
      "Curriculum Design",
      "Educational Leadership"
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
    "id": "dept7-futurelearn-teaching",
    "institutionKey": "futurelearn teaching",
    "departmentId": "dept-7",
    "description": "Continuing professional development courses for teachers and educators.",
    "learningUrl": "https://www.futurelearn.com/subjects/teaching-courses",
    "subjects": [
      "Classroom Practice",
      "STEM Teaching",
      "Online Teaching",
      "Special Education"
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
    "id": "dept7-alison-teaching",
    "institutionKey": "alison teaching",
    "departmentId": "dept-7",
    "description": "Self-paced courses in teaching methods, educational psychology, and academic skills.",
    "learningUrl": "https://alison.com/courses/teaching-and-academics",
    "subjects": [
      "Teaching Skills",
      "Educational Psychology",
      "Classroom Support"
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
    "id": "dept7-khan-academy",
    "institutionKey": "khan academy",
    "departmentId": "dept-7",
    "description": "Free foundational learning platform and teacher classroom tools across K-12 subjects.",
    "learningUrl": "https://www.khanacademy.org/",
    "subjects": [
      "Mathematics",
      "Science",
      "Humanities",
      "Teacher Tools"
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
    "id": "dept7-commonwealth-of-learning",
    "institutionKey": "commonwealth of learning",
    "departmentId": "dept-7",
    "description": "Open and distance learning initiatives supporting educators across Commonwealth nations.",
    "learningUrl": "https://www.col.org/",
    "subjects": [
      "Open Education",
      "Distance Learning",
      "Teacher Training",
      "TVET"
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
    "id": "dept7-european-school-education",
    "institutionKey": "european school education platform",
    "departmentId": "dept-7",
    "description": "Professional development courses, communities, and teaching materials for school educators.",
    "learningUrl": "https://school-education.ec.europa.eu/",
    "subjects": [
      "School Education",
      "Digital Pedagogy",
      "Inclusion"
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
    "id": "dept7-openlearn-create",
    "institutionKey": "openlearn create",
    "departmentId": "dept-7",
    "description": "Open educational platform for creating and taking free community and educator courses.",
    "learningUrl": "https://www.open.edu/openlearncreate/",
    "subjects": [
      "Open Educational Resources",
      "Course Authoring",
      "Community Teaching"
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
    "id": "dept8-un-ccelearn",
    "institutionKey": "un cc:e-learn",
    "departmentId": "dept-8",
    "description": "One UN Climate Change Learning Partnership offering free certified climate literacy courses.",
    "learningUrl": "https://unccelearn.org/",
    "subjects": [
      "Climate Change",
      "Green Economy",
      "Climate Finance",
      "Adaptation"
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
    "id": "dept8-unep",
    "institutionKey": "unep",
    "departmentId": "dept-8",
    "description": "UN Environment Programme resources on biodiversity, pollution, and environmental governance.",
    "learningUrl": "https://www.unep.org/",
    "subjects": [
      "Environmental Policy",
      "Biodiversity",
      "Circular Economy"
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
    "id": "dept8-fao-elearning",
    "institutionKey": "fao elearning academy",
    "departmentId": "dept-8",
    "description": "Free courses on climate-smart agriculture, forestry, land tenure, and sustainable ecosystems.",
    "learningUrl": "https://elearning.fao.org/",
    "subjects": [
      "Forestry",
      "Climate Resilience",
      "Sustainable Land Management"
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
    "id": "dept8-sdg-academy",
    "institutionKey": "sdg academy",
    "departmentId": "dept-8",
    "description": "Educational platform of the UN Sustainable Development Solutions Network.",
    "learningUrl": "https://sdgacademy.org/",
    "subjects": [
      "Sustainable Development",
      "Climate Action",
      "Urban Sustainability",
      "SDGs"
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
    "id": "dept8-openlearn-environment",
    "institutionKey": "openlearn environment",
    "departmentId": "dept-8",
    "description": "Free environmental science, ecology, and sustainability courses from The Open University.",
    "learningUrl": "https://www.open.edu/openlearn/nature-environment",
    "subjects": [
      "Ecology",
      "Conservation",
      "Climate Science",
      "Energy"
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
    "id": "dept8-coursera-environment",
    "institutionKey": "coursera environment",
    "departmentId": "dept-8",
    "description": "University courses on sustainability, renewable energy, and environmental management.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Sustainability",
      "Renewable Energy",
      "Environmental Science"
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
    "id": "dept8-edx-environment",
    "institutionKey": "edx environment",
    "departmentId": "dept-8",
    "description": "Online courses on environmental policy, clean energy, and sustainable development.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Clean Energy",
      "Environmental Policy",
      "Water Management"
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
    "id": "dept8-futurelearn-environment",
    "institutionKey": "futurelearn environment",
    "departmentId": "dept-8",
    "description": "Courses exploring nature, conservation, climate change, and sustainable living.",
    "learningUrl": "https://www.futurelearn.com/subjects/nature-environment-courses",
    "subjects": [
      "Nature & Conservation",
      "Climate Change",
      "Sustainability"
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
    "id": "dept8-alison-environment",
    "institutionKey": "alison environment",
    "departmentId": "dept-8",
    "description": "Self-paced courses in environmental management, renewable energy, and conservation.",
    "learningUrl": "https://alison.com/",
    "subjects": [
      "Environmental Management",
      "Solar Energy",
      "Waste Management"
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
    "id": "dept8-wwf",
    "institutionKey": "wwf",
    "departmentId": "dept-8",
    "description": "World Wildlife Fund conservation resources and environmental education initiatives.",
    "learningUrl": "https://www.worldwildlife.org/",
    "subjects": [
      "Wildlife Conservation",
      "Biodiversity",
      "Climate Action"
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
    "id": "dept8-natgeo-education",
    "institutionKey": "national geographic education",
    "departmentId": "dept-8",
    "description": "Free geography, conservation, and earth science educational resources.",
    "learningUrl": "https://education.nationalgeographic.org/",
    "subjects": [
      "Geography",
      "Earth Science",
      "Conservation",
      "Explorer Mindset"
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
    "id": "dept8-wageningen",
    "institutionKey": "wageningen university",
    "departmentId": "dept-8",
    "description": "Environmental sciences, sustainable food systems, and ecosystem research institution.",
    "learningUrl": "https://www.wur.nl/",
    "subjects": [
      "Environmental Science",
      "Sustainable Ecosystems",
      "Water & Climate"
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
    "id": "dept9-autodesk-learning",
    "institutionKey": "autodesk learning",
    "departmentId": "dept-9",
    "description": "Official Autodesk training for AutoCAD, Fusion, Inventor, and manufacturing design.",
    "learningUrl": "https://www.autodesk.com/learn",
    "subjects": [
      "AutoCAD",
      "Fusion 360",
      "Mechanical Design",
      "CAM"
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
    "id": "dept9-siemens-learning",
    "institutionKey": "siemens learning",
    "departmentId": "dept-9",
    "description": "Siemens Xcelerator Academy training for industrial software, automation, and engineering.",
    "learningUrl": "https://www.sw.siemens.com/en-US/siemens-xcelerator-academy/",
    "subjects": [
      "Industrial Automation",
      "CAD/CAE",
      "PLM",
      "Manufacturing"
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
    "id": "dept9-mit-ocw",
    "institutionKey": "mit opencourseware",
    "departmentId": "dept-9",
    "description": "Free MIT engineering lecture notes, problem sets, and exams across core engineering disciplines.",
    "learningUrl": "https://ocw.mit.edu/",
    "subjects": [
      "Mechanical Engineering",
      "Electrical Engineering",
      "Civil Engineering",
      "Materials Science"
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
    "id": "dept9-coursera-engineering",
    "institutionKey": "coursera engineering",
    "departmentId": "dept-9",
    "description": "University engineering courses in robotics, CAD, renewable energy, and systems engineering.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Robotics",
      "CAD",
      "Electrical Engineering",
      "Systems Engineering"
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
    "id": "dept9-edx-engineering",
    "institutionKey": "edx engineering",
    "departmentId": "dept-9",
    "description": "Online engineering programs from leading technical universities worldwide.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Mechanical Engineering",
      "Civil Engineering",
      "Aerospace",
      "Manufacturing"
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
    "id": "dept9-alison-engineering",
    "institutionKey": "alison engineering",
    "departmentId": "dept-9",
    "description": "Self-paced courses in mechanical, electrical, and manufacturing engineering basics.",
    "learningUrl": "https://alison.com/courses/engineering",
    "subjects": [
      "Electrical Engineering",
      "Mechanical Basics",
      "Quality Control"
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
    "id": "dept9-openlearn-engineering",
    "institutionKey": "openlearn engineering",
    "departmentId": "dept-9",
    "description": "Free introductory engineering and design courses from The Open University.",
    "learningUrl": "https://www.open.edu/openlearn/",
    "subjects": [
      "Engineering Design",
      "Materials",
      "Energy Systems"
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
    "id": "dept9-unido",
    "institutionKey": "unido",
    "departmentId": "dept-9",
    "description": "UNIDO Knowledge Hub for sustainable industrial development, quality infrastructure, and manufacturing.",
    "learningUrl": "https://hub.unido.org/",
    "subjects": [
      "Industrial Development",
      "Quality Infrastructure",
      "Green Manufacturing"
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
    "id": "dept9-nccer",
    "institutionKey": "nccer",
    "departmentId": "dept-9",
    "description": "Industry-recognized craft and industrial skills training curricula.",
    "learningUrl": "https://www.nccer.org/",
    "subjects": [
      "Industrial Maintenance",
      "Welding",
      "Pipefitting",
      "Safety"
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
    "id": "dept9-futurelearn-engineering",
    "institutionKey": "futurelearn engineering",
    "departmentId": "dept-9",
    "description": "Online engineering and technology courses from international universities.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Engineering",
      "Automation",
      "Infrastructure"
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
    "id": "dept9-khan-academy",
    "institutionKey": "khan academy",
    "departmentId": "dept-9",
    "description": "Free foundational math, physics, and electrical engineering lessons.",
    "learningUrl": "https://www.khanacademy.org/",
    "subjects": [
      "Calculus",
      "Physics",
      "Electrical Engineering",
      "Statics"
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
    "id": "dept9-dassault-systemes",
    "institutionKey": "dassault systèmes",
    "departmentId": "dept-9",
    "description": "3DEXPERIENCE Edu learning portal for SOLIDWORKS, CATIA, and simulation engineering.",
    "learningUrl": "https://www.3ds.com/edu",
    "subjects": [
      "SOLIDWORKS",
      "CATIA",
      "3D Simulation",
      "Product Design"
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
    "id": "dept10-acca-learning",
    "institutionKey": "acca learning",
    "departmentId": "dept-10",
    "description": "Global professional accountancy body offering accounting, audit, and financial management qualifications.",
    "learningUrl": "https://www.accaglobal.com/",
    "subjects": [
      "Financial Accounting",
      "Management Accounting",
      "Audit",
      "Taxation"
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
    "id": "dept10-acca",
    "institutionKey": "acca",
    "departmentId": "dept-10",
    "description": "Association of Chartered Certified Accountants global resources and qualification pathways.",
    "learningUrl": "https://www.accaglobal.com/",
    "subjects": [
      "Chartered Accountancy",
      "Corporate Reporting",
      "Ethics"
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
    "id": "dept10-openlearn-money",
    "institutionKey": "openlearn money & management",
    "departmentId": "dept-10",
    "description": "Free personal finance, accounting, and economics courses from The Open University.",
    "learningUrl": "https://www.open.edu/openlearn/money-business",
    "subjects": [
      "Personal Finance",
      "Bookkeeping",
      "Economics",
      "Budgeting"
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
    "id": "dept10-khan-economics",
    "institutionKey": "khan academy economics & finance",
    "departmentId": "dept-10",
    "description": "Free lessons in microeconomics, macroeconomics, banking, and capital markets.",
    "learningUrl": "https://www.khanacademy.org/economics-finance-domain",
    "subjects": [
      "Microeconomics",
      "Macroeconomics",
      "Finance & Capital Markets"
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
    "id": "dept10-coursera-finance",
    "institutionKey": "coursera finance",
    "departmentId": "dept-10",
    "description": "University courses in corporate finance, financial markets, and accounting.",
    "learningUrl": "https://www.coursera.org/browse/business/finance",
    "subjects": [
      "Corporate Finance",
      "Financial Markets",
      "Accounting",
      "Valuation"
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
    "id": "dept10-edx-finance",
    "institutionKey": "edx finance",
    "departmentId": "dept-10",
    "description": "Online finance, fintech, and economics programs from top business schools.",
    "learningUrl": "https://www.edx.org/learn/finance",
    "subjects": [
      "FinTech",
      "Corporate Finance",
      "Accounting",
      "Economics"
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
    "id": "dept10-alison-finance",
    "institutionKey": "alison finance",
    "departmentId": "dept-10",
    "description": "Self-paced courses in bookkeeping, financial accounting, and personal finance.",
    "learningUrl": "https://alison.com/courses/finance",
    "subjects": [
      "Bookkeeping",
      "Accounting",
      "Financial Literacy"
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
    "id": "dept10-cfi",
    "institutionKey": "corporate finance institute",
    "departmentId": "dept-10",
    "description": "Financial modeling, valuation, Excel, and corporate finance career training.",
    "learningUrl": "https://corporatefinanceinstitute.com/",
    "subjects": [
      "Financial Modeling",
      "Valuation",
      "Excel for Finance",
      "Banking"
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
    "id": "dept10-cfa-institute",
    "institutionKey": "cfa institute",
    "departmentId": "dept-10",
    "description": "Global investment management credentials and financial ethics education.",
    "learningUrl": "https://www.cfainstitute.org/",
    "subjects": [
      "Investment Management",
      "Portfolio Analysis",
      "Financial Ethics"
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
    "id": "dept10-world-bank-olc",
    "institutionKey": "world bank open learning campus",
    "departmentId": "dept-10",
    "description": "Free development economics, public finance, and financial inclusion courses.",
    "learningUrl": "https://olc.worldbank.org/",
    "subjects": [
      "Development Economics",
      "Public Finance",
      "Financial Inclusion"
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
    "id": "dept10-imf-training",
    "institutionKey": "imf training",
    "departmentId": "dept-10",
    "description": "International Monetary Fund capacity development and macroeconomic policy courses.",
    "learningUrl": "https://www.imf.org/en/Capacity-Development/Training",
    "subjects": [
      "Macroeconomics",
      "Fiscal Policy",
      "Monetary Policy",
      "Public Debt"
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
    "id": "dept10-futurelearn",
    "institutionKey": "futurelearn",
    "departmentId": "dept-10",
    "description": "Online courses in finance, accounting, and global economics.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Finance",
      "Accounting",
      "Economics"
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
    "id": "dept11-un-tourism",
    "institutionKey": "un tourism",
    "departmentId": "dept-11",
    "description": "United Nations World Tourism Organization portal for global tourism insights and initiatives.",
    "learningUrl": "https://www.unwto.org/",
    "subjects": [
      "Sustainable Tourism",
      "Tourism Policy",
      "Destination Management"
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
    "id": "dept11-typsy",
    "institutionKey": "typsy",
    "departmentId": "dept-11",
    "description": "Bite-sized video training platform for hospitality, hotel, and food service professionals.",
    "learningUrl": "https://www.typsy.com/",
    "subjects": [
      "Hospitality Service",
      "Culinary Skills",
      "Beverage Service",
      "Hotel Operations"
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
    "id": "dept11-ehl",
    "institutionKey": "ehl",
    "departmentId": "dept-11",
    "description": "Swiss hospitality management school offering hospitality and luxury business programs.",
    "learningUrl": "https://www.ehl.edu/",
    "subjects": [
      "Hospitality Management",
      "Hotel Administration",
      "Customer Experience"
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
    "id": "dept11-cothm",
    "institutionKey": "cothm",
    "departmentId": "dept-11",
    "description": "College of Tourism & Hotel Management offering hospitality and culinary programs.",
    "learningUrl": "https://www.cothm.edu.pk/",
    "subjects": [
      "Hotel Management",
      "Culinary Arts",
      "Travel & Tourism"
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
    "id": "dept11-ahlei",
    "institutionKey": "ahlei",
    "departmentId": "dept-11",
    "description": "American Hotel & Lodging Educational Institute hospitality training and certifications.",
    "learningUrl": "https://ahlei.org/",
    "subjects": [
      "Hotel Operations",
      "Front Office",
      "Hospitality Supervision"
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
    "id": "dept11-worldchefs-academy",
    "institutionKey": "worldchefs academy",
    "departmentId": "dept-11",
    "description": "Free foundational culinary training app and online curriculum from Worldchefs.",
    "learningUrl": "https://worldchefsacademy.com/",
    "subjects": [
      "Culinary Foundations",
      "Food Safety",
      "Kitchen Operations"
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
    "id": "dept11-futurelearn",
    "institutionKey": "futurelearn",
    "departmentId": "dept-11",
    "description": "Online courses in hospitality, tourism management, and food studies.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Tourism",
      "Hospitality",
      "Food Science"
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
    "id": "dept11-coursera",
    "institutionKey": "coursera",
    "departmentId": "dept-11",
    "description": "University courses on hospitality management, event planning, and tourism.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Hospitality Management",
      "Event Management",
      "Service Design"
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
    "id": "dept11-edx",
    "institutionKey": "edx",
    "departmentId": "dept-11",
    "description": "Online hospitality, tourism, and culinary science courses.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Hospitality",
      "Tourism",
      "Food & Culture"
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
    "id": "dept11-alison-hospitality",
    "institutionKey": "alison hospitality",
    "departmentId": "dept-11",
    "description": "Self-paced courses in hotel management, tourism, and food safety.",
    "learningUrl": "https://alison.com/courses/hospitality",
    "subjects": [
      "Hotel Management",
      "Tourism",
      "Food Hygiene",
      "Customer Service"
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
    "id": "dept11-giz-eacademy",
    "institutionKey": "giz eacademy",
    "departmentId": "dept-11",
    "description": "German development agency resources supporting vocational and sustainable tourism skills.",
    "learningUrl": "https://www.giz.de/",
    "subjects": [
      "Sustainable Tourism",
      "Vocational Skills",
      "Local Development"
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
    "id": "dept11-un-tourism-academy",
    "institutionKey": "un tourism online academy",
    "departmentId": "dept-11",
    "description": "Official UN Tourism online learning platform for tourism and hospitality professionals.",
    "learningUrl": "https://www.unwto.org/tourism-online-academy",
    "subjects": [
      "Tourism Management",
      "Digital Tourism",
      "Hospitality"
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
    "id": "dept12-nccer",
    "institutionKey": "nccer",
    "departmentId": "dept-12",
    "description": "Standardized construction and maintenance craft training curricula.",
    "learningUrl": "https://www.nccer.org/",
    "subjects": [
      "Carpentry",
      "Electrical",
      "Plumbing",
      "Construction Safety"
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
    "id": "dept12-autodesk-construction",
    "institutionKey": "autodesk construction learning",
    "departmentId": "dept-12",
    "description": "Official Autodesk learning resources for BIM, Revit, and construction management.",
    "learningUrl": "https://www.autodesk.com/learn",
    "subjects": [
      "BIM",
      "Revit",
      "Construction Management",
      "Drafting"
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
    "id": "dept12-alison-construction",
    "institutionKey": "alison construction",
    "departmentId": "dept-12",
    "description": "Online courses in construction management, site safety, and building trades.",
    "learningUrl": "https://alison.com/courses/engineering-and-construction",
    "subjects": [
      "Construction Safety",
      "Site Management",
      "Building Trades"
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
    "id": "dept12-coursera",
    "institutionKey": "coursera",
    "departmentId": "dept-12",
    "description": "University courses in construction project management, scheduling, and civil engineering.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Construction Management",
      "Project Scheduling",
      "Cost Estimation"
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
    "id": "dept12-edx",
    "institutionKey": "edx",
    "departmentId": "dept-12",
    "description": "Online courses in sustainable building, structural design, and infrastructure.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Green Building",
      "Structural Engineering",
      "Infrastructure"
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
    "id": "dept12-futurelearn",
    "institutionKey": "futurelearn",
    "departmentId": "dept-12",
    "description": "Courses in architecture, construction project management, and urban development.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Architecture",
      "Built Environment",
      "Project Management"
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
    "id": "dept12-osha-training",
    "institutionKey": "osha training",
    "departmentId": "dept-12",
    "description": "Occupational Safety and Health Administration workplace and construction safety resources.",
    "learningUrl": "https://www.osha.gov/training",
    "subjects": [
      "Workplace Safety",
      "Hazard Recognition",
      "Construction Compliance"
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
    "id": "dept12-ibm-skillsbuild",
    "institutionKey": "ibm skillsbuild",
    "departmentId": "dept-12",
    "description": "Free digital literacy, project readiness, and career skills for trade and technical learners.",
    "learningUrl": "https://skillsbuild.org/",
    "subjects": [
      "Workplace Readiness",
      "Project Management",
      "Digital Literacy"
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
    "id": "dept12-openlearn",
    "institutionKey": "openlearn",
    "departmentId": "dept-12",
    "description": "Free Open University courses on design, engineering basics, and workplace skills.",
    "learningUrl": "https://www.open.edu/openlearn/",
    "subjects": [
      "Design & Innovation",
      "Energy",
      "Project Skills"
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
    "id": "dept12-build-uk",
    "institutionKey": "build uk",
    "departmentId": "dept-12",
    "description": "UK construction industry organization providing sector standards and careers information.",
    "learningUrl": "https://www.builduk.org/",
    "subjects": [
      "Construction Industry",
      "Safety Standards",
      "Careers in Construction"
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
    "id": "dept12-worldskills",
    "institutionKey": "worldskills",
    "departmentId": "dept-12",
    "description": "Global organization promoting vocational education, skilled trades, and occupational standards.",
    "learningUrl": "https://worldskills.org/",
    "subjects": [
      "Skilled Trades",
      "Vocational Excellence",
      "Occupational Standards"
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
    "id": "dept12-unido",
    "institutionKey": "unido",
    "departmentId": "dept-12",
    "description": "UNIDO Knowledge Hub supporting vocational skills and sustainable industrial trades.",
    "learningUrl": "https://hub.unido.org/",
    "subjects": [
      "TVET",
      "Green Construction",
      "Industrial Skills"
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
    "id": "dept13-coursera-law",
    "institutionKey": "coursera law",
    "departmentId": "dept-13",
    "description": "University courses in constitutional law, international law, and public policy.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "International Law",
      "Public Policy",
      "Contract Law"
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
    "id": "dept13-edx-law",
    "institutionKey": "edx law",
    "departmentId": "dept-13",
    "description": "Online courses in human rights, contract law, and government.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Human Rights",
      "Governance",
      "Legal Studies"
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
    "id": "dept13-openlearn-law",
    "institutionKey": "openlearn law",
    "departmentId": "dept-13",
    "description": "Free courses in law, politics, society, and justice from The Open University.",
    "learningUrl": "https://www.open.edu/openlearn/society-politics-law",
    "subjects": [
      "Legal Systems",
      "Human Rights",
      "Politics",
      "Public Service"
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
    "id": "dept13-harvard-online",
    "institutionKey": "harvard online",
    "departmentId": "dept-13",
    "description": "Harvard courses on justice, constitutional law, and public leadership.",
    "learningUrl": "https://pll.harvard.edu/",
    "subjects": [
      "Justice",
      "Public Leadership",
      "Government"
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
    "id": "dept13-yale-open-courses",
    "institutionKey": "yale open courses",
    "departmentId": "dept-13",
    "description": "Free recorded Yale lectures on political philosophy, moral foundations, and law.",
    "learningUrl": "https://oyc.yale.edu/",
    "subjects": [
      "Political Philosophy",
      "Ethics",
      "Governance"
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
    "id": "dept13-un-academic-impact",
    "institutionKey": "un academic impact",
    "departmentId": "dept-13",
    "description": "United Nations initiative connecting higher education institutions with global public service goals.",
    "learningUrl": "https://www.un.org/en/academic-impact",
    "subjects": [
      "Global Governance",
      "SDGs",
      "International Cooperation"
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
    "id": "dept13-ohchr",
    "institutionKey": "un human rights / ohchr",
    "departmentId": "dept-13",
    "description": "Office of the High Commissioner for Human Rights resources and international frameworks.",
    "learningUrl": "https://www.ohchr.org/",
    "subjects": [
      "Human Rights Law",
      "International Treaties",
      "Advocacy"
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
    "id": "dept13-icrc",
    "institutionKey": "icrc",
    "departmentId": "dept-13",
    "description": "International Committee of the Red Cross resources on international humanitarian law.",
    "learningUrl": "https://www.icrc.org/",
    "subjects": [
      "Humanitarian Law",
      "Conflict Protection",
      "Humanitarian Action"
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
    "id": "dept13-unitar",
    "institutionKey": "unitar",
    "departmentId": "dept-13",
    "description": "UN Institute for Training and Research offering courses in diplomacy, law, and governance.",
    "learningUrl": "https://unitar.org/",
    "subjects": [
      "Diplomacy",
      "International Law",
      "Public Governance",
      "Peacekeeping"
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
    "id": "dept13-unesco",
    "institutionKey": "unesco open learning",
    "departmentId": "dept-13",
    "description": "UNESCO resources on civic education, rule of law, and global citizenship.",
    "learningUrl": "https://www.unesco.org/",
    "subjects": [
      "Global Citizenship",
      "Civic Education",
      "Public Policy"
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
    "id": "dept13-futurelearn-law",
    "institutionKey": "futurelearn law",
    "departmentId": "dept-13",
    "description": "Online courses in criminal justice, legal systems, and human rights.",
    "learningUrl": "https://www.futurelearn.com/subjects/law-courses",
    "subjects": [
      "Criminal Justice",
      "Legal Studies",
      "Human Rights"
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
    "id": "dept13-alison",
    "institutionKey": "alison",
    "departmentId": "dept-13",
    "description": "Self-paced courses in legal studies, paralegal skills, and public administration.",
    "learningUrl": "https://alison.com/",
    "subjects": [
      "Legal Studies",
      "Paralegal Basics",
      "Public Administration"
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
    "id": "dept14-mit-ocw",
    "institutionKey": "mit opencourseware",
    "departmentId": "dept-14",
    "description": "Open MIT course materials across physics, biology, chemistry, and mathematics.",
    "learningUrl": "https://ocw.mit.edu/",
    "subjects": [
      "Physics",
      "Biology",
      "Chemistry",
      "Mathematics"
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
    "id": "dept14-khan-science",
    "institutionKey": "khan academy science",
    "departmentId": "dept-14",
    "description": "Free interactive lessons in physics, chemistry, biology, and cosmology.",
    "learningUrl": "https://www.khanacademy.org/science",
    "subjects": [
      "Physics",
      "Chemistry",
      "Biology",
      "Cosmology"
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
    "id": "dept14-nasa-learning",
    "institutionKey": "nasa learning resources",
    "departmentId": "dept-14",
    "description": "STEM educational resources, space science activities, and earth observation materials from NASA.",
    "learningUrl": "https://www.nasa.gov/learning-resources/",
    "subjects": [
      "Space Science",
      "Astronomy",
      "Earth Science",
      "STEM"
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
    "id": "dept14-cern",
    "institutionKey": "cern",
    "departmentId": "dept-14",
    "description": "European Organization for Nuclear Research educational resources on particle physics.",
    "learningUrl": "https://home.cern/",
    "subjects": [
      "Particle Physics",
      "Accelerators",
      "Scientific Research"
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
    "id": "dept14-openlearn-science",
    "institutionKey": "openlearn science",
    "departmentId": "dept-14",
    "description": "Free science, mathematics, and technology courses from The Open University.",
    "learningUrl": "https://www.open.edu/openlearn/science-maths-technology",
    "subjects": [
      "Natural Sciences",
      "Mathematics",
      "Astronomy",
      "Geology"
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
    "id": "dept14-coursera-science",
    "institutionKey": "coursera science",
    "departmentId": "dept-14",
    "description": "University science courses in genetics, astronomy, and research methods.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Genetics",
      "Astronomy",
      "Research Methods"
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
    "id": "dept14-edx-science",
    "institutionKey": "edx science",
    "departmentId": "dept-14",
    "description": "Online university courses in life sciences, physics, and data analysis.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Life Sciences",
      "Physics",
      "Chemistry"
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
    "id": "dept14-futurelearn-science",
    "institutionKey": "futurelearn science",
    "departmentId": "dept-14",
    "description": "Online science and research courses from universities and research institutes.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Genomics",
      "Earth Sciences",
      "Scientific Research"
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
    "id": "dept14-alison-science",
    "institutionKey": "alison science",
    "departmentId": "dept-14",
    "description": "Self-paced introductory courses in biology, chemistry, physics, and statistics.",
    "learningUrl": "https://alison.com/",
    "subjects": [
      "Biology",
      "Chemistry",
      "Physics",
      "Statistics"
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
    "id": "dept14-unesco",
    "institutionKey": "unesco open learning",
    "departmentId": "dept-14",
    "description": "UNESCO open science initiatives and global STEM education resources.",
    "learningUrl": "https://www.unesco.org/",
    "subjects": [
      "Open Science",
      "STEM",
      "Research Policy"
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
    "id": "dept14-nptel",
    "institutionKey": "nptel",
    "departmentId": "dept-14",
    "description": "National Programme on Technology Enhanced Learning offering free IIT/IISc science and engineering courses.",
    "learningUrl": "https://nptel.ac.in/",
    "subjects": [
      "Physics",
      "Chemistry",
      "Biotechnology",
      "Mathematics"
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
    "id": "dept14-yale-open-courses",
    "institutionKey": "yale open courses",
    "departmentId": "dept-14",
    "description": "Free Yale science lectures covering astronomy, physics, and biomedical engineering.",
    "learningUrl": "https://oyc.yale.edu/",
    "subjects": [
      "Astronomy",
      "Physics",
      "Biomedical Engineering"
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
    "id": "dept15-unesco-ci",
    "institutionKey": "unesco communication & information",
    "departmentId": "dept-15",
    "description": "UNESCO resources on media literacy, press freedom, and journalism education.",
    "learningUrl": "https://www.unesco.org/en/communication-information",
    "subjects": [
      "Media Literacy",
      "Journalism Ethics",
      "Information Access"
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
    "id": "dept15-thomson-foundation",
    "institutionKey": "thomson foundation journalism now",
    "departmentId": "dept-15",
    "description": "Online journalism training for reporters, editors, and digital storytellers.",
    "learningUrl": "https://www.thomsonfoundation.org/",
    "subjects": [
      "Mobile Journalism",
      "Investigative Reporting",
      "Media Ethics"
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
    "id": "dept15-knight-center",
    "institutionKey": "knight center for journalism",
    "departmentId": "dept-15",
    "description": "MOOCs and self-directed courses for journalists worldwide.",
    "learningUrl": "https://journalismcourses.org/",
    "subjects": [
      "Data Journalism",
      "Digital Storytelling",
      "Fact-Checking"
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
    "id": "dept15-bbc-academy",
    "institutionKey": "bbc academy",
    "departmentId": "dept-15",
    "description": "BBC editorial guides, broadcast journalism skills, and production training resources.",
    "learningUrl": "https://www.bbc.co.uk/academy",
    "subjects": [
      "Broadcast Journalism",
      "Video Production",
      "Editorial Standards"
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
    "id": "dept15-coursera",
    "institutionKey": "coursera",
    "departmentId": "dept-15",
    "description": "University courses in journalism, strategic communication, and public relations.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Journalism",
      "Public Relations",
      "Strategic Communication"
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
    "id": "dept15-edx",
    "institutionKey": "edx",
    "departmentId": "dept-15",
    "description": "Online courses in media studies, communication, and digital storytelling.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Media Studies",
      "Communication",
      "Digital Media"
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
    "id": "dept15-google-news-initiative",
    "institutionKey": "google news initiative training",
    "departmentId": "dept-15",
    "description": "Free digital journalism tools, verification, and data reporting lessons from Google.",
    "learningUrl": "https://newsinitiative.withgoogle.com/",
    "subjects": [
      "Digital Verification",
      "Data Journalism",
      "Audience Engagement"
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
    "id": "dept15-poynter",
    "institutionKey": "poynter",
    "departmentId": "dept-15",
    "description": "Journalism training institute offering courses on reporting, editing, and fact-checking.",
    "learningUrl": "https://www.poynter.org/",
    "subjects": [
      "Reporting",
      "Editing",
      "Fact-Checking",
      "Media Leadership"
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
    "id": "dept15-dw-akademie",
    "institutionKey": "dw akademie",
    "departmentId": "dept-15",
    "description": "Deutsche Welle international media development and journalism training center.",
    "learningUrl": "https://akademie.dw.com/",
    "subjects": [
      "Media Development",
      "Radio & TV",
      "Digital Journalism"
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
    "id": "dept15-unesco",
    "institutionKey": "unesco open learning",
    "departmentId": "dept-15",
    "description": "UNESCO educational materials on media and information literacy.",
    "learningUrl": "https://www.unesco.org/",
    "subjects": [
      "Media Literacy",
      "Freedom of Expression"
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
    "id": "dept15-futurelearn",
    "institutionKey": "futurelearn",
    "departmentId": "dept-15",
    "description": "Online courses in digital media, journalism, and corporate communications.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Journalism",
      "Digital Storytelling",
      "Communication"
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
    "id": "dept15-hubspot-academy",
    "institutionKey": "hubspot academy",
    "departmentId": "dept-15",
    "description": "Free courses in content strategy, social media communication, and digital PR.",
    "learningUrl": "https://academy.hubspot.com/",
    "subjects": [
      "Content Strategy",
      "Social Media",
      "Digital PR"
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
    "id": "dept16-duolingo",
    "institutionKey": "duolingo",
    "departmentId": "dept-16",
    "description": "Interactive language learning platform with bite-sized lessons across 40+ languages.",
    "learningUrl": "https://www.duolingo.com/",
    "subjects": [
      "English",
      "French",
      "Spanish",
      "Portuguese",
      "Swahili"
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
    "id": "dept16-bbc-languages",
    "institutionKey": "bbc languages",
    "departmentId": "dept-16",
    "description": "Archived BBC free language guides and phrasebooks across dozens of languages.",
    "learningUrl": "https://www.bbc.co.uk/languages/",
    "subjects": [
      "French",
      "Spanish",
      "German",
      "Cultural Phrases"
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
    "id": "dept16-ou-languages",
    "institutionKey": "open university language courses",
    "departmentId": "dept-16",
    "description": "Free introductory language and intercultural communication courses from OpenLearn.",
    "learningUrl": "https://www.open.edu/openlearn/languages",
    "subjects": [
      "French",
      "German",
      "Spanish",
      "Chinese",
      "Intercultural Skills"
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
    "id": "dept16-goethe-institut",
    "institutionKey": "goethe-institut",
    "departmentId": "dept-16",
    "description": "Official German cultural institute offering German language courses and cultural programs.",
    "learningUrl": "https://www.goethe.de/",
    "subjects": [
      "German Language",
      "German Culture",
      "Language Exams"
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
    "id": "dept16-instituto-cervantes",
    "institutionKey": "instituto cervantes",
    "departmentId": "dept-16",
    "description": "Official institution dedicated to Spanish language learning and Hispanic culture.",
    "learningUrl": "https://www.cervantes.es/",
    "subjects": [
      "Spanish Language",
      "Hispanic Culture",
      "DELE Prep"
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
    "id": "dept16-alliance-francaise",
    "institutionKey": "alliance française",
    "departmentId": "dept-16",
    "description": "International network promoting French language and francophone cultures.",
    "learningUrl": "https://www.alliancefr.org/",
    "subjects": [
      "French Language",
      "Francophone Culture",
      "DELF/DALF"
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
    "id": "dept16-british-council-english",
    "institutionKey": "british council learn english",
    "departmentId": "dept-16",
    "description": "Free English grammar, vocabulary, listening, and business English resources.",
    "learningUrl": "https://learnenglish.britishcouncil.org/",
    "subjects": [
      "English Grammar",
      "Business English",
      "Speaking & Listening"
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
    "id": "dept16-openlearn-languages",
    "institutionKey": "openlearn languages",
    "departmentId": "dept-16",
    "description": "Free self-paced language and translation courses on OpenLearn.",
    "learningUrl": "https://www.open.edu/openlearn/languages",
    "subjects": [
      "Modern Languages",
      "Translation",
      "Communication"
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
    "id": "dept16-unesco",
    "institutionKey": "unesco open learning",
    "departmentId": "dept-16",
    "description": "UNESCO resources on multilingualism, indigenous languages, and intercultural dialogue.",
    "learningUrl": "https://www.unesco.org/",
    "subjects": [
      "Multilingualism",
      "Cultural Heritage",
      "Intercultural Dialogue"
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
    "id": "dept16-coursera-languages",
    "institutionKey": "coursera languages",
    "departmentId": "dept-16",
    "description": "University language, business English, and cross-cultural communication courses.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Business English",
      "Chinese",
      "Korean",
      "Communication"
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
    "id": "dept16-futurelearn-languages",
    "institutionKey": "futurelearn languages",
    "departmentId": "dept-16",
    "description": "Online language and culture courses from international universities.",
    "learningUrl": "https://www.futurelearn.com/subjects/language-courses",
    "subjects": [
      "English",
      "Spanish",
      "Italian",
      "Intercultural Communication"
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
    "id": "dept16-alison-languages",
    "institutionKey": "alison languages",
    "departmentId": "dept-16",
    "description": "Self-paced courses in English, French, Spanish, German, and workplace communication.",
    "learningUrl": "https://alison.com/courses/language",
    "subjects": [
      "English",
      "French",
      "Spanish",
      "German"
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
    "id": "dept17-sweep-academy",
    "institutionKey": "sweep academy",
    "departmentId": "dept-17",
    "description": "Learning platform focused on social work, youth empowerment, and community programs.",
    "learningUrl": "https://sweep.academy/",
    "subjects": [
      "Community Development",
      "Social Work",
      "Youth Empowerment"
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
    "id": "dept17-sacap",
    "institutionKey": "sacap",
    "departmentId": "dept-17",
    "description": "South African College of Applied Psychology offering applied social science and counselling programs.",
    "learningUrl": "https://www.sacap.edu.za/",
    "subjects": [
      "Social Work",
      "Applied Psychology",
      "Community Leadership"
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
    "id": "dept17-zimbabwe-open-university",
    "institutionKey": "zimbabwe open university",
    "departmentId": "dept-17",
    "description": "Open and distance learning university in Southern Africa offering social sciences and development studies.",
    "learningUrl": "https://www.zou.ac.zw/",
    "subjects": [
      "Social Work",
      "Development Studies",
      "Community Health"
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
    "id": "dept17-uwezo-college",
    "institutionKey": "uwezo college",
    "departmentId": "dept-17",
    "description": "East African vocational and community development training institution.",
    "learningUrl": "https://uwezocollege.ac.tz/",
    "subjects": [
      "Community Development",
      "Social Services",
      "Vocational Training"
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
    "id": "dept17-unicef-agora",
    "institutionKey": "unicef agora",
    "departmentId": "dept-17",
    "description": "Free UNICEF courses on child protection, social policy, and community engagement.",
    "learningUrl": "https://agora.unicef.org/",
    "subjects": [
      "Child Protection",
      "Social Policy",
      "Community Engagement"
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
    "id": "dept17-un-women-training",
    "institutionKey": "un women training centre",
    "departmentId": "dept-17",
    "description": "Global learning hub for gender equality, women’s empowerment, and inclusive development.",
    "learningUrl": "https://trainingcentre.unwomen.org/",
    "subjects": [
      "Gender Equality",
      "Women’s Empowerment",
      "Social Inclusion"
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
    "id": "dept17-unitar",
    "institutionKey": "unitar",
    "departmentId": "dept-17",
    "description": "UN training courses in sustainable development, peacebuilding, and community resilience.",
    "learningUrl": "https://unitar.org/",
    "subjects": [
      "Peacebuilding",
      "Community Resilience",
      "Social Development"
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
    "id": "dept17-openlearn",
    "institutionKey": "openlearn",
    "departmentId": "dept-17",
    "description": "Free Open University courses in social care, community leadership, and sociology.",
    "learningUrl": "https://www.open.edu/openlearn/",
    "subjects": [
      "Social Care",
      "Sociology",
      "Youth Work"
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
    "id": "dept17-coursera",
    "institutionKey": "coursera",
    "departmentId": "dept-17",
    "description": "University courses in social work, nonprofit management, and public health.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Social Work",
      "Nonprofit Management",
      "Community Health"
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
    "id": "dept17-edx",
    "institutionKey": "edx",
    "departmentId": "dept-17",
    "description": "Online courses in social impact, humanitarian response, and community development.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Social Impact",
      "Humanitarian Action",
      "Development"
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
    "id": "dept17-futurelearn",
    "institutionKey": "futurelearn",
    "departmentId": "dept-17",
    "description": "Online courses in social work, safeguarding, and community leadership.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Social Work",
      "Safeguarding",
      "Community Development"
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
    "id": "dept17-lutsha-institute",
    "institutionKey": "lutsha institute",
    "departmentId": "dept-17",
    "description": "Community and vocational skills institute.",
    "learningUrl": "https://lutshainstitute.org/",
    "subjects": [
      "Community Skills",
      "Youth Development"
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
    "id": "dept18-yale-open-courses",
    "institutionKey": "yale open courses",
    "departmentId": "dept-18",
    "description": "Free Yale University psychology lectures including Introduction to Psychology.",
    "learningUrl": "https://oyc.yale.edu/",
    "subjects": [
      "Introduction to Psychology",
      "Cognitive Science",
      "Behavioral Science"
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
    "id": "dept18-openlearn-psychology",
    "institutionKey": "openlearn psychology",
    "departmentId": "dept-18",
    "description": "Free psychology, mental health, and human behaviour courses from The Open University.",
    "learningUrl": "https://www.open.edu/openlearn/health-sports-psychology",
    "subjects": [
      "Mental Health",
      "Forensic Psychology",
      "Child Psychology"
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
    "id": "dept18-coursera-psychology",
    "institutionKey": "coursera psychology",
    "departmentId": "dept-18",
    "description": "University courses in positive psychology, mental health, and behavioral science.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Positive Psychology",
      "Mental Health",
      "Social Psychology"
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
    "id": "dept18-edx-psychology",
    "institutionKey": "edx psychology",
    "departmentId": "dept-18",
    "description": "Online courses in behavioral economics, neuroscience, and psychology.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Neuroscience",
      "Behavioral Economics",
      "Clinical Psychology"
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
    "id": "dept18-futurelearn-psychology",
    "institutionKey": "futurelearn psychology",
    "departmentId": "dept-18",
    "description": "Online courses in psychology, counselling foundations, and mental health.",
    "learningUrl": "https://www.futurelearn.com/subjects/psychology-mental-health-courses",
    "subjects": [
      "Psychology",
      "Mental Health",
      "Counselling"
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
    "id": "dept18-alison-psychology",
    "institutionKey": "alison psychology",
    "departmentId": "dept-18",
    "description": "Self-paced courses in child psychology, counselling skills, and cognitive behaviour.",
    "learningUrl": "https://alison.com/",
    "subjects": [
      "Counselling",
      "Child Psychology",
      "Behavioral Therapy"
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
    "id": "dept18-harvard-online",
    "institutionKey": "harvard online",
    "departmentId": "dept-18",
    "description": "Harvard online courses exploring human behaviour, neuroscience, and leadership psychology.",
    "learningUrl": "https://pll.harvard.edu/",
    "subjects": [
      "Neuroscience",
      "Human Behaviour",
      "Decision Making"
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
    "id": "dept18-oxford-university",
    "institutionKey": "oxford university",
    "departmentId": "dept-18",
    "description": "University of Oxford Lifelong Learning portal for continuing education and online courses.",
    "learningUrl": "https://lifelong-learning.ox.ac.uk/",
    "subjects": [
      "Psychology",
      "Philosophy of Mind",
      "Continuing Education"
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
    "id": "dept18-uc-berkeley",
    "institutionKey": "uc berkeley",
    "departmentId": "dept-18",
    "description": "UC Berkeley (BerkeleyX) online courses including The Science of Happiness and psychology.",
    "learningUrl": "https://www.edx.org/school/berkeleyx",
    "subjects": [
      "Science of Happiness",
      "Behavioral Science",
      "Psychology"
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
    "id": "dept18-sacap",
    "institutionKey": "sacap",
    "departmentId": "dept-18",
    "description": "South African College of Applied Psychology offering counselling and psychology programs.",
    "learningUrl": "https://www.sacap.edu.za/",
    "subjects": [
      "Applied Psychology",
      "Counselling",
      "Coaching"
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
    "id": "dept18-khan-academy",
    "institutionKey": "khan academy",
    "departmentId": "dept-18",
    "description": "Free lessons on human behaviour, neuroscience, and social psychology.",
    "learningUrl": "https://www.khanacademy.org/",
    "subjects": [
      "Neuroscience",
      "Behavior",
      "Social Psychology"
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
    "id": "dept18-paho",
    "institutionKey": "paho",
    "departmentId": "dept-18",
    "description": "Pan American Health Organization public health and mental health resources.",
    "learningUrl": "https://www.paho.org/",
    "subjects": [
      "Public Mental Health",
      "Community Wellbeing",
      "Health Policy"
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
    "id": "dept19-domestika",
    "institutionKey": "domestika",
    "departmentId": "dept-19",
    "description": "Creative courses in fashion illustration, pattern making, textile design, and styling.",
    "learningUrl": "https://www.domestika.org/",
    "subjects": [
      "Fashion Illustration",
      "Pattern Making",
      "Textile Design",
      "Styling"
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
    "id": "dept19-coursera",
    "institutionKey": "coursera",
    "departmentId": "dept-19",
    "description": "Courses in fashion as design, luxury management, and personal wellness.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Fashion Design",
      "Brand Management",
      "Wellness"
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
    "id": "dept19-alison",
    "institutionKey": "alison",
    "departmentId": "dept-19",
    "description": "Self-paced courses in cosmetology, skincare, fashion merchandising, and wellness.",
    "learningUrl": "https://alison.com/",
    "subjects": [
      "Skincare",
      "Cosmetology",
      "Fashion Merchandising",
      "Wellness"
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
    "id": "dept19-futurelearn",
    "institutionKey": "futurelearn",
    "departmentId": "dept-19",
    "description": "Online courses in sustainable fashion, beauty science, and holistic wellbeing.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Sustainable Fashion",
      "Textiles",
      "Wellbeing"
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
    "id": "dept19-skillshare",
    "institutionKey": "skillshare",
    "departmentId": "dept-19",
    "description": "Project-based classes in fashion sketching, sewing, surface pattern design, and branding.",
    "learningUrl": "https://www.skillshare.com/",
    "subjects": [
      "Fashion Sketching",
      "Surface Design",
      "Creative Branding"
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
    "id": "dept19-london-college-of-fashion",
    "institutionKey": "london college of fashion",
    "departmentId": "dept-19",
    "description": "University of the Arts London specialist college for fashion design, business, and communication.",
    "learningUrl": "https://www.arts.ac.uk/colleges/london-college-of-fashion",
    "subjects": [
      "Fashion Design",
      "Fashion Business",
      "Styling",
      "Costume"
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
    "id": "dept19-fit",
    "institutionKey": "fashion institute of technology",
    "departmentId": "dept-19",
    "description": "SUNY specialist institution for fashion design, merchandising, and beauty business.",
    "learningUrl": "https://www.fitnyc.edu/",
    "subjects": [
      "Fashion Design",
      "Merchandising",
      "Cosmetics Marketing"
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
    "id": "dept19-parsons",
    "institutionKey": "parsons school of design",
    "departmentId": "dept-19",
    "description": "New York design school renowned for fashion design, textiles, and strategic design.",
    "learningUrl": "https://www.newschool.edu/parsons/",
    "subjects": [
      "Fashion Design",
      "Textiles",
      "Design Strategy"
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
    "id": "dept19-central-saint-martins",
    "institutionKey": "central saint martins",
    "departmentId": "dept-19",
    "description": "UAL arts and design college known for fashion, textiles, and creative direction.",
    "learningUrl": "https://www.arts.ac.uk/colleges/central-saint-martins",
    "subjects": [
      "Fashion",
      "Textiles",
      "Creative Direction"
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
    "id": "dept19-canva-design-school",
    "institutionKey": "canva design school",
    "departmentId": "dept-19",
    "description": "Free visual branding and lookbook design tutorials for fashion and beauty entrepreneurs.",
    "learningUrl": "https://www.canva.com/designschool/",
    "subjects": [
      "Brand Identity",
      "Lookbook Design",
      "Social Media Visuals"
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
    "id": "dept19-lutsha-institute",
    "institutionKey": "lutsha institute",
    "departmentId": "dept-19",
    "description": "Vocational training institute supporting practical craft and creative enterprise skills.",
    "learningUrl": "https://lutshainstitute.org/",
    "subjects": [
      "Vocational Craft",
      "Beauty & Wellness",
      "Small Business"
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
    "id": "dept19-openlearn",
    "institutionKey": "openlearn",
    "departmentId": "dept-19",
    "description": "Free Open University courses on design thinking, health, and personal wellbeing.",
    "learningUrl": "https://www.open.edu/openlearn/",
    "subjects": [
      "Wellbeing",
      "Design Thinking",
      "Creative Enterprise"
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
    "id": "dept20-zimbabwe-open-university",
    "institutionKey": "zimbabwe open university",
    "departmentId": "dept-20",
    "description": "Distance learning university offering commerce, logistics, and supply chain programs.",
    "learningUrl": "https://www.zou.ac.zw/",
    "subjects": [
      "Supply Chain",
      "Logistics",
      "Commerce"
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
    "id": "dept20-coursera",
    "institutionKey": "coursera",
    "departmentId": "dept-20",
    "description": "University courses in supply chain logistics, procurement, and operations management.",
    "learningUrl": "https://www.coursera.org/",
    "subjects": [
      "Supply Chain Logistics",
      "Procurement",
      "Inventory Management"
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
    "id": "dept20-edx",
    "institutionKey": "edx",
    "departmentId": "dept-20",
    "description": "Online supply chain analytics, freight transport, and operations programs.",
    "learningUrl": "https://www.edx.org/",
    "subjects": [
      "Supply Chain Analytics",
      "Freight Transport",
      "Operations"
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
    "id": "dept20-alison",
    "institutionKey": "alison",
    "departmentId": "dept-20",
    "description": "Self-paced courses in supply chain management, warehousing, and fleet operations.",
    "learningUrl": "https://alison.com/",
    "subjects": [
      "Supply Chain Management",
      "Warehousing",
      "Fleet Management"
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
    "id": "dept20-openlearn",
    "institutionKey": "openlearn",
    "departmentId": "dept-20",
    "description": "Free Open University courses in operations, transport, and global supply chains.",
    "learningUrl": "https://www.open.edu/openlearn/",
    "subjects": [
      "Operations Management",
      "Supply Chains",
      "Transport"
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
    "id": "dept20-futurelearn",
    "institutionKey": "futurelearn",
    "departmentId": "dept-20",
    "description": "Online courses in logistics, procurement, and global trade.",
    "learningUrl": "https://www.futurelearn.com/",
    "subjects": [
      "Logistics",
      "Global Trade",
      "Procurement"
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
    "id": "dept20-mit-ocw",
    "institutionKey": "mit opencourseware",
    "departmentId": "dept-20",
    "description": "Open MIT courseware on transportation systems, logistics, and supply chain modeling.",
    "learningUrl": "https://ocw.mit.edu/",
    "subjects": [
      "Transportation Systems",
      "Logistics Modeling",
      "Operations Research"
    ],
    "learningMode": "Self-paced",
    "priceCategory": "Free",
    "certificateAvailability": "No",
    "beginnerFriendly": "Unverified",
    "verified": true,
    "needsUrlVerification": false,
    "featured": false
  },
  {
    "id": "dept20-world-bank-olc",
    "institutionKey": "world bank open learning campus",
    "departmentId": "dept-20",
    "description": "Free courses on trade facilitation, transport infrastructure, and logistics corridors.",
    "learningUrl": "https://olc.worldbank.org/",
    "subjects": [
      "Trade Facilitation",
      "Transport Infrastructure",
      "Logistics Corridors"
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
    "id": "dept20-unctad",
    "institutionKey": "unctad",
    "departmentId": "dept-20",
    "description": "UN Trade and Development resources on maritime transport, trade logistics, and customs.",
    "learningUrl": "https://unctad.org/",
    "subjects": [
      "Trade Logistics",
      "Maritime Transport",
      "Customs & Trade"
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
    "id": "dept20-fiata",
    "institutionKey": "fiata",
    "departmentId": "dept-20",
    "description": "International Federation of Freight Forwarders Associations training and diploma standards.",
    "learningUrl": "https://fiata.org/",
    "subjects": [
      "Freight Forwarding",
      "Customs",
      "Multimodal Transport"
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
    "id": "dept20-cilt-international",
    "institutionKey": "cilt international",
    "departmentId": "dept-20",
    "description": "Chartered Institute of Logistics and Transport qualifications and short courses.",
    "learningUrl": "https://ciltinternational.org/",
    "subjects": [
      "Logistics",
      "Transport Planning",
      "Supply Chain Leadership"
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
    "id": "dept20-world-maritime-university",
    "institutionKey": "world maritime university",
    "departmentId": "dept-20",
    "description": "Postgraduate maritime and ocean governance university established by the IMO.",
    "learningUrl": "https://www.wmu.se/",
    "subjects": [
      "Maritime Affairs",
      "Port Management",
      "Ocean Governance"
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

export const LEARNING_PROVIDERS: LearningProvider[] = DIRECTORY_ENTRIES.map(entry => {
  const dept = DEPARTMENT_BY_ID.get(entry.departmentId)
  const inst = INSTITUTION_BY_KEY.get(entry.institutionKey)
  const providerLogo = getProviderLogo(entry.institutionKey)
  return {
    id: entry.id,
    name: inst?.name ?? entry.institutionKey,
    departmentId: entry.departmentId,
    department: dept?.name ?? '',
    description: entry.description,
    officialWebsite: inst?.officialWebsite ?? entry.learningUrl,
    learningUrl: entry.learningUrl,
    logo: providerLogo?.logoUrl ?? null,
    subjects: entry.subjects,
    learningMode: entry.learningMode,
    priceCategory: entry.priceCategory,
    certificateAvailability: entry.certificateAvailability,
    beginnerFriendly: entry.beginnerFriendly,
    verified: entry.verified,
    externalProvider: true,
    needsUrlVerification: entry.needsUrlVerification,
    featured: entry.featured,
  }
})

export function getProvidersByDepartment(departmentId: string): LearningProvider[] {
  return LEARNING_PROVIDERS.filter(item => item.departmentId === departmentId)
}

export function getFeaturedProviders(): LearningProvider[] {
  return LEARNING_PROVIDERS.filter(item => item.featured)
}

export function getUniqueInstitutionCount(): number {
  return INSTITUTION_BY_KEY.size
}

export function getDirectoryStats() {
  return {
    totalDepartments: LEARNING_DEPARTMENTS.length,
    totalProviderRecords: LEARNING_PROVIDERS.length,
    uniqueInstitutions: getUniqueInstitutionCount(),
    urlsRequiringVerification: LEARNING_PROVIDERS.filter(p => p.needsUrlVerification).length,
  }
}
