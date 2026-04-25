import {
  AlertTriangle,
  Zap,
  Droplets,
  Trees,
  AlertCircle,
  Building2,
  Accessibility,
  Lightbulb,
  type LucideIcon,
} from 'lucide-react'

export interface Complaint {
  id: string
  title: string
  description: string
  category: string
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'DELAYED'
  authority: string
  location: string
  createdAt: Date
  escalatedFrom?: boolean
  updates: Update[]
}

export interface Update {
  id: string
  timestamp: Date
  message: string
  author: string
}

export interface CategoryLabel {
  en: string
  ta: string
  icon: string
}

export interface AuthorityLabel {
  en: string
  ta: string
}

export const categoryLabels: Record<string, CategoryLabel> = {
  POTHOLE: { en: 'Pothole', ta: 'குழி', icon: '🕳️' },
  STREET_LIGHT: { en: 'Street Light', ta: 'தெரு விளக்கு', icon: '💡' },
  WATER_SUPPLY: { en: 'Water Supply', ta: 'நீர் வழங்கல்', icon: '💧' },
  SANITATION: { en: 'Sanitation', ta: 'சுகாதாரம்', icon: '🌳' },
  TRAFFIC: { en: 'Traffic', ta: 'போக்குவரத்து', icon: '⚠️' },
  BUILDING: { en: 'Building', ta: 'கட்டிடம்', icon: '🏢' },
  DISABILITY: { en: 'Accessibility', ta: 'அணுகல்', icon: '♿' },
  OTHER: { en: 'Other', ta: 'பிற', icon: '•' },
}

export const authorityLabels: Record<string, AuthorityLabel> = {
  MUNICIPAL: { en: 'Municipal Corp', ta: 'நகர் கார்ப்பரேஷன்' },
  PWD: { en: 'Public Works Dept', ta: 'பொதுப் பணிகள் துறை' },
  ELECTRICITY: { en: 'Electricity Board', ta: 'மின்சாரக் கூட்டம்' },
  WATER: { en: 'Water Board', ta: 'நீர் கூட்டம்' },
  TRAFFIC_POLICE: { en: 'Traffic Police', ta: 'போக்குவரத்து பொலிசு' },
  SANITATION: { en: 'Sanitation Dept', ta: 'சுகாதாரம் துறை' },
  HEALTH: { en: 'Health Dept', ta: 'சுகாதாரம் துறை' },
}

const generateId = () => Math.random().toString(36).substr(2, 9)

const createComplaint = (
  title: string,
  description: string,
  category: string,
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW',
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'DELAYED',
  authority: string,
  location: string,
  daysAgo: number = 0,
  escalatedFrom: boolean = false
): Complaint => ({
  id: generateId(),
  title,
  description,
  category,
  priority,
  status,
  authority,
  location,
  createdAt: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000),
  escalatedFrom,
  updates: [
    {
      id: generateId(),
      timestamp: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000),
      message: 'Complaint registered',
      author: 'System',
    },
  ],
})

export const sampleComplaints: Complaint[] = [
  createComplaint(
    'Large pothole on Main Street',
    'There is a large pothole near the junction causing safety hazard',
    'POTHOLE',
    'HIGH',
    'IN_PROGRESS',
    'PWD',
    'Main Street, Sector 5',
    0
  ),
  createComplaint(
    'Street light not working',
    'Street light is damaged and needs replacement',
    'STREET_LIGHT',
    'MEDIUM',
    'PENDING',
    'ELECTRICITY',
    'Park Road, Near Market',
    1
  ),
  createComplaint(
    'Water pipeline burst',
    'Main water pipeline burst causing water wastage',
    'WATER_SUPPLY',
    'CRITICAL',
    'DELAYED',
    'WATER',
    'Colony Road, Phase 3',
    2,
    true
  ),
  createComplaint(
    'Garbage accumulation',
    'Garbage not being collected for 3 days',
    'SANITATION',
    'HIGH',
    'IN_PROGRESS',
    'SANITATION',
    'Back Street, Ward 12',
    0
  ),
  createComplaint(
    'Traffic signal broken',
    'Traffic signal at intersection not functioning',
    'TRAFFIC',
    'CRITICAL',
    'RESOLVED',
    'TRAFFIC_POLICE',
    'Highway Junction',
    5
  ),
  createComplaint(
    'Illegal encroachment',
    'Unauthorized structure blocking public pathway',
    'BUILDING',
    'MEDIUM',
    'RESOLVED',
    'MUNICIPAL',
    'Market Area',
    7
  ),
  createComplaint(
    'Ramp access issue',
    'Ramp for wheelchair accessibility is damaged',
    'DISABILITY',
    'HIGH',
    'IN_PROGRESS',
    'MUNICIPAL',
    'Community Center',
    1
  ),
  createComplaint(
    'Public park maintenance',
    'Park benches broken and area unkempt',
    'OTHER',
    'MEDIUM',
    'PENDING',
    'MUNICIPAL',
    'Central Park',
    3
  ),
]
