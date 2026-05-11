import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Layout from './components/Layout'
import BackToTop from './components/BackToTop'
import { ToastProvider } from './components/Toast'
import Home from './pages/Home'
import Calculus from './pages/Calculus'
import Series from './pages/Series'
import Multivariable from './pages/Multivariable'
import Integrals from './pages/Integrals'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Router>
      <ToastProvider>
        <div className="min-h-screen bg-cream">
          <Navbar />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/calculus" element={<Calculus />} />
              <Route path="/series" element={<Series />} />
              <Route path="/multivariable" element={<Multivariable />} />
              <Route path="/integrals" element={<Integrals />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
          <BackToTop />
        </div>
      </ToastProvider>
    </Router>
  )
}

export default App
