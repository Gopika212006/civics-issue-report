import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './contexts/LanguageContext'
import Index from './pages/Index'
import Report from './pages/Report'
import Complaints from './pages/Complaints'
import Authority from './pages/Authority'
import ComplaintDetail from './pages/ComplaintDetail'

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/report" element={<Report />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetail />} />
          <Route path="/authority" element={<Authority />} />
        </Routes>
      </Router>
    </LanguageProvider>
  )
}

export default App
