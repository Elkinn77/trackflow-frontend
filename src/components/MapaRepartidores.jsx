import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import { divIcon } from 'leaflet'
import { mockRepartidores } from '../data/mockData'

/**
 * MapaRepartidores — Mapa interactivo con ubicación de repartidores.
 * Usa React Leaflet con tiles de OpenStreetMap (filtrados a oscuro via CSS).
 */

// Icono custom para cada repartidor
const crearIcono = (emoji, estado) => divIcon({
  html: `
    <div style="
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
    ">
      <div style="
        width: 40px; height: 40px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        background: ${estado === 'Activo' ? '#f97316' : '#475569'};
        border: 2px solid ${estado === 'Activo' ? '#fb923c' : '#64748b'};
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 4px 16px rgba(0,0,0,0.5);
      ">
        <span style="transform: rotate(45deg); font-size: 18px;">${emoji}</span>
      </div>
    </div>
  `,
  className: '',
  iconSize: [40, 50],
  iconAnchor: [20, 50],
  popupAnchor: [0, -52],
})

// ─── Popup personalizado ─────────────────────────────────────────
function PopupRepartidor({ rep }) {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minWidth: 180 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <span style={{ fontSize: 24 }}>{rep.avatar}</span>
        <div>
          <p style={{ fontWeight: 700, fontSize: 14, color: '#f1f5f9', margin: 0 }}>{rep.nombre}</p>
          <p style={{ fontSize: 11, color: '#94a3b8', margin: 0 }}>{rep.zona}</p>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>
          🚗 <span style={{ color: '#e2e8f0' }}>{rep.vehiculo}</span>
        </p>
        <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>
          📦 <span style={{ color: '#e2e8f0' }}>{rep.paquetesActivos} paquetes activos</span>
        </p>
        <div style={{ marginTop: 8 }}>
          <span style={{
            display: 'inline-block',
            padding: '2px 10px',
            borderRadius: 99,
            fontSize: 11,
            fontWeight: 700,
            fontFamily: 'monospace',
            background: rep.estado === 'Activo' ? 'rgba(34,197,94,0.15)' : 'rgba(100,116,139,0.15)',
            color: rep.estado === 'Activo' ? '#4ade80' : '#94a3b8',
            border: `1px solid ${rep.estado === 'Activo' ? 'rgba(34,197,94,0.3)' : 'rgba(100,116,139,0.3)'}`,
          }}>
            {rep.estado}
          </span>
        </div>
      </div>
    </div>
  )
}

// ─── Componente principal ─────────────────────────────────────────
export default function MapaRepartidores() {
  // Centro del mapa: Colombia
  const centro = [5.5, -74.0]

  return (
    <div className="space-y-4">

      {/* Leyenda */}
      <div className="flex flex-wrap gap-4 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-accent-orange" />
          <span className="text-slate-400">Activo</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-slate-600" />
          <span className="text-slate-400">En pausa</span>
        </div>
        <div className="flex items-center gap-2 ml-auto text-slate-600">
          {mockRepartidores.length} repartidores · Click en marcador para detalles
        </div>
      </div>

      {/* Mapa */}
      <MapContainer
        center={centro}
        zoom={6}
        style={{ height: '420px', width: '100%' }}
        className="rounded-2xl border border-white/5"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {mockRepartidores.map((rep) => (
          <Marker
            key={rep.id}
            position={[rep.ubicacion.lat, rep.ubicacion.lng]}
            icon={crearIcono(rep.avatar, rep.estado)}
          >
            {/* Círculo de radio si está activo */}
            {rep.estado === 'Activo' && (
              <Circle
                center={[rep.ubicacion.lat, rep.ubicacion.lng]}
                radius={15000}
                pathOptions={{
                  color: '#f97316',
                  fillColor: '#f97316',
                  fillOpacity: 0.05,
                  weight: 1,
                  dashArray: '4 4',
                }}
              />
            )}
            <Popup>
              <PopupRepartidor rep={rep} />
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Lista de repartidores (resumen) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
        {mockRepartidores.map((rep) => (
          <div key={rep.id} className="flex items-center gap-3 bg-surface-3/50 rounded-xl p-3 border border-white/5">
            <span className="text-2xl">{rep.avatar}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-200 truncate">{rep.nombre}</p>
              <p className="text-xs text-slate-500">{rep.paquetesActivos} paquetes · {rep.zona}</p>
            </div>
            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${rep.estado === 'Activo' ? 'bg-green-500' : 'bg-slate-500'}`} />
          </div>
        ))}
      </div>
    </div>
  )
}
