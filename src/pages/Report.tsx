import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import { useLanguage } from '@/contexts/LanguageContext'
import { categoryLabels, authorityLabels } from '@/lib/complaintStore'
import { ChevronLeft, Send } from 'lucide-react'

const Report = () => {
  const navigate = useNavigate()
  const { lang, t } = useLanguage()
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || ''

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: initialCategory,
    priority: 'MEDIUM',
    authority: 'MUNICIPAL',
    location: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const categories = Object.entries(categoryLabels).map(([key, val]) => ({
    key,
    label: lang === 'en' ? val.en : val.ta,
  }))

  const authorities = Object.entries(authorityLabels).map(([key, val]) => ({
    key,
    label: lang === 'en' ? val.en : val.ta,
  }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      navigate('/')
    }, 2000)
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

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
            <span className="text-sm font-medium">{t.cancel}</span>
          </button>
          <h1 className="text-lg font-bold">{t.reportIssue}</h1>
          <div className="w-12" />
        </div>
      </header>

      <main className="p-4 max-w-lg mx-auto pb-8">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                {t.reportIssue} *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Brief title of the issue"
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                {t.description} *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Detailed description of the issue"
                required
                rows={4}
                className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                {t.category} *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.key} value={cat.key}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                {t.priority}
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="LOW">{t.low}</option>
                <option value="MEDIUM">{t.medium}</option>
                <option value="HIGH">{t.high}</option>
                <option value="CRITICAL">{t.critical}</option>
              </select>
            </div>

            {/* Authority */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                {t.authority}
              </label>
              <select
                name="authority"
                value={formData.authority}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {authorities.map((auth) => (
                  <option key={auth.key} value={auth.key}>
                    {auth.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                {t.location} *
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Location or address"
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 active:scale-95 transition-all"
            >
              <Send className="w-4 h-4" />
              {t.submit}
            </button>
          </form>
        ) : (
          <div className="mt-20 text-center">
            <div className="text-5xl mb-4">✓</div>
            <h2 className="text-xl font-bold text-foreground mb-2">
              {lang === 'en' ? 'Report Submitted!' : 'புகாரளிப்பு சமர்ப்பிக்கப்பட்டது!'}
            </h2>
            <p className="text-muted-foreground mb-4">
              {lang === 'en'
                ? 'Thank you for reporting the issue.'
                : 'பிரச்சினையைப் புகாரளித்ததற்கு நன்றி.'}
            </p>
            <p className="text-xs text-muted-foreground">
              {lang === 'en'
                ? 'Redirecting to home...'
                : 'முகப்புக்கு திரும்புகிறது...'}
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

export default Report
