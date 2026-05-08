import { useState } from 'react'

/**
 * PaquetesTable — Tabla de gestión de paquetes.
 * Props:
 *   paquetes        — array de paquetes
 *   onCambiarEstado(id, nuevoEstado) — callback
 *   cargando        — boolean
 */

const ESTADOS = ['Pendiente', 'En ruta', 'Entregado']

const SIGUIENTE_ESTADO = {
  'Pendiente': 'En ruta',
  'En ruta':   'Entregado',
  'Entregado': 'Pendiente',
}

// ─── Badge de estado ─────────────────────────────────────────────
function EstadoBadge({ estado }) {
  const clases = {
    'Pendiente': 'badge-pending',
    'En ruta':   'badge-transit',
    'Entregado': 'badge-delivered',
  }
  const iconos = {
    'Pendiente': '◷',
    'En ruta':   '◈',
    'Entregado': '✓',
  }
  return (
    <span className={clases[estado] || 'badge-pending'}>
      {iconos[estado]} {estado}
    </span>
  )
}

// ─── Filtros ──────────────────────────────────────────────────────
function FiltroEstado({ activo, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {['Todos', ...ESTADOS].map((estado) => (
        <button
          key={estado}
          onClick={() => onChange(estado)}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
            activo === estado
              ? 'bg-accent-orange text-white'
              : 'bg-white/5 text-slate-400 hover:bg-white/10'
          }`}
        >
          {estado}
        </button>
      ))}
    </div>
  )
}

// ─── Componente principal ─────────────────────────────────────────
export default function PaquetesTable({ paquetes = [], onCambiarEstado, cargando }) {
  const [filtro, setFiltro]             = useState('Todos')
  const [cambiando, setCambiando]       = useState(null)
  const [busqueda, setBusqueda]         = useState('')

  // Filtrar por estado y búsqueda
  const paquetesFiltrados = paquetes.filter((p) => {
    const coincideEstado   = filtro === 'Todos' || p.estado === filtro
    const terminoBusqueda  = busqueda.toLowerCase()
    const coincideBusqueda = !busqueda ||
      p.guia.toLowerCase().includes(terminoBusqueda) ||
      p.remitente.toLowerCase().includes(terminoBusqueda) ||
      p.destinatario.toLowerCase().includes(terminoBusqueda)
    return coincideEstado && coincideBusqueda
  })

  const handleCambioEstado = async (id, estadoActual) => {
    const siguiente = SIGUIENTE_ESTADO[estadoActual]
    setCambiando(id)
    try {
      await onCambiarEstado(id, siguiente)
    } finally {
      setCambiando(null)
    }
  }

  // ─── Skeleton loader ───────────────────────────────────────────
  if (cargando) {
    return (
      <div className="space-y-3 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-14 bg-white/5 rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">

      {/* ── Toolbar ── */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <FiltroEstado activo={filtro} onChange={setFiltro} />
        <input
          type="text"
          placeholder="Buscar por guía, remitente…"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="input-field !w-auto text-sm py-2 min-w-[220px]"
        />
      </div>

      {/* ── Contador ── */}
      <p className="text-xs text-slate-600 font-mono">
        {paquetesFiltrados.length} resultado{paquetesFiltrados.length !== 1 ? 's' : ''}
      </p>

      {/* ── Tabla desktop ── */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-white/5">
        <table className="w-full">
          <thead style={{ background: 'rgba(255,255,255,0.02)' }}>
            <tr>
              <th className="table-header">Guía</th>
              <th className="table-header">Remitente</th>
              <th className="table-header">Destinatario</th>
              <th className="table-header">Ruta</th>
              <th className="table-header">Estado</th>
              <th className="table-header">Actualización</th>
              <th className="table-header text-center">Acción</th>
            </tr>
          </thead>
          <tbody>
            {paquetesFiltrados.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-600 font-body text-sm">
                  No se encontraron paquetes
                </td>
              </tr>
            ) : (
              paquetesFiltrados.map((p) => (
                <tr key={p.id} className="table-row">
                  <td className="table-cell">
                    <span className="font-mono text-xs text-accent-orange">{p.guia}</span>
                  </td>
                  <td className="table-cell text-slate-200">{p.remitente}</td>
                  <td className="table-cell text-slate-200">{p.destinatario}</td>
                  <td className="table-cell">
                    <span className="text-xs text-slate-500">{p.origen}</span>
                    <span className="text-slate-600 mx-1">→</span>
                    <span className="text-xs text-slate-500">{p.destino}</span>
                  </td>
                  <td className="table-cell">
                    <EstadoBadge estado={p.estado} />
                  </td>
                  <td className="table-cell">
                    <span className="text-xs text-slate-600 font-mono">{p.ultimaActualizacion}</span>
                  </td>
                  <td className="table-cell text-center">
                    {p.estado !== 'Entregado' ? (
                      <button
                        onClick={() => handleCambioEstado(p.id, p.estado)}
                        disabled={cambiando === p.id}
                        className="text-xs font-mono bg-white/5 hover:bg-white/10 border border-white/10
                                   text-slate-300 hover:text-white px-3 py-1.5 rounded-lg transition-all
                                   disabled:opacity-50 active:scale-95"
                      >
                        {cambiando === p.id ? (
                          <span className="flex items-center gap-1.5">
                            <span className="w-3 h-3 border border-slate-400 border-t-white rounded-full animate-spin" />
                            …
                          </span>
                        ) : (
                          `→ ${SIGUIENTE_ESTADO[p.estado]}`
                        )}
                      </button>
                    ) : (
                      <span className="text-xs text-green-400/50 font-mono">Completado</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Cards móvil ── */}
      <div className="md:hidden space-y-3">
        {paquetesFiltrados.length === 0 ? (
          <p className="text-center text-slate-600 text-sm py-8">No se encontraron paquetes</p>
        ) : (
          paquetesFiltrados.map((p) => (
            <div key={p.id} className="card space-y-3">
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-accent-orange">{p.guia}</span>
                <EstadoBadge estado={p.estado} />
              </div>
              <div className="space-y-1 text-sm text-slate-300">
                <p><span className="text-slate-600 text-xs">De:</span> {p.remitente}</p>
                <p><span className="text-slate-600 text-xs">Para:</span> {p.destinatario}</p>
                <p><span className="text-slate-600 text-xs">Ruta:</span> {p.origen} → {p.destino}</p>
              </div>
              {p.estado !== 'Entregado' && (
                <button
                  onClick={() => handleCambioEstado(p.id, p.estado)}
                  disabled={cambiando === p.id}
                  className="w-full btn-secondary text-sm"
                >
                  Avanzar a {SIGUIENTE_ESTADO[p.estado]}
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
