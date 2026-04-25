import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  sampleComplaints,
  categoryLabels,
  authorityLabels,
  type Complaint,
} from '@/lib/complaintStore'
import {
  LayoutDashboard,
  FileText,
  Languages,
  MapPin,
  Clock,
  AlertTriangle,
  Plus,
  ChevronRight,
  Users,
} from 'lucide-react'

const statusColors: Record<string, string> = {
  PENDING: 'bg-accent text-accent-foreground',
  IN_PROGRESS: 'bg-primary text-primary-foreground',
  RESOLVED: 'bg-safe text-safe-foreground',
  DELAYED: 'bg-critical text-critical-foreground',
}

const priorityColors: Record<string, string> = {
  CRITICAL: 'bg-critical text-critical-foreground',
  HIGH: 'bg-accent text-accent-foreground',
  MEDIUM: 'bg-accent/70 text-accent-foreground',
  LOW: 'bg-muted text-muted-foreground',
}

const Index = () => {
  const navigate = useNavigate()
  const { lang, setLang, t } = useLanguage()
  const [complaints] = useState<Complaint[]>(sampleComplaints)

  const categories = Object.entries(categoryLabels).map(([key, val]) => ({
    key,
    label: lang === 'en' ? val.en : val.ta,
    icon: val.icon,
  }))

  const activeComplaints = complaints.filter((c) => c.status !== 'RESOLVED')
  const pendingCount = complaints.filter((c) => c.status === 'PENDING').length
  const delayedCount = complaints.filter((c) => c.status === 'DELAYED').length

  const getTimeAgo = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / 3600000)
    if (hours < 24) return `${hours} ${t.hours} ${t.ago}`
    return `${Math.floor(hours / 24)} ${t.days} ${t.ago}`
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-br from-primary to-primary/80 px-6 pt-8 pb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--safe)/0.15),transparent_50%)]" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h1 className="text-lg font-bold text-primary-foreground">
                {t.appTitle}
              </h1>
              <p className="text-xs text-primary-foreground/70">{t.appSubtitle}</p>
            </div>
            <button
              onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
              className="flex items-center gap-1 bg-primary-foreground/20 px-3 py-1.5 rounded-full text-xs font-medium text-primary-foreground hover:bg-primary-foreground/30 transition-colors"
            >
              <Languages className="w-3.5 h-3.5" />
              {lang === 'en' ? 'தமிழ்' : 'ENG'}
            </button>
          </div>
        </div>
      </header>

      <main className="p-4 max-w-lg mx-auto space-y-5">
        {/* Report Button */}
        <div className="flex flex-col items-center py-4">
          <button
            onClick={() => navigate('/report')}
            className="relative w-32 h-32 rounded-full bg-primary text-primary-foreground flex flex-col items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Plus className="w-10 h-10 mb-1" />
            <span className="text-xs font-bold">{t.reportIssue}</span>
            <span className="text-[10px] opacity-70">{t.tapToReport}</span>
          </button>
        </div>

        {/* Quick Report Categories */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
            {t.quickReport}
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => navigate(`/report?category=${cat.key}`)}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card border border-border hover:border-primary hover:shadow-md active:scale-95 transition-all duration-200"
              >
                <span className="text-2xl">{cat.icon}</span>
                <span className="text-[10px] font-medium text-foreground text-center line-clamp-2">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <div className="flex gap-2">
          <Card className="flex-1 p-3 text-center hover:shadow-md transition-shadow">
            <p className="text-xl font-bold text-foreground">{pendingCount}</p>
            <p className="text-[10px] text-muted-foreground uppercase">{t.pendingCount}</p>
          </Card>
          <Card className="flex-1 p-3 text-center hover:shadow-md transition-shadow">
            <p className="text-xl font-bold text-critical">{delayedCount}</p>
            <p className="text-[10px] text-muted-foreground uppercase">{t.delayedCount}</p>
          </Card>
          <Card className="flex-1 p-3 text-center hover:shadow-md transition-shadow">
            <p className="text-xl font-bold text-safe">
              {complaints.filter((c) => c.status === 'RESOLVED').length}
            </p>
            <p className="text-[10px] text-muted-foreground uppercase">
              {t.resolvedCount}
            </p>
          </Card>
        </div>

        {/* Nav Cards */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => navigate('/complaints')}
            className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary hover:shadow-md active:scale-95 transition-all duration-200"
          >
            <FileText className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-foreground">{t.myComplaints}</span>
          </button>
          <button
            onClick={() => navigate('/authority')}
            className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary hover:shadow-md active:scale-95 transition-all duration-200"
          >
            <Users className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-foreground">
              {t.authorityDashboard}
            </span>
          </button>
        </div>

        {/* Recent Complaints */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              {t.recentComplaints}
            </h2>
            <button
              onClick={() => navigate('/complaints')}
              className="text-xs text-primary font-medium flex items-center gap-0.5 hover:gap-1 transition-all"
            >
              {t.viewAll} <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2">
            {activeComplaints.slice(0, 3).map((complaint) => {
              const cat = categoryLabels[complaint.category]
              const auth = authorityLabels[complaint.authority]
              return (
                <Card
                  key={complaint.id}
                  className="p-3 border-border cursor-pointer hover:shadow-md hover:border-primary transition-all duration-200"
                  onClick={() => navigate(`/complaints/${complaint.id}`)}
                >
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex items-center gap-2 flex-1">
                      <span className="text-lg">{cat.icon}</span>
                      <span className="text-sm font-semibold text-foreground line-clamp-1">
                        {complaint.title}
                      </span>
                    </div>
                    <Badge
                      className={`${statusColors[complaint.status]} text-[10px] shrink-0`}
                    >
                      {t[complaint.status.toLowerCase() as keyof typeof t] ||
                        complaint.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-1.5 line-clamp-1">
                    {complaint.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {complaint.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {getTimeAgo(complaint.createdAt)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-[10px] text-foreground">
                      {t.assignedTo}: {lang === 'en' ? auth.en : auth.ta}
                    </span>
                    {complaint.escalatedFrom && (
                      <Badge
                        variant="outline"
                        className="text-[10px] border-critical text-critical"
                      >
                        {t.escalated}
                      </Badge>
                    )}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Index
