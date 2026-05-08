import { useState } from 'react'
import FormularioRastreo from '../components/FormularioRastreo'
import EstadoPaquete from '../components/EstadoPaquete'
import MapaRastreo from '../components/MapaRastreo'
import { buscarPorGuia } from '../services/paquetesService'

/**
 * PaginaRastreo — Página pública para rastrear un paquete.
 * No requiere autenticación. El usuario ingresa su número de guía.
 */

// ─── Estado de la búsqueda ─────────────────────────────────────────
const ESTADO_INICIAL = {
  paquete:  null,
  error:    null,
  cargando: false,
  buscado:  false,
}

// ─── Contador de stats estáticos (decorativos) ─────────────────────
const METRICAS = [
  { label: 'Paquetes rastreados hoy', value: '2,841', icon: '📦' },
  { label: 'Tasa de entrega',         value: '94.2%', icon: '✅' },
  { label: 'Repartidores activos',    value: '48',    icon: '🚐' },
]

export default function PaginaRastreo() {
  const [estado, setEstado] = useState(ESTADO_INICIAL)

  // ─── Buscar paquete ──────────────────────────────────────────────
  const handleBuscar = async (guia) => {
    setEstado({ paquete: null, error: null, cargando: true, buscado: false })
    try {
      const paquete = await buscarPorGuia(guia)
      setEstado({ paquete, error: null, cargando: false, buscado: true })
    } catch (e) {
      setEstado({ paquete: null, error: e.message, cargando: false, buscado: true })
    }
  }

  return (
    <div className="min-h-screen">

      {/* ── Hero section ── */}
      <section
        className="relative py-16 sm:py-24 overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at 50% -10%, rgba(249,115,22,0.12) 0%, transparent 60%)',
        }}
      >
        {/* Decoración de fondo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full border border-white/[0.03]" />
          <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full border border-white/[0.03]" />
          {/* Grid de puntos */}
          <div
            className="absolute inset-0 opacity-[0.015]"
            style={{
              backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent-orange/10 border border-accent-orange/20
                          text-accent-orange text-xs font-mono px-4 py-1.5 rounded-full mb-6">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-orange opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-orange" />
            </span>
            Rastreo en tiempo real
          </div>

          {/* Título */}
          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-4">
            ¿Dónde está
            <br />
            <span className="text-accent-orange">tu paquete?</span>
          </h1>
          <p className="text-slate-400 font-body text-base sm:text-lg max-w-xl mx-auto mb-10">
            Ingresa tu número de guía y descubre el estado y ubicación de tu envío al instante.
          </p>

          {/* Formulario de rastreo */}
          <FormularioRastreo onBuscar={handleBuscar} cargando={estado.cargando} />
        </div>
      </section>

      {/* ── Resultado de búsqueda ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        {/* Loading */}
        {estado.cargando && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-2 border-accent-orange/20 animate-pulse" />
              <div className="absolute inset-0 rounded-full border-t-2 border-accent-orange animate-spin" />
              <div className="absolute inset-2 rounded-full border-t border-accent-orange/40 animate-spin"
                   style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} />
            </div>
            <div className="text-center">
              <p className="text-white font-display font-semibold">Localizando paquete</p>
              <p className="text-slate-500 text-sm font-mono mt-1">Consultando sistema de rastreo…</p>
            </div>
          </div>
        )}

        {/* Error */}
        {!estado.cargando && estado.error && estado.buscado && (
          <div className="max-w-lg mx-auto animate-fade-in-up">
            <div className="card border-red-500/20 text-center space-y-4"
                 style={{ boxShadow: '0 0 30px rgba(239, 68, 68, 0.1)' }}>
              <div className="text-5xl">🔍</div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">
                  Paquete no encontrado
                </h3>
                <p className="text-slate-400 text-sm mt-2">
                  No encontramos ningún envío con ese número de guía.
                  Verifica que esté escrito correctamente.
                </p>
              </div>
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                <p className="text-xs text-red-400 font-mono">{estado.error}</p>
              </div>
              <div className="text-xs text-slate-600 font-mono">
                Formato esperado: TRK-000-2024
              </div>
            </div>
          </div>
        )}

        {/* Resultado exitoso */}
        {!estado.cargando && estado.paquete && (
          <div className="space-y-6">
            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-white/5" />
              <span className="text-xs font-mono text-slate-600 uppercase tracking-widest">
                Resultado del rastreo
              </span>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            {/* Estado del paquete */}
            <EstadoPaquete paquete={estado.paquete} />

            {/* Mapa */}
            <div className="card animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <h3 className="font-display font-bold text-base text-white mb-4">
                Ubicación actual
              </h3>
              <MapaRastreo paquete={estado.paquete} />
            </div>
          </div>
        )}

        {/* Estado vacío inicial */}
        {!estado.buscado && !estado.cargando && (
          <div className="mt-12">
            {/* Métricas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {METRICAS.map((m, i) => (
                <div
                  key={i}
                  className="card text-center animate-fade-in-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="text-3xl mb-2">{m.icon}</div>
                  <p className="font-display font-black text-xl text-white">{m.value}</p>
                  <p className="text-xs text-slate-500 font-body mt-1">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Tip */}
            <p className="text-center text-xs text-slate-700 font-mono mt-8">
              💡 Ingresa TRK-001-2024, TRK-002-2024 o TRK-003-2024 para ver ejemplos
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
