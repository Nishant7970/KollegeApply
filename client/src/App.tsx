import { Navigate, Route, Routes } from 'react-router-dom'
import { UNIVERSITY_MAP } from './data/universities'
import LandingPage from './pages/LandingPage'
import { SiteHeader } from './components/SiteHeader'
import { SiteFooter } from './components/SiteFooter'
import { ScrollToTop } from './components/ScrollToTop'

const App = () => (
  <div className="min-h-screen bg-slate-50 text-slate-900">
    <SiteHeader />
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Navigate to="/sunrise" replace />} />
      <Route path="/sunrise" element={<LandingPage content={UNIVERSITY_MAP.sunrise} />} />
      <Route path="/amity" element={<LandingPage content={UNIVERSITY_MAP.amity} />} />
      <Route path="*" element={<Navigate to="/sunrise" replace />} />
    </Routes>
    <SiteFooter />
  </div>
)

export default App
