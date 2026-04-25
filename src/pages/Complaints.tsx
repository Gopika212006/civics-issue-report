import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  sampleComplaints,
  categoryLabels,
  authorityLabels,
} from '@/lib/complaintStore'
import {
  ChevronLeft,
  Filter,
  Search,
  MapPin,
  Clock,
  AlertTriangle,
} from 'lucide-react'

const statusColors: Record<string, string> = {
  PENDING: 'bg-accent text-accent-foreground',
  IN_PROGRESS: 'bg-primary text-primary-foreground',
  RESOLVED: 'bg-safe text-safe-foreground',
  DELAYED: 'bg-critical text-critical-foreground',
}

const Complaints = () => {
  const navigate = useNavigate()
  const { lang, t } = useLanguage()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('ALL')
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL')

  let filtered = [...sampleComplaints]

  if (searchTerm) {
    filtered = filtered.filter(
      (c) =>
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.location.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  if (statusFilter !== 'ALL') {
    filtered = filtered.filter((c) => c.status === statusFilter)
  }

  if (categoryFilter !== 'ALL') {
    filtered = filtered.filter((c) => c.category === categoryFilter)
  }

  const getTimeAgo = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / 3600000)
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  const categories = Object.entries(categoryLabels).map(([key, val]) => ({
    key,
    label: lang === 'en' ? val.en : val.ta,
  }))

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm font-medium">{t.myComplaints}</span>
          </button>
          <h1 className="text-lg font-bold">{filtered.length}</h1>
        </div>
      </header>

      <main className="p-4 max-w-lg mx-auto pb-8">
        {/* Search */}
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={t.search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Filters */}
        <div className="mt-4 space-y-3">
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-2 block">
              {t.status}
            </label>
            <div className="flex flex-wrap gap-2">
              {['ALL', 'PENDING', 'IN_PROGRESS', 'DELAYED', 'RESOLVED'].map(
                (status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      statusFilter === status
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card border border-border text-foreground hover:border-primary'
                    }`}
                  >
                    {status === 'ALL'
                      ? 'All'
                      : t[status.toLowerCase() as keyof typeof t]}
                  </button>
                )
              )}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-2 block">
              {t.category}
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="ALL">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="mt-6 space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-30" />
              <p className="text-muted-foreground">{t.empty}</p>
            </div>
          ) : (
            filtered.map((complaint) => {
              const cat = categoryLabels[complaint.category]
              const auth = authorityLabels[complaint.authority]
              return (
                <Card
                  key={complaint.id}
                  className="p-3 border-border cursor-pointer hover:shadow-md hover:border-primary transition-all duration-200"
                  onClick={() => navigate(`/complaints/${complaint.id}`)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2 flex-1">
                      <span className="text-lg">{cat.icon}</span>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-foreground line-clamp-1">
                          {complaint.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {lang === 'en' ? auth.en : auth.ta}
                        </p>
                      </div>
                    </div>
                    <Badge className={`${statusColors[complaint.status]} text-[10px]`}>
                      {t[complaint.status.toLowerCase() as keyof typeof t]}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                    {complaint.description}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {complaint.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {getTimeAgo(complaint.createdAt)}
                    </span>
                  </div>
                </Card>
              )
            })
          )}
        </div>
      </main>
    </div>
  )
}

export default Complaints
