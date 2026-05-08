import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

/**
 * Navbar — Barra de navegación principal.
 * Incluye logo, links de navegación y menú hamburguesa para móvil.
 */
export default function Navbar() {
  const { pathname } = useLocation()
  const [menuAbierto, setMenuAbierto] = useState(false)

  const links = [
    { to: '/admin',   label: 'Panel Admin',  icon: '⬡' },
    { to: '/rastreo', label: 'Rastrear',     icon: '◎' },
  ]

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/5"
      style={{ background: 'rgba(6, 11, 20, 0.9)', backdropFilter: 'blur(20px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link to="/admin" className="flex items-center gap-3 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black"
              style={{
                background: 'linear-gradient(135deg, #f97316, #ea580c)',
                boxShadow: '0 0 16px rgba(249,115,22,0.4)',
              }}
            >
              T
            </div>
            <span className="font-display font-bold text-white tracking-tight">
              Track<span className="text-accent-orange">Flow</span>
            </span>
          </Link>

          {/* ── Links desktop ── */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-body font-medium transition-all duration-200 ${
                  pathname === link.to
                    ? 'bg-accent-orange/10 text-accent-orange border border-accent-orange/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="text-base">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ── Indicador en vivo ── */}
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            Sistema activo
          </div>

          {/* ── Botón hamburguesa móvil ── */}
          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Abrir menú"
          >
            <div className="space-y-1.5">
              <span className={`block w-5 h-0.5 bg-current transition-all ${menuAbierto ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all ${menuAbierto ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all ${menuAbierto ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* ── Menú móvil ── */}
      {menuAbierto && (
        <div className="md:hidden border-t border-white/5 px-4 py-3 space-y-1 bg-surface-0">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuAbierto(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body font-medium transition-all ${
                pathname === link.to
                  ? 'bg-accent-orange/10 text-accent-orange'
                  : 'text-slate-400'
              }`}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
