import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AdminDashboard from './pages/AdminDashboard'
import PaginaRastreo from './pages/PaginaRastreo'

/**
 * App.jsx — Raíz de la aplicación TrackFlow
 * Configura React Router con dos rutas principales:
 *   /admin   → Panel de administración
 *   /rastreo → Página pública de rastreo
 */
export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Redirige raíz al panel admin */}
            <Route path="/" element={<Navigate to="/admin" replace />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/rastreo" element={<PaginaRastreo />} />
            {/* 404 fallback */}
            <Route
              path="*"
              element={
                <div className="flex items-center justify-center min-h-[60vh] flex-col gap-4">
                  <span className="text-8xl font-display font-black text-white/5">404</span>
                  <p className="text-slate-400">Página no encontrada</p>
                </div>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
