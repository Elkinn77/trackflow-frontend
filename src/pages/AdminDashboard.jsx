import { useState } from 'react'
import { usePaquetes } from '../hooks/usePaquetes'
import PaqueteForm from '../components/PaqueteForm'
import PaquetesTable from '../components/PaquetesTable'
import MapaRepartidores from '../components/MapaRepartidores'

/**
 * AdminDashboard — Panel de administración principal.
 * Secciones: estadísticas, formulario, tabla, mapa.
 */

// ─── Tarjeta de estadística ────────────────────────────────────────
function StatCard({ label, value, icon, color, delay = 0 }) {
  return (
    <div
      className="stat-card animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Glow fondo */}
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 blur-2xl"
        style={{ background: color }}
      />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl">{icon}</span>
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: color, boxShadow: `0 0 8px ${color}` }}
          />
        </div>
        <p className="text-3xl font-display font-black text-white">{value}</p>
        <p className="text-xs text-slate-500 font-body mt-1 uppercase tracking-widest">{label}</p>
      </div>
    </div>
  )
}

// ─── Tabs del admin ────────────────────────────────────────────────
const TABS = [
  { id: 'tabla',      label: 'Paquetes',    icon: '▦' },
  { id: 'formulario', label: 'Registrar',   icon: '+' },
  { id: 'mapa',       label: 'Repartidores', icon: '◎' },
]

// ─── Componente principal ──────────────────────────────────────────
export default function AdminDashboard() {
  const { paquetes, cargando, stats, agregarPaquete, cambiarEstado } = usePaquetes()
  const [tabActiva, setTabActiva] = useState('tabla')

  const handleGuardar = async (datos) => {
    await agregarPaquete(datos)
    // Cambia a la tabla para ver el nuevo paquete
    setTabActiva('tabla')
  }

  return (
    <div className="min-h-screen hero-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── Header del panel ── */}
        <div className="animate-fade-in-up space-y-1">
          <div className="flex items-center gap-3">
            <div className="text-xs font-mono text-accent-orange/60 uppercase tracking-widest">
              Panel de Administración
            </div>
            <div className="h-px flex-1 bg-white/5" />
          </div>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-white">
            Centro de Control
          </h1>
          <p className="text-slate-500 font-body text-sm">
            Gestión de paquetes, repartidores y operaciones en tiempo real.
          </p>
        </div>

        {/* ── Estadísticas ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total paquetes"
            value={stats.total}
            icon="📦"
            color="#f97316"
            delay={0}
          />
          <StatCard
            label="Pendientes"
            value={stats.pendientes}
            icon="⏳"
            color="#f59e0b"
            delay={80}
          />
          <StatCard
            label="En ruta"
            value={stats.enRuta}
            icon="🚐"
            color="#3b82f6"
            delay={160}
          />
          <StatCard
            label="Entregados"
            value={stats.entregados}
            icon="✅"
            color="#22c55e"
            delay={240}
          />
        </div>

        {/* ── Contenido principal con tabs ── */}
        <div
          className="card animate-fade-in-up"
          style={{ animationDelay: '300ms' }}
        >
          {/* Tabs */}
          <div className="flex items-center gap-1 mb-8 border-b border-white/5 pb-4 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setTabActiva(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-display font-semibold
                           whitespace-nowrap transition-all duration-200 ${
                  tabActiva === tab.id
                    ? 'bg-accent-orange/10 text-accent-orange border border-accent-orange/20'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Contenido del tab activo */}
          <div>
            {tabActiva === 'tabla' && (
              <div>
                <h2 className="font-display font-bold text-lg text-white mb-6">
                  Listado de paquetes
                </h2>
                <PaquetesTable
                  paquetes={paquetes}
                  onCambiarEstado={cambiarEstado}
                  cargando={cargando}
                />
              </div>
            )}

            {tabActiva === 'formulario' && (
              <div className="max-w-2xl">
                <div className="mb-6">
                  <h2 className="font-display font-bold text-lg text-white">
                    Registrar nuevo paquete
                  </h2>
                  <p className="text-slate-500 text-sm mt-1">
                    Completa los datos del envío. El número de guía se genera automáticamente.
                  </p>
                </div>
                <PaqueteForm onGuardar={handleGuardar} />
              </div>
            )}

            {tabActiva === 'mapa' && (
              <div>
                <div className="mb-6">
                  <h2 className="font-display font-bold text-lg text-white">
                    Mapa de repartidores
                  </h2>
                  <p className="text-slate-500 text-sm mt-1">
                    Ubicación en tiempo real de todos los repartidores activos.
                  </p>
                </div>
                <MapaRepartidores />
              </div>
            )}
          </div>
        </div>

        {/* ── Barra de actividad reciente ── */}
        <div
          className="card animate-fade-in-up"
          style={{ animationDelay: '380ms' }}
        >
          <h3 className="text-sm font-display font-semibold text-slate-300 mb-4">
            Actividad reciente
          </h3>
          <div className="space-y-3">
            {[
              { msg: 'TRK-001-2024 actualizado a En ruta', time: 'hace 2 min',  dot: '#3b82f6' },
              { msg: 'TRK-003-2024 marcado como Entregado', time: 'hace 18 min', dot: '#22c55e' },
              { msg: 'TRK-005-2024 registrado en sistema',  time: 'hace 1 h',   dot: '#f59e0b' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <div
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: item.dot, boxShadow: `0 0 6px ${item.dot}` }}
                />
                <span className="text-slate-400 flex-1">{item.msg}</span>
                <span className="text-xs text-slate-600 font-mono shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
