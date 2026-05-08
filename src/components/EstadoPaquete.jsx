import { mockHistorial } from '../data/mockData'

/**
 * EstadoPaquete — Muestra estado detallado del paquete con timeline.
 * Props:
 *   paquete — objeto del paquete encontrado
 */

// ─── Config de estados ─────────────────────────────────────────────
const ESTADO_CONFIG = {
  'Pendiente': {
    badge:   'badge-pending',
    color:   '#f59e0b',
    bg:      'bg-amber-500/10',
    border:  'border-amber-500/20',
    icono:   '◷',
    texto:   'text-amber-400',
    glow:    'rgba(245, 158, 11, 0.2)',
  },
  'En ruta': {
    badge:   'badge-transit',
    color:   '#3b82f6',
    bg:      'bg-blue-500/10',
    border:  'border-blue-500/20',
    icono:   '◈',
    texto:   'text-blue-400',
    glow:    'rgba(59, 130, 246, 0.2)',
  },
  'Entregado': {
    badge:   'badge-delivered',
    color:   '#22c55e',
    bg:      'bg-green-500/10',
    border:  'border-green-500/20',
    icono:   '✓',
    texto:   'text-green-400',
    glow:    'rgba(34, 197, 94, 0.2)',
  },
}

// ─── Línea de información ──────────────────────────────────────────
function InfoRow({ label, value, mono = false }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-white/5 last:border-0">
      <span className="text-xs text-slate-500 font-display font-semibold uppercase tracking-wider shrink-0">
        {label}
      </span>
      <span className={`text-sm text-slate-200 text-right ${mono ? 'font-mono' : 'font-body'}`}>
        {value}
      </span>
    </div>
  )
}

// ─── Timeline ─────────────────────────────────────────────────────
function Timeline({ estado }) {
  // Determinar paso activo según estado
  const pasoActivo = {
    'Pendiente': 0,
    'En ruta':   2,
    'Entregado': 3,
  }[estado] ?? 0

  return (
    <div className="relative">
      {/* Línea vertical */}
      <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-white/5" />
      
      <div className="space-y-1">
        {mockHistorial.map((paso, i) => {
          const completado = i <= pasoActivo
          const activo     = i === pasoActivo
          
          return (
            <div key={i} className="relative flex items-start gap-4 py-3">
              {/* Dot */}
              <div className="relative flex-shrink-0 z-10">
                <div
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${
                    activo
                      ? 'border-accent-orange bg-accent-orange/20 text-accent-orange shadow-glow-orange'
                      : completado
                      ? 'border-green-500/50 bg-green-500/10 text-green-400'
                      : 'border-white/10 bg-surface-1 text-slate-600'
                  }`}
                >
                  {completado ? (activo ? '◈' : '✓') : String(i + 1)}
                </div>
                {/* Pulso para el paso activo */}
                {activo && (
                  <span className="absolute inset-0 rounded-full bg-accent-orange/20 animate-ping" />
                )}
              </div>

              {/* Contenido */}
              <div className="flex-1 min-w-0 pb-2">
                <p className={`text-sm font-semibold ${
                  activo ? 'text-white' : completado ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  {paso.estado}
                </p>
                <p className={`text-xs mt-0.5 ${
                  activo ? 'text-slate-400' : completado ? 'text-slate-500' : 'text-slate-700'
                }`}>
                  {paso.descripcion}
                </p>
                {paso.fecha !== '—' && (
                  <p className="text-xs text-slate-600 font-mono mt-1">{paso.fecha}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Componente principal ─────────────────────────────────────────
export default function EstadoPaquete({ paquete }) {
  const config = ESTADO_CONFIG[paquete.estado] || ESTADO_CONFIG['Pendiente']

  return (
    <div className="space-y-6 animate-fade-in-up">

      {/* ── Hero card de estado ── */}
      <div
        className={`card relative overflow-hidden ${config.border}`}
        style={{ borderColor: `${config.color}30`, boxShadow: `0 0 40px ${config.glow}` }}
      >
        {/* Fondo decorativo */}
        <div
          className="absolute inset-0 opacity-5"
          style={{ background: `radial-gradient(circle at 80% 50%, ${config.color}, transparent 70%)` }}
        />

        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div className="space-y-2">
            <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">
              Número de guía
            </p>
            <p className="font-mono text-2xl font-bold text-accent-orange">{paquete.guia}</p>
            <div className="flex items-center gap-3 flex-wrap">
              <span className={config.badge}>
                {config.icono} {paquete.estado}
              </span>
              <span className="text-xs text-slate-600 font-mono">
                Actualizado: {paquete.ultimaActualizacion}
              </span>
            </div>
          </div>

          {/* Icono grande del estado */}
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${config.bg} border ${config.border} shrink-0`}
          >
            {config.icono === '✓' ? '📦' : config.icono === '◈' ? '🚐' : '⏳'}
          </div>
        </div>
      </div>

      {/* ── Grid: detalles + timeline ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Detalles del paquete */}
        <div className="card space-y-0">
          <h3 className="text-sm font-display font-semibold text-slate-300 mb-4 pb-4 border-b border-white/5">
            Información del envío
          </h3>
          <InfoRow label="Remitente"    value={paquete.remitente} />
          <InfoRow label="Destinatario" value={paquete.destinatario} />
          <InfoRow label="Origen"       value={paquete.origen} />
          <InfoRow label="Destino"      value={paquete.destino} />
          <InfoRow label="Peso"         value={paquete.peso}       mono />
          <InfoRow label="Dimensiones"  value={paquete.dimensiones} mono />
          {paquete.repartidor && (
            <InfoRow label="Repartidor" value={paquete.repartidor} />
          )}
        </div>

        {/* Timeline */}
        <div className="card">
          <h3 className="text-sm font-display font-semibold text-slate-300 mb-4 pb-4 border-b border-white/5">
            Historial de seguimiento
          </h3>
          <Timeline estado={paquete.estado} />
        </div>
      </div>
    </div>
  )
}
