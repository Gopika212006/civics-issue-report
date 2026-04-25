import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/contexts/LanguageContext'
import { sampleComplaints, categoryLabels, authorityLabels } from '@/lib/complaintStore'
import {
  ChevronLeft,
  MapPin,
  Clock,
  AlertTriangle,
  User,
  Send,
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

const ComplaintDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { lang, t } = useLanguage()
  const [updateText, setUpdateText] = useState('')

  const complaint = sampleComplaints.find((c) => c.id === id)

  if (!complaint) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">{t.empty}</p>
      </div>
    )
  }

  const cat = categoryLabels[complaint.category]
  const auth = authorityLabels[complaint.authority]

  const getTimeAgo = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / 3600000)
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  const handleAddUpdate = () => {
    if (updateText.trim()) {
      setUpdateText('')
      // In a real app, this would update the complaint
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center gap-2 max-w-lg mx-auto">
          <button
            onClick={() => navigate('/complaints')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold flex-1 line-clamp-1">{complaint.title}</h1>
        </div>
      </header>

      <main className="p-4 max-w-lg mx-auto pb-8">
        {/* Status & Priority */}
        <div className="mt-4 flex gap-2">
          <Badge className={`${statusColors[complaint.status]}`}>
            {t[complaint.status.toLowerCase() as keyof typeof t]}
          </Badge>
          <Badge className={`${priorityColors[complaint.priority]}`}>
            {t[complaint.priority.toLowerCase() as keyof typeof t]}
          </Badge>
        </div>

        {/* Main Info Card */}
        <Card className="mt-4 p-4">
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground font-semibold mb-1">
                {t.description}
              </p>
              <p className="text-sm text-foreground">{complaint.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
              <div>
                <p className="text-xs text-muted-foreground font-semibold mb-1">
                  {t.category}
                </p>
                <p className="text-sm text-foreground">{lang === 'en' ? cat.en : cat.ta}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-semibold mb-1">
                  {t.authority}
                </p>
                <p className="text-sm text-foreground">
                  {lang === 'en' ? auth.en : auth.ta}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-border">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">
                    {t.location}
                  </p>
                  <p className="text-sm text-foreground">{complaint.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground font-semibold">
                    {t.createdAt}
                  </p>
                  <p className="text-sm text-foreground">
                    {complaint.createdAt.toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Updates Section */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-foreground mb-3">{t.updates}</h2>
          <div className="space-y-3">
            {complaint.updates.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-4">
                {t.noUpdates}
              </p>
            ) : (
              complaint.updates.map((update) => (
                <Card key={update.id} className="p-3">
                  <div className="flex items-start gap-2 mb-2">
                    <User className="w-4 h-4 text-primary mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-foreground">
                        {update.author}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {update.timestamp.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-foreground">{update.message}</p>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Add Update Section */}
        {complaint.status !== 'RESOLVED' && (
          <Card className="mt-6 p-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={updateText}
                onChange={(e) => setUpdateText(e.target.value)}
                placeholder={t.addUpdate}
                className="flex-1 px-3 py-2 text-sm bg-background border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                onClick={handleAddUpdate}
                disabled={!updateText.trim()}
                className="p-2 bg-primary text-primary-foreground rounded hover:opacity-90 disabled:opacity-50 transition-opacity"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </Card>
        )}
      </main>
    </div>
  )
}

export default ComplaintDetail
