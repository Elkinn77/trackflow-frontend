import { useState } from 'react'

/**
 * FormularioRastreo — Input de búsqueda por número de guía.
 * Props:
 *   onBuscar(guia) — callback con la guía a buscar
 *   cargando       — boolean para deshabilitar durante búsqueda
 */

// Guías de ejemplo para ayuda rápida
const GUIAS_EJEMPLO = ['TRK-001-2024', 'TRK-002-2024', 'TRK-003-2024']

export default function FormularioRastreo({ onBuscar, cargando }) {
  const [guia, setGuia] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = guia.trim()
    if (trimmed) onBuscar(trimmed)
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        {/* Input principal */}
        <div className="relative flex items-center">
          {/* Icono izquierda */}
          <div className="absolute left-5 text-slate-500 pointer-events-none">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>

          <input
            type="text"
            value={guia}
            onChange={(e) => setGuia(e.target.value.toUpperCase())}
            placeholder="Ingresa tu número de guía · Ej: TRK-001-2024"
            className="w-full bg-surface-2 border border-white/10 text-slate-200 rounded-2xl
                       pl-12 pr-36 py-4 text-base font-mono placeholder-slate-600
                       focus:outline-none focus:border-accent-orange/50 focus:ring-2
                       focus:ring-accent-orange/15 transition-all duration-200"
            autoFocus
          />

          {/* Botón buscar */}
          <button
            type="submit"
            disabled={cargando || !guia.trim()}
            className="absolute right-2 btn-primary py-2 px-5 text-sm"
          >
            {cargando ? (
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Buscando
              </span>
            ) : (
              'Rastrear'
            )}
          </button>
        </div>
      </form>

      {/* Sugerencias rápidas */}
      <div className="mt-4 flex flex-wrap items-center gap-2 justify-center">
        <span className="text-xs text-slate-600 font-mono">Prueba con:</span>
        {GUIAS_EJEMPLO.map((g) => (
          <button
            key={g}
            onClick={() => { setGuia(g); onBuscar(g) }}
            className="text-xs font-mono bg-white/5 hover:bg-accent-orange/10 border border-white/10
                       hover:border-accent-orange/30 text-slate-500 hover:text-accent-orange
                       px-3 py-1.5 rounded-lg transition-all duration-200"
          >
            {g}
          </button>
        ))}
      </div>
    </div>
  )
}
