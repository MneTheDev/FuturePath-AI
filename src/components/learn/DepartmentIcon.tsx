import {
  BookOpen,
  Brain,
  Briefcase,
  Cog,
  Cpu,
  FlaskConical,
  GraduationCap,
  HardHat,
  HeartPulse,
  Landmark,
  Languages,
  Leaf,
  Newspaper,
  Palette,
  Scale,
  Sparkles,
  Sprout,
  Trophy,
  Truck,
  Users,
  Utensils,
} from 'lucide-react'

const ICON_MAP = {
  Cpu,
  Briefcase,
  Palette,
  Sprout,
  Trophy,
  HeartPulse,
  BookOpen,
  Leaf,
  Cog,
  Landmark,
  Utensils,
  HardHat,
  Scale,
  FlaskConical,
  Newspaper,
  Languages,
  Users,
  Brain,
  Sparkles,
  Truck,
} as const

export function DepartmentIcon({
  name,
  size = 20,
  className,
}: {
  name: string
  size?: number
  className?: string
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? GraduationCap
  return <Icon size={size} className={className} aria-hidden="true" />
}
