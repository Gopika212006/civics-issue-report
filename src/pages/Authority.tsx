import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/contexts/LanguageContext'
import { sampleComplaints, categoryLabels, authorityLabels } from '@/lib/complaintStore'
import {
  ChevronLeft,
  BarChart3,
  AlertTriangle,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'

const statusColors: Record<string, string> = {
  PENDING: 'bg-accent text-accent-foreground',
  IN_PROGRESS: 'bg-primary text-primary-foreground',
  RESOLVED: 'bg-safe text-safe-foreground',
  DELAYED: 'bg-critical text-critical-foreground',
}

const Authority = () => {
  const navigate = useNavigate()
  const { lang, t } = useLanguage()
  const [selectedAuthority, setSelectedAuthority] = useState('ALL')

  const authorities = Object.keys(authorityLabels)
  const labels = authorityLabels

  let filtered = [...sampleComplaints]
  if (selectedAuthority !== 'ALL') {
    filtered = filtered.filter((c) => c.authority === selectedAuthority)
  }

  const stats = {
    total: filtered.length,
    pending: filtered.filter((c) => c.status === 'PENDING').length,
    inProgress: filtered.filter((c) => c.status === 'IN_PROGRESS').length,
    resolved: filtered.filter((c) => c.status === 'RESOLVED').length,
    delayed: filtered.filter((c) => c.status === 'DELAYED').length,
  }

  const resolutionRate = stats.total > 0 ? ((stats.resolved / stats.total) * 100).toFixed(1) : '0'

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
            <span className="text-sm font-medium">{t.authorityDashboard}</span>
          </button>
          <BarChart3 className="w-5 h-5" />
        </div>
      </header>

      <main className="p-4 max-w-lg mx-auto pb-8">
        {/* Authority Filter */}
        <div className="mt-4">
          <label className="text-xs font-semibold text-muted-foreground mb-2 block">
            {t.authority}
          </label>
          <select
            value={selectedAuthority}
            onChange={(e) => setSelectedAuthority(e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="ALL">All Authorities</option>
            {authorities.map((auth) => (
              <option key={auth} value={auth}>
                {lang === 'en' ? labels[auth].en : labels[auth].ta}
              </option>
            ))}
          </select>
        </div>

        {/* Stats Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-foreground">{stats.total}</p>
            <p className="text-[10px] text-muted-foreground font-semibold">Total</p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-primary">{stats.pending}</p>
            <p className="text-[10px] text-muted-foreground font-semibold">
              {t.pending}
            </p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-accent">{stats.inProgress}</p>
            <p className="text-[10px] text-muted-foreground font-semibold">
              {t.inProgress}
            </p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-critical">{stats.delayed}</p>
            <p className="text-[10px] text-muted-foreground font-semibold">
              {t.delayed}
            </p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-safe">{stats.resolved}</p>
            <p className="text-[10px] text-muted-foreground font-semibold">
              {t.resolved}
            </p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-safe">{resolutionRate}%</p>
            <p className="text-[10px] text-muted-foreground font-semibold">
              Resolution
            </p>
          </Card>
        </div>

        {/* Pending Issues Alert */}
        {stats.delayed > 0 && (
          <Card className="mt-6 p-4 border-critical/50 bg-critical/5">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-critical mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-critical">
                  {stats.delayed} {lang === 'en' ? 'Delayed' : 'தாமதமான'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {lang === 'en'
                    ? 'Issues requiring immediate attention'
                    : 'உடனடி கவனம் தேவைப்பட்ட சிக்கல்கள்'}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Complaints List */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-foreground mb-3">
            {t.recentComplaints}
          </h2>
          <div className="space-y-2">
            {filtered.length === 0 ? (
              <div className="text-center py-8">
                <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-30" />
                <p className="text-muted-foreground">{t.empty}</p>
              </div>
            ) : (
              filtered.map((complaint) => {
                const cat = categoryLabels[complaint.category]
                return (
                  <Card
                    key={complaint.id}
                    className="p-3 border-border cursor-pointer hover:shadow-md hover:border-primary transition-all duration-200"
                    onClick={() => navigate(`/complaints/${complaint.id}`)}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex items-center gap-2 flex-1">
                        <span className="text-lg">{cat.icon}</span>
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-foreground line-clamp-1">
                            {complaint.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {complaint.location}
                          </p>
                        </div>
                      </div>
                      <Badge className={`${statusColors[complaint.status]} text-[10px]`}>
                        {t[complaint.status.toLowerCase() as keyof typeof t]}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {complaint.description}
                    </p>
                  </Card>
                )
              })
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Authority
