import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline } from 'react-leaflet'
import { divIcon } from 'leaflet'

/**
 * MapaRastreo — Mapa que muestra la ubicación actual de un paquete.
 * Props:
 *   paquete — objeto del paquete con { ubicacion, guia, estado, ... }
 */

// Icono de paquete en el mapa
const iconoPaquete = (estado) => divIcon({
  html: `
    <div style="display:flex;flex-direction:column;align-items:center;">
      <div style="
        width: 48px; height: 48px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        background: ${estado === 'En ruta' ? '#3b82f6' : estado === 'Entregado' ? '#22c55e' : '#f59e0b'};
        border: 3px solid rgba(255,255,255,0.2);
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 6px 24px rgba(0,0,0,0.5);
      ">
        <span style="transform: rotate(45deg); font-size: 20px;">
          ${estado === 'En ruta' ? '🚐' : estado === 'Entregado' ? '✅' : '📦'}
        </span>
      </div>
    </div>
  `,
  className: '',
  iconSize: [48, 58],
  iconAnchor: [24, 58],
  popupAnchor: [0, -60],
})

const COLOR_ESTADO = {
  'Pendiente': '#f59e0b',
  'En ruta':   '#3b82f6',
  'Entregado': '#22c55e',
}

export default function MapaRastreo({ paquete }) {
  const { ubicacion, guia, estado, remitente, destinatario } = paquete
  const centro = [ubicacion.lat, ubicacion.lng]
  const color  = COLOR_ESTADO[estado] || '#f97316'

  return (
    <div className="space-y-3">
      {/* Indicador de ubicación en tiempo real */}
      <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ background: color }} />
          <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: color }} />
        </span>
        Ubicación en tiempo real · {ubicacion.lat.toFixed(4)}, {ubicacion.lng.toFixed(4)}
      </div>

      {/* Mapa principal */}
      <MapContainer
        center={centro}
        zoom={12}
        style={{ height: '380px', width: '100%' }}
        className="rounded-2xl border border-white/5"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Área de cobertura */}
        <Circle
          center={centro}
          radius={3000}
          pathOptions={{
            color: color,
            fillColor: color,
            fillOpacity: 0.07,
            weight: 1,
            dashArray: '6 4',
          }}
        />

        {/* Marcador del paquete */}
        <Marker position={centro} icon={iconoPaquete(estado)}>
          <Popup>
            <div style={{ fontFamily: "'DM Sans', sans-serif", minWidth: 200 }}>
              <p style={{ fontWeight: 700, fontSize: 13, color: '#f1f5f9', marginBottom: 6 }}>
                {guia}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>
                  📤 <span style={{ color: '#e2e8f0' }}>{remitente}</span>
                </p>
                <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>
                  📥 <span style={{ color: '#e2e8f0' }}>{destinatario}</span>
                </p>
                <div style={{ marginTop: 8 }}>
                  <span style={{
                    padding: '3px 10px',
                    borderRadius: 99,
                    fontSize: 11,
                    fontWeight: 700,
                    fontFamily: 'monospace',
                    background: `${color}20`,
                    color: color,
                    border: `1px solid ${color}40`,
                  }}>
                    {estado}
                  </span>
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      </MapContainer>

      {/* Coordenadas */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-surface-2 rounded-xl p-3 border border-white/5">
          <p className="text-xs text-slate-600 font-mono">Latitud</p>
          <p className="text-sm text-slate-300 font-mono mt-0.5">{ubicacion.lat}</p>
        </div>
        <div className="bg-surface-2 rounded-xl p-3 border border-white/5">
          <p className="text-xs text-slate-600 font-mono">Longitud</p>
          <p className="text-sm text-slate-300 font-mono mt-0.5">{ubicacion.lng}</p>
        </div>
      </div>
    </div>
  )
}
