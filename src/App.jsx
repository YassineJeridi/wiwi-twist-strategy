import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import AnalysePage from './pages/AnalysePage.jsx'
import StrategyPage from './pages/StrategyPage.jsx'
import TimelinePage from './pages/TimelinePage.jsx'
import PricingPage from './pages/PricingPage.jsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/analyse" element={<AnalysePage />} />
        <Route path="/strategie" element={<StrategyPage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/tarification" element={<PricingPage />} />
      </Routes>
    </Layout>
  )
}
