import type { LearningDepartment } from '@/types/learning'

export const LEARNING_DEPARTMENTS: LearningDepartment[] = [
  {
    "id": "dept-1",
    "number": 1,
    "slug": "technology-it",
    "name": "Technology & IT",
    "shortName": "Technology & IT",
    "description": "Software development, cloud computing, cybersecurity, AI, networking, and digital skills from global tech academies.",
    "iconName": "Cpu",
    "accentBg": "bg-blue-50",
    "accentText": "text-blue-700",
    "learningAreas": [
      "Software Development",
      "Cloud Computing",
      "Artificial Intelligence",
      "Cybersecurity",
      "Networking",
      "Data Science"
    ]
  }
]

export const DEPARTMENT_BY_SLUG = new Map(LEARNING_DEPARTMENTS.map(d => [d.slug, d]))
export const DEPARTMENT_BY_ID = new Map(LEARNING_DEPARTMENTS.map(d => [d.id, d]))
